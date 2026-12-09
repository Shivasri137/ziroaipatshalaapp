'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { TrackId } from '../../lib/student/paths';

export const worlds = [
  { id: 'explorer', name: 'Explorer', ages: '7–10', eyebrow: 'EXPLORER · THE GLOW GROVE', title: 'Wake the lantern!', instruction: 'Tap an arrow to hop across the glowing stones.', link: '/student/missions/story/robot', action: 'Play the full robot mission' },
  { id: 'creator', name: 'Creator', ages: '11–14', eyebrow: 'CREATOR · THE CLUE STUDIO', title: 'Catch the fake detail.', instruction: 'The brief says Friday, school hall, free entry. Which detail did the poster invent?', link: '/student/missions/poster/try', action: 'Try the poster mission' },
  { id: 'innovator', name: 'Innovator', ages: '15–18', eyebrow: 'INNOVATOR · THE SIGNAL LAB', title: 'Fix the launch condition.', instruction: 'The spec says the signal should launch at 3 or higher. Try the boundary input: 3.', link: '/student/courses/innovator-python/lessons/intro', action: 'Open the Python lesson' },
] as const;
type World = typeof worlds[number];

export function WorldGlyph({ world }: { world: TrackId }) {
  return <svg viewBox="0 0 56 56" aria-hidden="true" fill="none">
    {world === 'explorer' ? <>
      <path d="M28 12v-5M15 34l-6 3m32-3 6 3" stroke="#432638" strokeWidth="3.5" strokeLinecap="round"/>
      <circle cx="28" cy="7" r="4" fill="#ffcc66" stroke="#432638" strokeWidth="2.5"/>
      <rect x="9" y="13" width="38" height="30" rx="13" fill="#fff0cb" stroke="#432638" strokeWidth="3.5"/>
      <rect x="15" y="20" width="26" height="15" rx="7" fill="#573f69"/>
      <path d="M20 28q2-3 4 0m8 0q2-3 4 0" stroke="#fff0cb" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="m20 44-3 5m19-5 3 5" stroke="#432638" strokeWidth="4" strokeLinecap="round"/>
    </> : world === 'creator' ? <>
      <path d="M11 12 36 7l7 33-25 6z" fill="#fff3cd" stroke="#663741" strokeWidth="3.2" strokeLinejoin="round"/>
      <path d="m17 20 15-3m-12 10 10-2" stroke="#b45052" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="37" cy="33" r="10" fill="#ffa38c" stroke="#663741" strokeWidth="3.2"/>
      <path d="m44 41 7 8" stroke="#663741" strokeWidth="5" strokeLinecap="round"/>
      <path d="m36 27 1 4 4 1-4 1-1 4-1-4-4-1 4-1z" fill="#fff3cd"/>
    </> : <>
      <rect x="6" y="11" width="44" height="35" rx="8" fill="#292747" stroke="#17152e" strokeWidth="3"/>
      <path d="M8 20h40M20 28l-5 5 5 5m16-10 5 5-5 5m-6-12-4 14" stroke="#aec9ff" strokeWidth="2.5" strokeLinecap="round"/>
      <circle cx="13" cy="16" r="1.5" fill="#fa9c91"/><circle cx="19" cy="16" r="1.5" fill="#c6f4e1"/>
    </>}
  </svg>;
}

