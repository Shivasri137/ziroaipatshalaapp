'use client';
import {useState} from 'react';
import Link from 'next/link';
import {searchCourses} from '../../lib/student/courses';
import {tracks,type TrackId,type Difficulty} from '../../lib/student/paths';
import {StudentBadge,StudentCard} from './ui';
export default function CourseCatalog(){
 const [query,setQuery]=useState('');
 const [track,setTrack]=useState<TrackId|'all'>('all');
 const [difficulty,setDifficulty]=useState<Difficulty|'all'>('all');
 const results=searchCourses(query,track,difficulty);
 return <>
 <section className="zs-hero"><StudentBadge>COURSE LIBRARY</StudentBadge><h1>Explore AI courses</h1><p>Find your next learning adventure across three ZIRO tracks.</p></section>
 <StudentCard><div className="zs-course-filters">
 <label>Search courses<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Try Python or storytelling"/></label>
 <label>Learning track<select value={track} onChange={e=>setTrack(e.target.value as TrackId|'all')}><option value="all">All tracks</option>{tracks.map(t=><option key={t.id} value={t.id}>{t.name} ({t.minAge}–{t.maxAge})</option>)}</select></label>
 <label>Difficulty<select value={difficulty} onChange={e=>setDifficulty(e.target.value as Difficulty|'all')}><option value="all">All levels</option><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option></select></label>
 </div><button type="button" className="zs-button" onClick={()=>{setQuery('');setTrack('all');setDifficulty('all');}}>Clear filters</button></StudentCard>
 <p role="status">{results.length} courses found</p>
 {results.length?<div className="zs-grid">{results.map(c=><StudentCard key={c.id}><StudentBadge>{c.trackName} · {c.difficulty}</StudentBadge><h2>{c.title}</h2><p>{c.objective}</p><p className="zs-muted">Ages {c.minAge}–{c.maxAge} · Unit {c.sequence}</p><Link className="zs-button" href={'/student/courses/'+c.id}>View course</Link></StudentCard>)}</div>:<StudentCard><h2>No matching courses</h2><p>Try a different search or clear your filters.</p></StudentCard>}
 <p className="zs-muted">Public curriculum preview. Enrollment and lesson content are not yet available.</p>
 </>;
}
