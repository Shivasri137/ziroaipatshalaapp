'use client';

import { useState } from 'react';
import Link from 'next/link';
import { filterUnits, tracks, type Difficulty, type TrackId } from '../../lib/student/paths';
import { trackPreview } from './track-preview';
import { WorldGlyph, WorldScene } from './world-playground';

const levels = [
  ['all', 'All levels'], ['beginner', 'First steps'],
  ['intermediate', 'Build skills'], ['advanced', 'Take a challenge'],
] as const;

export default function PathExplorer() {
  const [selected, setSelected] = useState<TrackId>('explorer');
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all');
  const track = tracks.find(t => t.id === selected) ?? tracks[0];
  const preview = trackPreview[track.id];
  const units = filterUnits(track, difficulty);

  return <div className="zs-journey">
    <section className="zs-journey-hero">
      <div><span className="zs-badge">LEARNING PATHS</span>
        <h1>Pick your AI adventure</h1>
        <p>Meet a robot, make something new, or build with code. Peek at any path and try its first lesson.</p>
        <a className="zs-journey-jump" href="#path-choices">See the three paths <span aria-hidden="true">↓</span></a>
      </div>
      <div className="zs-map-portal" aria-hidden="true">
        <span><WorldGlyph world="explorer" /></span><span><WorldGlyph world="creator" /></span><span><WorldGlyph world="innovator" /></span>
      </div>
    </section>
    <details className="zs-learning-guide">
      <summary>Show me around</summary>
      <ol><li>Pick a path that sounds fun. The ages are a guide, not a rule.</li>
        <li>Tap the first lesson to see how that path teaches.</li>
        <li>Use the map to see what you could learn next.</li></ol>
    </details>
    <fieldset className="zs-track-picker" id="path-choices">
      <legend>Which path would you like to try?</legend>
      <div className="zs-track-grid">
        {tracks.map(t => {
          const theme = trackPreview[t.id];
          return <label className="zs-track-option" data-track={t.id} key={t.id}>
            <input type="radio" name="learning-track" value={t.id} checked={selected === t.id}
              onChange={() => { setSelected(t.id); setDifficulty('all'); }} />
            <span className="zs-path-glyph"><WorldGlyph world={t.id} /></span>
            <span className="zs-track-age">Ages {t.minAge}–{t.maxAge}</span>
            <strong>{t.name}</strong><span>{theme.promise}</span>
            <span className="zs-track-state" aria-hidden="true">{selected === t.id ? '✓ Selected' : 'See path →'}</span>
          </label>;
        })}
      </div>
    </fieldset>
    <WorldScene key={track.id} id={track.id} />
    <section className="zs-first-lesson" data-track={track.id} aria-labelledby="first-lesson-title">
      <div><span className="zs-badge">START HERE · {track.name}</span>
        <h2 id="first-lesson-title">{preview.title}</h2><p>{preview.hook}</p>
        <Link className="zs-button" href={'/student/courses/' + preview.courseId + '/lessons/intro'}>Try the first lesson <span aria-hidden="true">→</span></Link>
      </div>
      <span className="zs-path-glyph"><WorldGlyph world={track.id} /></span>
    </section>
    <section aria-labelledby="path-map-title">
      <div className="zs-map-heading"><div><span className="zs-badge">THE MAP</span><h2 id="path-map-title">{track.name} learning map</h2></div>
        <label htmlFor="difficulty">Filter by level<select id="difficulty" className="zs-path-select" value={difficulty} onChange={e => setDifficulty(e.target.value as Difficulty | 'all')}>
          {levels.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select></label>
      </div>
      <p className="zs-muted" role="status">{track.name}: {units.length} of {track.units.length} topics shown</p>
      {units.length ? <ol className="zs-path-units">{units.map(u => {
        const courseId = track.id + '-' + u.id;
        const ready = courseId === preview.courseId;
        return <li className="zs-map-stop" key={u.id}>
          <span className="zs-stop-number" aria-label={'Step ' + (track.units.indexOf(u) + 1)}>{String(track.units.indexOf(u) + 1).padStart(2, '0')}</span>
          <div><h3>{u.title}</h3><p>{u.objective}</p>
            {ready ? <Link href={'/student/courses/' + courseId + '/lessons/intro'}>Open {u.title} lesson</Link>
              : <span className="zs-muted">Topic outline</span>}</div>
        </li>;
      })}</ol> : <div className="zs-card">
        <h3>No topics at this level yet</h3><p>Try a different level to keep exploring.</p>
        <button className="zs-button" type="button" onClick={() => setDifficulty('all')}>Show all levels</button>
      </div>}
      <p className="zs-muted">Trying a lesson doesn’t enroll you, ask your age, or save your choice.</p>
      <Link className="zs-button" href="/student/courses">Open the course library</Link>
    </section>
  </div>;
}