function Grove({ hop }: { hop: number }) {
  return <svg viewBox="0 0 560 334" preserveAspectRatio="xMidYMid slice" role="img" aria-label={'Explorer at stone ' + (hop + 1) + ' of 3'} className="zw-art">
    <defs>
      <linearGradient id="zw-sky" x2="0%" y2="100%"><stop stopColor="#b983e0"/><stop offset="1" stopColor="#ffd1a9"/></linearGradient>
      <linearGradient id="zw-water" x2="0%" y2="100%"><stop stopColor="#8b6ee0"/><stop offset="1" stopColor="#c3a0ee"/></linearGradient>
      <linearGradient id="zw-land" x2="0%" y2="100%"><stop stopColor="#e2efd1"/><stop offset="1" stopColor="#94c4a2"/></linearGradient>
      <radialGradient id="zw-glow"><stop stopColor="#fff5b8" stopOpacity=".95"/><stop offset="1" stopColor="#ffc772" stopOpacity="0"/></radialGradient>
    </defs>
    <rect width="560" height="334" fill="url(#zw-sky)"/>
    <circle cx="426" cy="107" r="68" fill="#ffd9a5" opacity=".76"/>
    <path d="M0 173Q68 105 142 156T267 161q86-80 157-15t136 8v111H0Z" fill="#ab7ece"/>
    <path d="M0 198Q53 147 115 186t123 6q88-68 164-9t158-4v155H0Z" fill="#6d5ca5"/>
    <path d="M0 232q86-20 181 2t201-6q91-20 178 6v100H0z" fill="url(#zw-water)"/>
    <path d="M0 243q36-42 116-43 44 0 78 25l-31 109H0zm560-62q-49-3-86 45-27 35-68 40l42 68h112z" fill="#51547f"/>
    <path d="M0 232q54-59 132-26l62 19-52 17-37 27H0zm560-55q-63-2-101 52-15 21-54 37l45 11 49-24 61-10z" fill="url(#zw-land)"/>
    <path d="M16 237q30-12 69-4m394 32 57-23M199 280h37m79 8h24m14-60h24m-194 70h62m96 11h65" stroke="#e7d6fb" strokeWidth="3" strokeLinecap="round" opacity=".8"/>
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M47 230v-53m-4 31-15-13m19 4 17-15m439 48v-55m-2 27-15-14m20 5 18-15" fill="none" stroke="#495975" strokeWidth="6"/>
      <path d="M25 187c-24-1-25-25-4-32-4-24 28-31 42-13 23-1 31 24 13 34-8 15-35 14-51 11zm455 5c-24-2-25-28-5-37-2-26 30-32 43-14 25-1 33 26 15 37-9 16-37 16-53 14z" fill="#8cad9e" stroke="#566e82" strokeWidth="3"/>
      <path d="M26 161c8-2 14 1 18 7m437-8c8-2 15 0 21 7" fill="none" stroke="#d9e6c5" strokeWidth="3"/>
    </g>
    <path d="M75 247q9-13 15 0m8-11q10-15 17 0m363 28q9-14 15-1m13-9q9-14 15 0" fill="none" stroke="#648883" strokeWidth="3" strokeLinecap="round"/>
    <g stroke="#7150ac" strokeWidth="3">
      <path d="M132 244q22-16 68-10l26 11-16 14h-70z" fill="#fbdcfa"/>
      <path d="M250 232q30-13 65-10l28 13-18 16h-69z" fill="#fbdcfa"/>
      <path d="M371 225q25-14 57-11l30 13-21 15h-62z" fill="#fbdcfa"/>
    </g>
    <g className="zw-lantern" data-lit={hop === 2}>
      <circle cx="416" cy="154" r="78" fill="url(#zw-glow)" className="zw-light"/>
      <path d="M420 223v-59" stroke="#5d3970" strokeWidth="6" strokeLinecap="round"/>
      <path d="m404 161 16-15 16 15-16 22z" fill="#fbd988" stroke="#5d3970" strokeWidth="4"/>
      <path d="M420 154v20m-8-13h16" stroke="#fff3c8" strokeWidth="3" strokeLinecap="round"/>
    </g>
    <g className="zw-floats" fill="#fff4cf">
      <path d="m111 78 5 10 10 5-10 5-5 10-5-10-10-5 10-5zm228-18 3 7 7 3-7 3-3 7-3-7-7-3 7-3zm146 55 4 9 9 4-9 4-4 9-4-9-9-4 9-4z"/>
      <circle cx="63" cy="114" r="4"/><circle cx="283" cy="132" r="4"/><circle cx="507" cy="89" r="3"/>
    </g>
    <g className="zw-hopper" data-hop={hop}>
      <path d="M0 18v-20" stroke="#4d365e" strokeWidth="5" strokeLinecap="round"/>
      <circle cy="-3" r="7" fill="#ffd77b" stroke="#4d365e" strokeWidth="3"/>
      <path d="m-22 65-8 8m52-8 8 8" stroke="#4d365e" strokeWidth="8" strokeLinecap="round"/>
      <rect x="-35" y="11" width="70" height="55" rx="23" fill="#fff0cd" stroke="#4d365e" strokeWidth="5"/>
      <rect x="-23" y="23" width="46" height="28" rx="11" fill="#5c426e"/>
      <path d="M-14 35q4-6 8 0m12 0q4-6 8 0m-20 8q6 5 12 0" fill="none" stroke="#fff2c8" strokeWidth="3" strokeLinecap="round"/>
      <path d="M-33 39h-11m77 0h11" stroke="#4d365e" strokeWidth="5" strokeLinecap="round"/>
    </g>
    {hop === 2 && <g className="zw-burst" fill="#fff1ab">
      <path d="m414 90 5 15 15 5-15 5-5 15-5-15-15-5 15-5zm-47 29 3 7 7 3-7 3-3 7-3-7-7-3 7-3zm101 21 3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/>
    </g>}
  </svg>;
}

function ClueStudio({ choice }: { choice: string }) {
  return <div className="zw-studio" role="img" aria-label="A fictional fair poster beside a brief">
    <div className="zw-studio-spark s1" aria-hidden="true">✦</div><div className="zw-studio-spark s2" aria-hidden="true">✷</div>
    <div className="zw-note" aria-hidden="true"><strong>THE BRIEF</strong><span>Friday</span><span>School hall</span><span>Free entry</span></div>
    <div className="zw-poster" aria-hidden="true"><span>SCIENCE</span><strong>FAIR!</strong><i>✷</i><small>FRIDAY · SCHOOL HALL</small><b data-marked={choice === 'fee'}>ENTRY ₹50</b></div>
    <div className="zw-magnify" data-found={choice === 'fee'} aria-hidden="true" />
  </div>;
}

