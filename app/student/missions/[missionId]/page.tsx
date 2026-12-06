import Link from 'next/link';
import {notFound} from 'next/navigation';
import {getMission,missions} from '../../../../lib/student/missions';
import {StudentCard,StudentBadge} from '../../../../components/student/ui';
import MissionChecklist from '../../../../components/student/mission-checklist';
import '../missions.css';
export function generateStaticParams(){return missions.map(m=>({missionId:m.id}));}
export default async function Page({params}:{params:Promise<{missionId:string}>}){const m=getMission((await params).missionId);if(!m)notFound();return <><Link href="/student/missions">Back to Mission Lab</Link><section className="zs-hero"><StudentBadge>{m.track} · {m.difficulty}</StudentBadge><h1>{m.title}</h1><p>{m.objective}</p><p>{m.minutes} minutes estimated</p></section><StudentCard><h2>Concepts and tools</h2><p>{m.concepts.join(', ')}</p><ul>{m.tools.map(t=><li key={t}>{t}</li>)}</ul><p>Use fictional examples only. Ask a trusted adult before using external tools.</p></StudentCard><MissionChecklist key={m.id} steps={m.steps}/><StudentCard><h2>Submission requirements</h2><p>{m.submission}</p><Link className="zs-button" href={'/student/projects?mission='+m.id}>Prepare project draft</Link><p>Secure project submission is not connected yet.</p></StudentCard><StudentCard><h2>Evaluation rubric</h2><ul>{m.rubric.map(r=><li key={r.criterion}>{r.criterion}: {r.points} points</li>)}</ul><p>Total: {m.rubric.reduce((n,r)=>n+r.points,0)} points. No points awarded in preview.</p></StudentCard></>;}
