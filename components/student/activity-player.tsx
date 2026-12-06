'use client';
import {useState} from 'react';
import {evaluateActivity,type Activity} from '../../lib/student/activities';
import {StudentBadge} from './ui';
export default function ActivityPlayer({activity}:{activity:Activity}){
 const [answers,setAnswers]=useState<Record<string,string>>({});
 const [checked,setChecked]=useState(false);
 const results=evaluateActivity(activity,answers);
 const complete=results.every(r=>r.answered);
 function assign(id:string,value:string){if(!activity.items.some(i=>i.id===id)||!activity.choices.some(c=>c.id===value))return;setAnswers(a=>({...a,[id]:value}));setChecked(false);}
 return <section className="zs-card zs-activity" aria-labelledby={activity.id+'-title'}>
 <StudentBadge>{activity.kind==='blank'?'Fill in the blanks':activity.kind==='match'?'Matching':activity.kind==='sort'?'Sorting':'AI concept simulation'}</StudentBadge>
 <h3 id={activity.id+'-title'}>{activity.title}</h3><p>{activity.instructions}</p>
 {activity.items.map(item=><div key={item.id} className="zs-activity-item" draggable={activity.kind==='sort'} onDragStart={e=>{if(activity.kind==='sort')e.dataTransfer.setData('text/plain',item.id);}}>
 <label htmlFor={activity.id+'-'+item.id}>{item.label}</label>
 <select id={activity.id+'-'+item.id} value={answers[item.id]??''} onChange={e=>{if(e.target.value)assign(item.id,e.target.value);else{setAnswers(a=>{const next={...a};delete next[item.id];return next;});setChecked(false);}}}><option value="">Choose an answer</option>{activity.choices.map(c=><option key={c.id} value={c.id}>{c.label}</option>)}</select>
 {checked&&<p>{results.find(r=>r.id===item.id)?.correct?'Correct! ':'Try again. '}{item.explanation}</p>}</div>)}
 {activity.kind==='sort'&&<div className="zs-activity-targets">{activity.choices.map(c=><div key={c.id} className="zs-activity-target" onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();assign(e.dataTransfer.getData('text/plain'),c.id);}}>{c.label}<p>{activity.items.filter(i=>answers[i.id]===c.id).map(i=>i.label).join(', ')||'Drop here'}</p></div>)}</div>}
 <div className="zs-lesson-actions"><button className="zs-button" type="button" disabled={!complete} onClick={()=>setChecked(true)}>Check answers</button><button className="zs-button" type="button" onClick={()=>{setAnswers({});setChecked(false);}}>Reset activity</button></div>
 <p role="status">{checked?results.filter(r=>r.correct).length+' of '+results.length+' correct. Practice only; not saved.':'Choose an answer for every item to check your work.'}</p>
 </section>;
}
