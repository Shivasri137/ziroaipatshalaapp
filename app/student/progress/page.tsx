import {StudentCard,StudentBadge,StudentProgress} from '../../../components/student/ui';
import {courses} from '../../../lib/student/courses';
import {getChapters} from '../../../lib/student/lessons';
import {missions} from '../../../lib/student/missions';
import {publicQuizzes,publicQuiz} from '../../../lib/student/quiz-bank.server';
import {summarizeProgress,rewardPolicy,type ProgressCatalog} from '../../../lib/student/progress';
import Link from 'next/link';
import './progress.css';
export default function Page(){
 const catalog:ProgressCatalog={courses:courses.map(c=>({id:c.id,title:c.title,lessonIds:getChapters(c.id).flatMap(ch=>ch.lessons.map(l=>l.id))})),missionIds:missions.map(m=>m.id),quizzes:publicQuizzes().map(q=>({id:q.id,total:publicQuiz(q.id)?.questions.length??0}))};
 // No authenticated repository yet. Empty records are a demo, not a student's actual history.
 const p=summarizeProgress(catalog,[]);
 return <><section className="zs-hero"><StudentBadge>PROGRESS PREVIEW</StudentBadge><h1>My learning progress</h1><p>Connect an authorized student account to view real progress. The figures below are an empty demonstration, not your learning history.</p></section>
 <div className="zs-progress-grid"><StudentCard><h2>Lessons</h2><p>{p.completedLessons} / {p.totalLessons} published</p><StudentProgress label="Published lesson progress" value={p.percent??0}/></StudentCard><StudentCard><h2>Missions</h2><p>{p.completedMissions} / {p.totalMissions}</p></StudentCard><StudentCard><h2>Experience</h2><p>{p.xp} XP · Level {p.level}</p><StudentProgress label="Next level" value={p.levelPercent}/></StudentCard></div>
 <StudentCard><h2>Course progress</h2>{p.courses.map(c=><div key={c.id} className="zs-progress-course"><Link href={'/student/courses/'+c.id}>{c.title}</Link>{c.percent===null?<p>Lessons not published yet.</p>:<StudentProgress label={c.completed+' of '+c.total+' lessons'} value={c.percent}/>}</div>)}</StudentCard>
 <StudentCard><h2>Assessment performance</h2>{p.quizResults.length?p.quizResults.map(q=><p key={q.id}>{q.id}: {q.score}/{q.total}</p>):<p>No verified assessment records available.</p>}<Link href="/student/quizzes">Explore assessments</Link></StudentCard>
 <StudentCard><h2>Achievement badges</h2><div className="zs-progress-grid">{p.badges.map(b=><div key={b.title}><StudentBadge>{b.earned?'Earned':'Not earned'}</StudentBadge><p>{b.title}</p></div>)}</div><p>Preview reward policy: {rewardPolicy.lesson} XP per verified lesson, {rewardPolicy.mission} per approved mission, {rewardPolicy.quiz} per passed quiz (70% or above). One reward per item; every 100 XP advances a level.</p></StudentCard>
 <StudentCard><h2>Learning history</h2><p>Verified activity history is unavailable until secure account integration.</p><Link href="/student/missions">Explore Mission Lab</Link></StudentCard></>;
}
