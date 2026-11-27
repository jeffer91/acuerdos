-- Ejecutar en un proyecto exclusivo para Acuerdos, no en otro sistema.
begin;
create table public.ac_courses(
 id int primary key check(id in (5,8)), title text not null check(length(title) between 1 and 220), reference_date date not null check(reference_date between '2026-04-01' and '2026-09-30'), start_date date, end_date date, hours int check(hours>=0), support text not null check(support in ('total','partial','none')),percentage int not null check(percentage between 0 and 100),base_code text not null check(base_code ~ '^UGPA-RGI2-\{n\}-PRO-134-2026-(05|08)$'), reviewer text not null check(length(reviewer) between 1 and 100), approver text not null check(length(approver) between 1 and 100),active boolean not null default false,check(start_date is null or end_date is null or start_date<=end_date),check((support='total' and percentage=100) or (support='partial' and percentage between 1 and 99) or (support='none' and percentage=0)),check(right(base_code,2)=lpad(id::text,2,'0'))
);
insert into public.ac_courses(id,title,reference_date,support,percentage,base_code,reviewer,approver,active) values
(5,'Diseño de Organizadores Gráficos como herramienta de innovación pedagógica en la Educación Superior','2026-05-22','total',100,'UGPA-RGI2-{n}-PRO-134-2026-05','Msc. Jefferson Villarreal','Alex León Tito',false),
(8,'Taller para el Fortalecimiento de la Calidad de los Materiales Educativos y los Recursos Didácticos','2026-08-24','total',100,'UGPA-RGI2-{n}-PRO-134-2026-08','Msc. Jefferson Villarreal','Alex León Tito',false);
create table public.ac_invites(token uuid primary key default gen_random_uuid(),cedula text not null check(cedula ~ '^[0-9]{10}$'),allowed int[] not null check(cardinality(allowed) between 1 and 2 and allowed <@ array[5,8] and array_position(allowed,null) is null),revoked boolean not null default false,created_at timestamptz not null default now());
create table public.ac_agreements(id uuid primary key default gen_random_uuid(),course_id int not null references public.ac_courses(id),cedula text not null check(cedula ~ '^[0-9]{10}$'), full_name text not null check(length(full_name) between 2 and 160),career text not null check(length(career) between 2 and 120),code text not null unique,snapshot jsonb not null,created_at timestamptz not null default now(),unique(course_id,cedula));
create table public.ac_counters(course_id int primary key references public.ac_courses(id),last_number int not null);
-- Máximos observados, confirmar contra el registro completo antes de habilitar.
insert into public.ac_counters values(5,6),(8,3);
alter table public.ac_courses enable row level security;
alter table public.ac_invites enable row level security;
alter table public.ac_agreements enable row level security;
alter table public.ac_counters enable row level security;
revoke all on public.ac_courses,public.ac_invites,public.ac_agreements,public.ac_counters from anon,authenticated;
grant select on public.ac_courses to anon,authenticated;
grant update on public.ac_courses to authenticated;
grant select,insert,update on public.ac_invites to authenticated;
grant select on public.ac_agreements to authenticated;
create policy ac_courses_public on public.ac_courses for select to anon,authenticated using(true);
create policy ac_courses_admin on public.ac_courses for update to authenticated using((auth.jwt()->'app_metadata'->>'acuerdos_admin')='true') with check((auth.jwt()->'app_metadata'->>'acuerdos_admin')='true');
create policy ac_invites_admin on public.ac_invites for all to authenticated using((auth.jwt()->'app_metadata'->>'acuerdos_admin')='true') with check((auth.jwt()->'app_metadata'->>'acuerdos_admin')='true');
create policy ac_agreements_admin on public.ac_agreements for select to authenticated using((auth.jwt()->'app_metadata'->>'acuerdos_admin')='true');
-- Único RPC público de emisión: autorizado por secreto UUID aleatorio + cédula,
-- comprueba cursos autorizados y no devuelve ningún otro registro.
create function public.ac_issue(p_token uuid,p_cedula text,p_name text,p_career text,p_courses int[]) returns setof public.ac_agreements
language plpgsql security definer set search_path='' as $$
declare inv public.ac_invites%rowtype; c public.ac_courses%rowtype; a public.ac_agreements%rowtype; i int; n int;
begin
 select * into inv from public.ac_invites where token=p_token and cedula=p_cedula and not revoked for update;
 if not found then raise exception 'Invitación no válida';end if;
 if p_courses is null or cardinality(p_courses) not between 1 and 2 or array_position(p_courses,null) is not null or not(p_courses <@ inv.allowed) then raise exception 'Capacitación no autorizada';end if;
 if p_name is null or p_career is null or length(trim(p_name)) not between 2 and 160 or length(trim(p_career)) not between 2 and 120 then raise exception 'Datos inválidos';end if;
 for i in select distinct x from unnest(p_courses) x order by x loop
  select * into c from public.ac_courses where id=i;
  if not found or not c.active then raise exception 'Capacitación no habilitada';end if;
  -- Bloqueo por capacitación: evita secuencias repetidas y carreras de reemisión.
  perform 1 from public.ac_counters where course_id=i for update;
  select * into a from public.ac_agreements where course_id=i and cedula=p_cedula;
  if not found then
   update public.ac_counters set last_number=last_number+1 where course_id=i returning last_number into n;
   insert into public.ac_agreements(course_id,cedula,full_name,career,code,snapshot) values(i,p_cedula,trim(p_name),trim(p_career),replace(c.base_code,'{n}',case when n<10 then '0'||n::text else n::text end),to_jsonb(c)) returning * into a;
  end if;
  return next a;
 end loop;
 return;
end;$$;
revoke all on function public.ac_issue(uuid,text,text,text,int[]) from public,anon,authenticated;
grant execute on function public.ac_issue(uuid,text,text,text,int[]) to anon,authenticated;
commit;
