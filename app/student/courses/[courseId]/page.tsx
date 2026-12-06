import Link from 'next/link';
import {notFound} from 'next/navigation';
import {getCourse,courses} from '../../../../lib/student/courses';
import {publicQuizzes} from '../../../../lib/student/quiz-bank.server';
import {getChapters} from '../../../../lib/student/lessons';
import {enrollmentAvailability} from '../../../../lib/student/enrollment';
import {StudentBadge,StudentCard,StudentButton} from '../../../../components/student/ui';
export function generateStaticParams(){return courses.map(c=>({courseId:c.id}));}
export default async function CoursePage({params}:{params:Promise<{courseId:string}>}){
 const {courseId}=await params;
 const course=getCourse(courseId);
 if(!course)notFound();
 const enrollment=enrollmentAvailability(courseId);
 const chapters=getChapters(courseId);
 return <>
 <Link href="/student/courses">Back to course catalog</Link>
 <section className="zs-hero"><StudentBadge>{course.trackName} · {course.difficulty}</StudentBadge><h1>{course.title}</h1><p>{course.description}</p><p>Ages {course.minAge}–{course.maxAge} · Unit {course.sequence}</p></section>
 <StudentCard><h2>Learning objective</h2><p>{course.objective}</p></StudentCard>
 <StudentCard><h2>Suggested prerequisites</h2>{course.prerequisites.length?<ul>{course.prerequisites.map(id=><li key={id}><Link href={'/student/courses/'+id}>{getCourse(id)?.title??id}</Link></li>)}</ul>:<p>No previous course required.</p>}<p className="zs-muted">Suggested sequence, not an authorization rule.</p></StudentCard>
 <StudentCard><h2>Course content</h2>{chapters.length?chapters.map(ch=><section key={ch.id}><h3>{ch.title}</h3><ul>{ch.lessons.map(l=><li key={l.id}><Link href={'/student/courses/'+courseId+'/lessons/'+l.id}>{l.title}</Link></li>)}</ul></section>):<p>Lesson content is not published yet.</p>}</StudentCard>
 {publicQuizzes().filter(q=>q.courseId===courseId).map(q=><StudentCard key={q.id}><h2>Assessment</h2><Link className="zs-button" href={'/student/quizzes/'+q.id}>Start preview quiz</Link></StudentCard>)}
 <StudentCard><h2>Enrollment</h2><p>{enrollment.message}</p><StudentButton disabled>Enroll in course</StudentButton></StudentCard>
 </>;
}