function SignalLab({ checked, fixed }: { checked: boolean; fixed: boolean }) {
  return <div className="zw-terminal" aria-hidden="true">
    <div className="zw-terminal-top"><span /><span /><span /><strong>launch-check.py</strong></div>
    <div className="zw-terminal-body">
      <div><span>01</span><code>signal = <b>3</b></code></div>
      <div><span>02</span><code><em>if</em> signal <mark>{fixed ? '>=' : '>'}</mark> <b>3</b>:</code></div>
      <div><span>03</span><code>&nbsp;&nbsp;launch()</code></div>
    </div>
    <div className="zw-terminal-status" data-pass={checked && fixed}><span />{checked ? fixed ? 'PASS · SIGNAL LAUNCHED' : 'FAIL · SIGNAL BLOCKED' : 'READY · TEST INPUT 3'}</div>
  </div>;
}

export function WorldScene({ id, asTitle = false }: { id: TrackId; asTitle?: boolean }) {
  const world = worlds.find(item => item.id === id) as World;
  const [hop, setHop] = useState(0);
  const [choice, setChoice] = useState('');
  const [fixed, setFixed] = useState(false);
  const [checked, setChecked] = useState(false);
  const solved = id === 'explorer' ? hop === 2 : id === 'creator' ? choice === 'fee' : fixed && checked;
  const progress = id === 'explorer' ? solved ? 'You lit the lantern! Two forward steps did it.' : hop === 1 ? 'One more forward hop lights the lantern.' : 'Two hops to go. Try the right arrow.'
    : id === 'creator' ? solved ? 'You found it. The brief says entry is free.' : choice ? 'That detail is in the brief. Try a different one.' : 'Read the brief, then choose one detail.'
    : checked ? fixed ? 'Pass. The fixed rule allows signal 3 to launch.' : 'Blocked. 3 is not greater than 3. Try “at least 3”.' : 'Run the current rule to see what happens.';
  const Heading = asTitle ? 'h1' : 'h2';

  return <section className="zw-scene" data-world={id}>
    <div className="zw-scene-head">
      <span className="zw-overline"><span />{world.eyebrow}</span>
      <Heading>{world.title}</Heading>
      <p>{world.instruction}</p>
    </div>
    <div className="zw-scene-art">
      {id === 'explorer' ? <Grove hop={hop} /> : id === 'creator' ? <ClueStudio choice={choice} /> : <SignalLab fixed={fixed} checked={checked} />}
    </div>
    <div className="zw-scene-controls">
      <div className="zw-buttons" role="group" aria-label="Mini challenge controls">
        {id === 'explorer' ? <>
          <button type="button" className="zw-arrow" aria-label="Hop left" aria-disabled={hop === 0} onClick={() => setHop(i => Math.max(0, i - 1))}>←</button>
          <button type="button" className="zw-arrow zw-primary" aria-label="Hop right" aria-disabled={solved} onClick={() => setHop(i => Math.min(2, i + 1))}>→</button>
          <button type="button" className="zw-reset" onClick={() => setHop(0)}>Reset</button>
        </> : id === 'creator' ? <>
          {[['day','Friday'], ['place','School hall'], ['fee','₹50 entry']].map(([key, label]) =>
            <button type="button" aria-pressed={choice === key} key={key} onClick={() => setChoice(key)}>{label}</button>)}
        </> : <>
          <button type="button" className="zw-primary" onClick={() => setChecked(true)}>Run with 3</button>
          <button type="button" aria-pressed={fixed} onClick={() => {setFixed(v => !v); setChecked(false);}}>Use at least 3</button>
        </>}
      </div>
      <p className="zw-feedback" role="status" data-solved={solved}><span aria-hidden="true">{solved ? '✦' : '•'}</span>{progress}</p>
      <Link className="zw-continue" href={world.link}>{world.action} <span aria-hidden="true">→</span></Link>
    </div>
  </section>;
}

export default function WorldPlayground() {
  const [world, setWorld] = useState<TrackId>('explorer');
  return <div className="zw">
    <header className="zw-intro">
      <p className="zw-edition"><span /> THE STUDENT PLAYGROUND</p>
      <h1>Find your kind of fun<span>.</span></h1>
      <p>Three worlds. Pick one and try a tiny challenge right here.</p>
    </header>
    <fieldset className="zw-picker">
      <legend className="zw-sr-only">Choose an AI world</legend>
      {worlds.map(item => <label key={item.id} className="zw-world-option" data-world={item.id}>
        <input type="radio" name="playground-world" checked={world === item.id} onChange={() => setWorld(item.id)} />
        <span className="zw-glyph"><WorldGlyph world={item.id} /></span>
        <span className="zw-choice-text"><strong>{item.name}</strong><small>Ages {item.ages}</small></span>
        <span aria-hidden="true" className="zw-world-pip">{world === item.id ? '✓' : '→'}</span>
      </label>)}
    </fieldset>
    <WorldScene key={world} id={world} />
    <div className="zw-bottom">
      <details><summary>New here? Show me around</summary>
        <p>Pick any world above. Try the challenge here, then use the link below it for more. These age ranges are a guide, and your choices aren’t saved.</p>
      </details>
      <Link href="/student/paths">See the whole learning map <span aria-hidden="true">→</span></Link>
    </div>
  </div>;
}
