'use client';

import { useState } from 'react';
import Link from 'next/link';
import { StudentBadge } from './ui';
import ActivityPlayer from './activity-player';
import { getActivities } from '../../lib/student/activities';
import type { getLesson, Block } from '../../lib/student/lessons';
import type { TrackId } from '../../lib/student/paths';
import { TrackArt } from './track-preview';

function Content({ block }: { block: Block }) {
  if (block.kind === 'text') return <p>{block.text}</p>;
  // Keep preview media on this origin.
  if (!/^\/learning-media\/[a-zA-Z0-9_/-]+\.[a-zA-Z0-9]+$/.test(block.src)) return <p>Media unavailable.</p>;
  if (block.kind === 'image') return <img className="zs-lesson-media" src={block.src} alt={block.alt} />;
  if (!/^\/learning-media\/[a-zA-Z0-9_/-]+\.vtt$/.test(block.captions)) return <p>{block.transcript}</p>;
  return <><video className="zs-lesson-media" controls preload="none" src={block.src}>
    <track kind="captions" src={block.captions} srcLang="en" label="English" default />
  </video><details><summary>Transcript</summary><p>{block.transcript}</p></details></>;
}

const stepNames = { intro: 'Get the idea', example: 'See an example', practice: 'Try it out' } as const;

export default function LessonReader({ courseId, courseTitle, entry, track }: {
  courseId: string; courseTitle: string; entry: NonNullable<ReturnType<typeof getLesson>>; track: TrackId;
}) {
  const [done, setDone] = useState(false);
  const courseHref = '/student/courses/' + courseId;
  const href = (id: string) => courseHref + '/lessons/' + id;
  const lessons = entry.chapters.flatMap(ch => ch.lessons);
  const practice = entry.lesson.id === 'practice';
  const posterMission = practice && !entry.next && courseId === 'creator-prompts';
  const label = stepNames[entry.lesson.id as keyof typeof stepNames] ?? entry.lesson.title;

  return <div className="zs-lesson-flow">
    <Link className="zs-lesson-back" href={courseHref}>← Back to {courseTitle}</Link>
    <section className="zs-hero zs-lesson-intro">
      <div><StudentBadge>STEP {entry.position} OF {entry.total}</StudentBadge><h1>{label}</h1>
        <p>{courseTitle}</p></div><TrackArt track={track} />
    </section>
    <nav aria-label="Lesson steps" className="zs-lesson-step-nav"><ol>
      {lessons.map((lesson, i) => <li key={lesson.id}><Link href={href(lesson.id)}
        aria-current={lesson.id === entry.lesson.id ? 'step' : undefined}>
        <span aria-hidden="true">{i + 1}</span>{stepNames[lesson.id as keyof typeof stepNames] ?? lesson.title}
      </Link></li>)}
    </ol></nav>
    <article className="zs-card zs-lesson-content" aria-labelledby="learning-title">
      <h2 id="learning-title">{practice ? 'Your challenge' : entry.lesson.id === 'example' ? 'Watch how it works' : 'The big idea'}</h2>
      {entry.lesson.blocks.map((b, i) => <Content key={i} block={b} />)}
      {practice && getActivities(courseId).map(a => <ActivityPlayer key={a.id} activity={a} />)}
    </article>
    <section className="zs-card zs-lesson-finish" aria-labelledby="next-lesson-title">
      <div><h2 id="next-lesson-title">{posterMission ? 'Put your prompt to the test' : entry.next ? 'Ready for the next step?' : 'You reached the last step'}</h2>
        {posterMission && <p>Write a prompt for a school poster, then spot what a prewritten sample got wrong.</p>}
        <button type="button" className="zs-button zs-lesson-secondary" aria-pressed={done} onClick={() => setDone(v => !v)}>
          {done ? '✓ Marked done' : 'Mark this step done'}
        </button>
        <p className="zs-muted" role="status">{done ? 'Marked done on this page only. Nothing is saved.' : 'Just practicing. This preview doesn’t save progress.'}</p>
      </div>
      <div className="zs-lesson-actions">
        {posterMission ? <>
          <Link className="zs-button" href="/student/missions/poster/try">Try the 5-minute poster mission <span aria-hidden="true">→</span></Link>
          <Link className="zs-button zs-lesson-secondary" href="/student/paths">Explore another path</Link>
          {entry.previous && <Link className="zs-button zs-lesson-secondary" href={href(entry.previous.id)}>Previous step</Link>}
        </> : <>
          {entry.previous && <Link className="zs-button zs-lesson-secondary" href={href(entry.previous.id)}>Previous step</Link>}
          {entry.next ? <Link className="zs-button" href={href(entry.next.id)}>Next: {stepNames[entry.next.id as keyof typeof stepNames] ?? entry.next.title} →</Link>
            : <Link className="zs-button" href="/student/paths">Explore another path →</Link>}
        </>}
      </div>
    </section>
  </div>;
}
