'use client';
import {useState} from 'react';
import Link from 'next/link';
import {tracks,recommendTrack,type Difficulty,filterUnits,type TrackId} from '../../lib/student/paths';
import {StudentBadge,StudentCard} from './ui';
export default function PathExplorer(){
 const [band,setBand]=useState('');
 const [selected,setSelected]=useState<TrackId>('explorer');
 const [difficulty,setDifficulty]=useState<Difficulty|'all'>('all');
 const track=tracks.find(t=>t.id===selected)??tracks[0];
 const units=filterUnits(track,difficulty);
 return <>
 <section className="zs-hero"><StudentBadge>YOUR LEARNING JOURNEY</StudentBadge><h1>Explore your learning path</h1><p>Discover three guided journeys from AI basics to building applications.</p></section>
 <StudentCard><h2>Find a suggested track</h2><label htmlFor="age-band">Choose an age group (optional)</label><select id="age-band" className="zs-path-select" value={band} onChange={e=>{const value=e.target.value;setBand(value);const suggestion=recommendTrack(Number(value));if(suggestion)setSelected(suggestion.id);}}><option value="">Browse all tracks</option><option value="7">7–10</option><option value="11">11–14</option><option value="15">15–18</option></select><p className="zs-muted">This choice stays in this page only. Recommendations are not enrollment or access approval.</p></StudentCard>
 <div className="zs-grid">{tracks.map(t=><StudentCard key={t.id}><StudentBadge>Ages {t.minAge}–{t.maxAge}</StudentBadge><h2>ZIRO {t.name}</h2><p>{t.description}</p><p>{t.units.length} curriculum units</p><button type="button" className="zs-button" aria-pressed={selected===t.id} onClick={()=>setSelected(t.id)}>{selected===t.id?'Selected':'View curriculum'}</button></StudentCard>)}</div>
 <section aria-labelledby="curriculum-title"><h2 id="curriculum-title">ZIRO {track.name} curriculum</h2><label htmlFor="difficulty">Filter by difficulty</label><select id="difficulty" className="zs-path-select" value={difficulty} onChange={e=>setDifficulty(e.target.value as Difficulty|'all')}><option value="all">All levels</option><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option></select>
 <p role="status">{units.length} of {track.units.length} units shown</p>
 {units.length?<ol className="zs-path-units">{units.map(u=><li key={u.id} className="zs-card"><StudentBadge>{u.difficulty}</StudentBadge><h3>{track.units.indexOf(u)+1}. {u.title}</h3><p>{u.objective}</p></li>)}</ol>:<StudentCard><p>No units at this difficulty. Choose another level.</p></StudentCard>}
 <p className="zs-muted">Curriculum outline only. Enrollment and lesson content arrive in later milestones.</p><Link className="zs-button" href="/student/courses">Browse course catalog</Link> <Link href="/student/dashboard">Return to dashboard</Link></section>
 </>;
}
