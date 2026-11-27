import {initializeApp} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import {getFirestore,doc,getDocFromServer,setDoc,serverTimestamp} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js';
import {config} from './config.js';
const db=getFirestore(initializeApp(config));
export async function getCourses(){return (await Promise.all([5,8].map(id=>getDocFromServer(doc(db,'courses',String(id)))))).filter(x=>x.exists()).map(x=>x.data())}
export async function saveCourse(c){await setDoc(doc(db,'courses',String(c.id)),c)}
export async function submitAgreement(r){await setDoc(doc(db,'submissions',r.id),{course_id:r.course_id,cedula:r.cedula,full_name:r.full_name,career:r.career,code:r.code,snapshot:r.snapshot,created_at:serverTimestamp()})}
