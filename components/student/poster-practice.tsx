'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';

const stages = ['Write a prompt', 'Check the poster', 'Review your work'];
const facts = [
  { label: 'Friday at 3 p.m.', supported: true },
  { label: 'In the school hall', supported: true },
  { label: 'Entry costs ₹50', supported: false },
];
const checklist = [
  'I named Class 8 as the audience.',
  'I included the time and place from the brief.',
  'I asked for a headline and three short bullets.',
];

export default function PosterPractice() {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState('');
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState([false, false, false]);
  const [finished, setFinished] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const active = selected === null ? null : facts[selected];

  function move(next: number) {
    setStep(next);
    requestAnimationFrame(() => heading.current?.focus());
  }

  function reset() {
    setDraft('');
    setSelected(null);
    setChecked([false, false, false]);
    setFinished(false);
    move(0);
  }

  return (
    <div className="zp">
      <Link className="zp-back" href="/student/missions/poster">← Back to poster mission</Link>
      <header className="zp-hero">
        <div className="zp-kicker"><span>MISSION LAB</span><span>CREATOR · 5 MIN</span></div>
        <h1>Can you trust<br />this poster?</h1>
        <p>Turn a vague instruction into a useful prompt. Then catch a detail the poster invented.</p>
      </header>
      <ol className="zp-steps" aria-label="Mission steps">
        {stages.map((label, i) => (
          <li key={label} aria-current={step === i ? 'step' : undefined}><span>{i + 1}</span>{label}</li>
        ))}
      </ol>
      <div className="zp-layout">
        <aside className="zp-brief" aria-label="Fictional event brief">
          <p className="zp-label">SOURCE BRIEF · FICTIONAL</p>
          <h2>School Science Fair</h2>
          <dl>
            <div><dt>Audience</dt><dd>Class 8</dd></div>
            <div><dt>When</dt><dd>Friday at 3 p.m.</dd></div>
            <div><dt>Where</dt><dd>School hall</dd></div>
          </dl>
        </aside>
        <section className="zp-panel" aria-labelledby="zp-title">
          <p className="zp-label">{finished ? 'MISSION COMPLETE' : 'STEP ' + (step + 1) + ' / 3'}</p>
          <h2 id="zp-title" tabIndex={-1} ref={heading}>{finished ? 'You caught an invented detail.' : stages[step]}</h2>
          {step === 0 && <>
            <p><strong>“Make a poster”</strong> doesn’t tell us who it’s for or what it should say. Rewrite it using the brief. Ask for a headline and three short bullets, and tell the writer to use only facts from the brief.</p>
            <label className="zp-input-label" htmlFor="zp-draft">Your improved prompt</label>
            <textarea id="zp-draft" rows={4} maxLength={600} value={draft} onChange={e => setDraft(e.target.value)} placeholder="Write a poster for…" />
            <div className="zp-actions"><button type="button" disabled={!draft.trim()} onClick={() => move(1)}>Check a sample poster</button></div>
          </>}
          {step === 1 && <>
            <p>This is a prewritten example, not a response to your prompt. Which line is <strong>not supported</strong> by the source brief?</p>
            <div className="zp-sample">
              <p className="zp-label">SAMPLE POSTER</p>
              <h3>Science Fair</h3>
              <div role="group" aria-label="Select the unsupported claim">
                {facts.map((f, i) => <button key={f.label} type="button" aria-pressed={selected === i} onClick={() => setSelected(i)}>{f.label}</button>)}
              </div>
            </div>
            <p className="zp-feedback" aria-live="polite">{active ? (active.supported ? 'That detail is in the brief. Try another line.' : 'Correct. The brief never mentions a fee. A supported replacement is “For Class 8.”') : ''}</p>
            <div className="zp-actions"><button className="zp-secondary" type="button" onClick={() => move(0)}>Back</button><button type="button" disabled={active?.supported !== false} onClick={() => move(2)}>Review my prompt</button></div>
          </>}
          {step === 2 && !finished && <>
            <p>Read your prompt again and tick each item you included. This is a self-check.</p>
            <blockquote>{draft}</blockquote>
            <fieldset><legend>Prompt checklist</legend>{checklist.map((label, i) => <label key={label}><input type="checkbox" checked={checked[i]} onChange={e => setChecked(checked.map((v, item) => item === i ? e.target.checked : v))} />{label}</label>)}</fieldset>
            <div className="zp-actions"><button className="zp-secondary" type="button" onClick={() => move(0)}>Edit prompt</button><button type="button" onClick={() => { setFinished(true); requestAnimationFrame(() => heading.current?.focus()); }}>Finish mission</button></div>
          </>}
          {finished && <>
            <p><strong>{checked.filter(Boolean).length} / 3</strong> on your prompt self-check.</p>
            <p>Before sharing an AI-assisted poster, compare each claim with your source. If the source doesn’t support it, leave it out or verify it first.</p>
            <div className="zp-actions"><button type="button" onClick={reset}>Try again</button><Link href="/student/missions">Explore more missions</Link></div>
          </>}
        </section>
      </div>
      <p className="zp-footer">Use fictional details only. Your draft is not saved or sent anywhere.</p>
    </div>
  );
}
