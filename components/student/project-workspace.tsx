'use client';
import {useState} from 'react';
import Link from 'next/link';
import {missions} from '../../lib/student/missions';
import {validateDraft,validateFileMetadata,submissionAvailability,type ProjectDraft} from '../../lib/student/projects';
import {StudentCard,StudentBadge} from './ui';
export default function ProjectWorkspace({initialMission}:{initialMission:string}){
 const [missionId,setMissionId]=useState(initialMission);
 const [title,setTitle]=useState('');const [description,setDescription]=useState('');
 const [drafts,setDrafts]=useState<ProjectDraft[]>([]);const [error,setError]=useState('');const [fileStatus,setFileStatus]=useState('');
 const mission=missions.find(m=>m.id===missionId);
 const availability=submissionAvailability();
 function save(){const issue=validateDraft(title,description);if(issue||!mission){setError(issue??'Choose a mission.');return;}setDrafts(old=>[...old.filter(d=>d.missionId!==missionId),{missionId,title:title.trim(),description:description.trim(),status:'draft'}]);setError('');}
 return <><section className="zs-hero"><StudentBadge>PROJECT WORKSPACE</StudentBadge><h1>My projects</h1><p>Prepare fictional practice drafts. Everything disappears when you leave or reload this page.</p></section>
 <StudentCard><h2>Create a project draft</h2><p>Do not enter names, addresses, school details or other personal information.</p><div className="zs-project-fields"><label>Mission<select value={missionId} onChange={e=>{setMissionId(e.target.value);setTitle('');setDescription('');setError('');setFileStatus('');}}><option value="">Choose a mission</option>{missions.map(m=><option key={m.id} value={m.id}>{m.title}</option>)}</select></label>{mission&&<p>{mission.submission}</p>}<label>Project title<input maxLength={80} value={title} onChange={e=>setTitle(e.target.value)}/></label><label>Project description<textarea rows={5} maxLength={1000} value={description} onChange={e=>setDescription(e.target.value)}/></label><p>{description.length}/1000 characters</p><label>Check a sample file (metadata only)<input type="file" accept=".pdf,.png,.jpg,.jpeg,.txt" onChange={e=>{const f=e.target.files?.[0];setFileStatus(f?(validateFileMetadata(f)??'Metadata passes preview checks. No file uploaded or retained.'):'');e.target.value='';}}/></label><p role="status">{fileStatus}</p></div>{error&&<p role="alert">{error}</p>}<button type="button" className="zs-button" onClick={save}>Save temporary draft</button></StudentCard>
 <StudentCard><h2>Temporary drafts</h2>{drafts.length===0?<p>No drafts yet.</p>:drafts.map(d=><article key={d.missionId} className="zs-project-draft"><StudentBadge>Draft · Preview</StudentBadge><h3>{d.title}</h3><p>{d.description}</p><button className="zs-button" onClick={()=>{setMissionId(d.missionId);setTitle(d.title);setDescription(d.description);setError('');setFileStatus('');}}>Edit</button> <button className="zs-button" onClick={()=>setDrafts(old=>old.filter(x=>x.missionId!==d.missionId))}>Delete</button></article>)}</StudentCard>
 <StudentCard><h2>Submission and review</h2><p>{availability.message}</p><button className="zs-button" disabled={!availability.enabled}>Submit project</button><p>Submitted and reviewed states require verified server records. No teacher feedback is available yet.</p><Link href="/student/missions">Browse missions</Link></StudentCard></>;
}
