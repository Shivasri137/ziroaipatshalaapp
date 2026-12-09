'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { directions, robotBlocks, robotGoal, robotMoveLimit, robotStart, sameSquare, traceRobot, type Move, type RobotFrame } from '../../lib/student/robot-steps';

const moves = ['up', 'right', 'down', 'left'] as const;
const tiles = Array.from({ length: 9 }, (_, i) => ({ col: i % 3, row: Math.floor(i / 3) }));

export default function RobotPractice() {
  const [plan, setPlan] = useState<Move[]>([]);
  const [run, setRun] = useState<RobotFrame[]>([]);
  const [index, setIndex] = useState(-1);
  const [hint, setHint] = useState(false);
  const frame = run[index];
  const square = frame?.square ?? robotStart;
  const running = run.length > 0 && index < run.length - 1;
  const result = frame?.result;
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setIndex(i => i + 1), 450);
    return () => window.clearTimeout(timer);
  }, [running, index]);
  function edit(next: Move[]) { setRun([]); setIndex(-1); setPlan(next); }
  function play() {
    const frames = traceRobot(plan);
    if (!frames.length) return;
    setRun(frames);
    setIndex(window.matchMedia('(prefers-reduced-motion: reduce)').matches ? frames.length - 1 : -1);
  }
  const feedback = result === 'bump' ? `Boop! Step ${frame.step} bumped into something. Change that step and try again.`
    : result === 'home' ? 'You did it! Your robot reached the star. Giving instructions in order is called sequencing.'
    : result === 'short' ? 'Your robot stayed on the path! Add another step to reach the star.'
    : running ? 'Your robot is following your steps…'
    : plan.length ? 'Your steps are ready. Add more or run your plan.' : 'Tap an arrow to add your first step.';
  return <div className="zr">
    <Link className="zr-back" href="/student/missions/story">← Back to the robot story</Link>
    <header className="zr-hero">
      <p className="zr-kicker">EXPLORER · 2-MINUTE PLAY</p>
      <h1>Help the robot reach the star!</h1>
      <p>Tap arrows to make a plan. Press <strong>Run my steps</strong> to see it go. Stay on the open squares and go around the rocks.</p>
    </header>
    <div className="zr-layout">
      <section className="zr-map" aria-labelledby="zr-map-title">
        <h2 id="zr-map-title">Robot map</h2>
        <div className="zr-board" aria-hidden="true">
          {tiles.map((tile, i) => <div key={i} className={robotBlocks.some(block => sameSquare(block, tile)) ? 'zr-tile zr-rock' : 'zr-tile'}>{sameSquare(tile, robotGoal) ? <span className="zr-star">★</span> : null}</div>)}
          <div className="zr-robot" style={{ left: `${(square.col + 0.5) * 100 / 3}%`, top: `${(square.row + 0.5) * 100 / 3}%` }}>
            <svg key={result === 'bump' ? 'bump' : 'move'} className={result === 'bump' ? 'zr-boop' : undefined} viewBox="0 0 72 72" fill="none" aria-hidden="true">
              <path d="M36 17v-7" stroke="#174938" strokeWidth="4" strokeLinecap="round" /><circle cx="36" cy="8" r="4" fill="#e19442" />
              <rect x="9" y="24" width="8" height="18" rx="4" fill="#174938" /><rect x="55" y="24" width="8" height="18" rx="4" fill="#174938" />
              <rect x="15" y="16" width="42" height="35" rx="12" fill="#adf0bf" stroke="#174938" strokeWidth="4" />
              <circle cx="29" cy="31" r="3" fill="#174938" /><circle cx="43" cy="31" r="3" fill="#174938" />
              <path d="M31 39q5 5 10 0" stroke="#174938" strokeWidth="2.5" strokeLinecap="round" /><rect x="24" y="53" width="24" height="9" rx="4.5" fill="#174938" />
            </svg>
          </div>
        </div>
        <p className="zr-note">Start at the bottom left. Only the left square of the bottom row is open. All middle squares are open. The star is in the only open square at the top, on the right.</p>
      </section>
      <section className="zr-controls" aria-labelledby="zr-plan-title">
        <h2 id="zr-plan-title">Your robot’s steps</h2>
        <div className="zr-arrows" role="group" aria-label="Add a step">
          {moves.map(move => <button key={move} type="button" disabled={running || plan.length >= robotMoveLimit} onClick={() => edit([...plan, move])}><span aria-hidden="true">{directions[move].arrow}</span>{directions[move].label}</button>)}
        </div>
        {plan.length ? <ol className="zr-queue" aria-label="Steps in order">
          {plan.map((move, i) => <li key={i} aria-current={frame?.step === i + 1 ? 'step' : undefined}><span aria-hidden="true">{i + 1}.</span> {directions[move].label}</li>)}
        </ol> : <p>No steps yet. Try the Up arrow.</p>}
        <div className="zr-actions">
          <button type="button" className="zr-run" disabled={running || !plan.length} onClick={play}>Run my steps</button>
          <button type="button" disabled={running || !plan.length} onClick={() => edit(plan.slice(0, -1))}>Undo last</button>
          <button type="button" disabled={running || !plan.length} onClick={() => { edit([]); setHint(false); }}>Start over</button>
        </div>
        <p className="zr-feedback" role="status" data-result={result}>{feedback}</p>
        <details className="zr-hint" open={hint} onToggle={event => setHint(event.currentTarget.open)}><summary>Need a hint?</summary><p>Start by going up. Look for the open squares across the middle row, then turn towards the star.</p></details>
      </section>
    </div>
    <p className="zr-note">No sign-in, sound, or saved progress. This robot only follows the arrows you choose.</p>
  </div>;
}
