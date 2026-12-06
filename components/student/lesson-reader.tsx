'use client';
import {useState} from 'react';
import Link from 'next/link';
import {StudentBadge,StudentCard,StudentProgress} from './ui';
import ActivityPlayer from './activity-player';
import {getActivities} from '../../lib/student/activities';
import type {getLesson,Block} from '../../lib/student/lessons';
function Content({block}:{block:Block}){
 if(block.kind==='text')return <p>{block.text}</p>;
 // Only curated, same-origin media assets; no third-party embeds or tracking.
 if(!/^\/learning-media\/[a-zA-Z0-9_/-]+\.[a-zA-Z0-9]+$/.test(block.src))return <p>Media unavailable.</p>;
 if(block.kind==='image')return <img className="zs-lesson-media" src={block.src} alt={block.alt}/>;
 if(!/^\/learning-media\/[a-zA-Z0-9_/-]+\.vtt$/.test(block.captions))return <p>{block.transcript}</p>;
 return <><video className="zs-lesson-media" controls preload="none" src={block.src}><track kind="captions" src={block.captions} srcLang="en" label="English" default/></video><details><summary>Transcript</summary><p>{block.transcript}</p></details></>;
}
export default function LessonReader({courseId,courseTitle,entry}:{courseId:string;courseTitle:string;entry:NonNullable<ReturnType<typeof getLesson>>}){
 const [done,setDone]=useState(false);
 const href=(id:string)=>'/student/courses/'+courseId+'/lessons/'+id;
 return <>
 <Link href={'/student/courses/'+courseId}>Back to course</Link>
 <section className="zs-hero"><StudentBadge>LESSON {entry.position} OF {entry.total}</StudentBadge><h1>{entry.lesson.title}</h1><p>{courseTitle}</p></section>
 <div className="zs-lesson-layout"><nav className="zs-card" aria-label="Chapter lessons"><h2>Course chapters</h2>{entry.chapters.map(ch=><section key={ch.id}><h3>{ch.title}</h3><ul>{ch.lessons.map(l=><li key={l.id}><Link aria-current={l.id===entry.lesson.id?'page':undefined} href={href(l.id)}>{l.title}</Link></li>)}</ul></section>)}</nav>
 <StudentCard><StudentProgress label="Lesson position (not completion)" value={entry.position/entry.total*100}/><h2>Learn</h2>{entry.lesson.blocks.map((b,i)=><Content key={i} block={b}/>)}{entry.lesson.id==='practice'&&getActivities(courseId).map(a=><ActivityPlayer key={a.id} activity={a}/>)}<button type="button" className="zs-button" aria-pressed={done} onClick={()=>setDone(v=>!v)}>{done?'Undo preview completion':'Mark complete (preview)'}</button><p role="status">{done?'Marked complete for this page only. Not saved.':'Completion and resume history require a connected account.'}</p><div className="zs-lesson-actions">{entry.previous&&<Link className="zs-button" href={href(entry.previous.id)}>Previous lesson</Link>}{entry.next?<Link className="zs-button" href={href(entry.next.id)}>Next lesson</Link>:<Link className="zs-button" href={'/student/courses/'+courseId}>Return to course</Link>}</div></StudentCard></div>
 </>;
}
