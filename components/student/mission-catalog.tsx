'use client';

import { useState } from 'react';
import Link from 'next/link';
import { filterMissions } from '../../lib/student/missions';
import type { Difficulty, TrackId } from '../../lib/student/paths';

const tracks: Record<TrackId, { name: string; ages: string; symbol: string }> = {
  explorer: { name: 'Explorer', ages: '7–10', symbol: '✦' },
  creator: { name: 'Creator', ages: '11–14', symbol: '✎' },
  innovator: { name: 'Innovator', ages: '15–18', symbol: '◇' },
};

export default function MissionCatalog() {
  const [track, setTrack] = useState<TrackId | 'all'>('all');
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all');
  const results = filterMissions(track, difficulty);
  const filtersActive = track !== 'all' || difficulty !== 'all';

  function clear() {
    setTrack('all');
    setDifficulty('all');
  }

  return (
    <div className="zm">
      <header className="zm-hero">
        <div className="zm-hero-copy">
          <p className="zm-eyebrow">ZIRO / MISSION LAB</p>
          <h1>Learn AI<br />by making things.</h1>
          <p>Write a better prompt, check a claim, or build a tiny classifier. Choose a mission that fits your age and confidence.</p>
          <a href="#mission-library" className="zm-jump">Browse missions <span aria-hidden="true">↓</span></a>
        </div>
        <section className="zm-feature" aria-labelledby="zm-feature-title">
          <div className="zm-feature-art" aria-hidden="true">
            <span className="zm-art-sheet"><b>SCIENCE<br />FAIR</b><i></i><i></i></span>
            <span className="zm-art-check">✓</span>
          </div>
          <div className="zm-feature-copy">
            <p className="zm-eyebrow">QUICK START · CREATOR · 5 MIN</p>
            <h2 id="zm-feature-title">Can you trust this poster?</h2>
            <p>Improve a prompt and catch a detail the sample poster invented.</p>
            <Link href="/student/missions/poster/try" className="zm-primary">Start practice <span aria-hidden="true">→</span></Link>
          </div>
        </section>
      </header>

      <details className="zm-guide">
        <summary><span className="zm-guide-mascot" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><path d="M16 8V5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><circle cx="16" cy="4" r="2" fill="#F5D488"/><rect x="5" y="8" width="22" height="18" rx="7" fill="#BDE4AA" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="16" r="1.5" fill="currentColor"/><circle cx="20" cy="16" r="1.5" fill="currentColor"/><path d="M13 21q3 3 6 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg></span> Show me around</summary>
        <ol>
          <li><strong>Try something quick.</strong> The gold <Link href="/student/missions/poster/try">Start practice</Link> button opens a five-minute challenge.</li>
          <li><strong>Find a mission.</strong> Use <a href="#zm-track">Age track</a> for a suggestion or <a href="#zm-difficulty">Difficulty</a> for an easier or harder challenge.</li>
          <li><strong>See all the choices again.</strong> Tap <a href="#zm-clear-filters">Clear filters</a>, then choose <em>Explore mission</em> on a card.</li>
        </ol>
      </details>

      <section id="mission-library" aria-labelledby="zm-library-title" className="zm-library">
        <div className="zm-library-heading">
          <div><p className="zm-eyebrow">FIND YOUR NEXT CHALLENGE</p><h2 id="zm-library-title">Mission library</h2></div>
          <p role="status" className="zm-count">{results.length} {results.length === 1 ? 'mission' : 'missions'}</p>
        </div>
        <div className="zm-filters">
          <label htmlFor="zm-track">Age track<select id="zm-track" value={track} onChange={e => setTrack(e.target.value as TrackId | 'all')}><option value="all">All tracks</option>{Object.entries(tracks).map(([key, item]) => <option key={key} value={key}>{item.name} ({item.ages})</option>)}</select></label>
          <label htmlFor="zm-difficulty">Difficulty<select id="zm-difficulty" value={difficulty} onChange={e => setDifficulty(e.target.value as Difficulty | 'all')}><option value="all">All levels</option><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option></select></label>
          <button id="zm-clear-filters" className="zm-clear" type="button" onClick={clear} disabled={!filtersActive}>Clear filters</button>
        </div>

        {results.length ? <div className="zm-grid">
          {results.map(m => (
            <article key={m.id} data-track={m.track} className="zm-card">
              <div className="zm-card-top"><span className="zm-symbol" aria-hidden="true">{tracks[m.track].symbol}</span><span className="zm-time">{m.minutes} min</span></div>
              <p className="zm-meta">{tracks[m.track].name} · {m.difficulty}</p>
              <h3>{m.title}</h3>
              <p className="zm-objective">{m.objective}</p>
              <Link href={'/student/missions/' + m.id} aria-label={'Explore mission: ' + m.title}>Explore mission <span aria-hidden="true">→</span></Link>
            </article>
          ))}
        </div> : <div className="zm-empty"><h3>No missions match these filters</h3><p>Try another track or difficulty, or clear your filters above.</p></div>}
      </section>
      <p className="zm-note">Preview mode: no uploads or saved progress. Use fictional details in practice activities.</p>
    </div>
  );
}
