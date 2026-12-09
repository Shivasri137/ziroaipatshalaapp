'use client';

import { useState } from 'react';
import Link from 'next/link';
import { searchCourses } from '../../lib/student/courses';
import { tracks, type TrackId, type Difficulty } from '../../lib/student/paths';
import { StudentBadge, StudentCard } from './ui';
import { TrackArt, trackPreview } from './track-preview';

function isPlayable(id: string) {
  return Object.values(trackPreview).some(t => t.courseId === id);
}

export default function CourseCatalog() {
  const [query, setQuery] = useState('');
  const [track, setTrack] = useState<TrackId | 'all'>('all');
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all');
  const [playable, setPlayable] = useState(false);
  const results = searchCourses(query, track, difficulty).filter(c => !playable || isPlayable(c.id));
  const reset = () => { setQuery(''); setTrack('all'); setDifficulty('all'); setPlayable(false); };

  return <>
    <section className="zs-hero"><StudentBadge>COURSE LIBRARY</StudentBadge><h1>Find something to learn</h1>
      <p>Try a starter lesson, or look up a topic you’re curious about.</p>
      <Link className="zs-button" href="/student/paths">Not sure? Pick a learning path</Link>
    </section>
    <section aria-labelledby="course-starters"><h2 id="course-starters">Ready to try</h2>
      <div className="zs-grid zs-library-starters">{tracks.map(t => {
        const start = trackPreview[t.id];
        return <article className="zs-card zs-library-starter" data-track={t.id} key={t.id}>
          <TrackArt track={t.id} /><StudentBadge>{t.name} · ages {t.minAge}–{t.maxAge}</StudentBadge>
          <h3>{start.title}</h3><Link className="zs-button" href={'/student/courses/' + start.courseId + '/lessons/intro'}>Try {t.name} lesson</Link>
        </article>;
      })}</div>
    </section>
    <section aria-labelledby="browse-topics"><h2 id="browse-topics">Browse all topics</h2>
      <details className="zs-library-guide"><summary>How do I find a lesson?</summary>
        <p>Search for a subject like Python, choose your path, or tick “Lessons I can try now” to hide topics that only have an outline.</p>
      </details>
      <StudentCard><div className="zs-course-filters">
        <label>Search topics<input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Try Python or storytelling" /></label>
        <label>Learning path<select value={track} onChange={e => setTrack(e.target.value as TrackId | 'all')}><option value="all">All paths</option>{tracks.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}</select></label>
        <label>Level<select value={difficulty} onChange={e => setDifficulty(e.target.value as Difficulty | 'all')}><option value="all">All levels</option><option value="beginner">First steps</option><option value="intermediate">Build skills</option><option value="advanced">Take a challenge</option></select></label>
      </div>
      <div className="zs-library-filter-actions"><label><input type="checkbox" checked={playable} onChange={e => setPlayable(e.target.checked)} /> Lessons I can try now</label>
        <button type="button" className="zs-button" onClick={reset}>Clear filters</button></div></StudentCard>
      <p role="status">{results.length} {results.length === 1 ? 'topic' : 'topics'} found</p>
      {results.length ? <div className="zs-grid">{results.map(c => {
        const ready = isPlayable(c.id);
        return <article className="zs-card zs-library-topic" key={c.id}>
          <StudentBadge>{c.trackName} · {ready ? 'Lesson ready' : 'Topic outline'}</StudentBadge>
          <h3>{c.title}</h3><p>{c.objective}</p>
          <Link href={'/student/courses/' + c.id + (ready ? '/lessons/intro' : '')}>{ready ? 'Start' : 'View'} {c.title}</Link>
        </article>;
      })}</div> : <StudentCard><h3>No matching topics</h3><p>Try a shorter search or clear your filters.</p>
        <button type="button" className="zs-button" onClick={reset}>Show all topics</button></StudentCard>}
    </section>
  </>;
}
