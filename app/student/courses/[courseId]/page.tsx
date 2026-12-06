import Link from 'next/link';
import {notFound} from 'next/navigation';
import {getCourse,courses} from '../../../../lib/student/courses';
import {enrollmentAvailability} from '../../../../lib/student/enrollment';
import {StudentBadge,StudentCard,StudentButton} from '../../../../components/student/ui';
export function generateStaticParams(){return courses.map(c=>({courseId:c.id}));}
export default async function CoursePage({params}:{params:Promise<{courseId:string}>}){
 const {courseId}=await params;
 const course=getCourse(courseId);
 if(!course)notFound();
 const enrollment=enrollmentAvailability(courseId);
 return <>
 <Link href="/student/courses">Back to course catalog</Link>
 <section className="zs-hero"><StudentBadge>{course.trackName} · {course.difficulty}</StudentBadge><h1>{course.title}</h1><p>{course.description}</p><p>Ages {course.minAge}–{course.maxAge} · Unit {course.sequence}</p></section>
 <StudentCard><h2>Learning objective</h2><p>{course.objective}</p></StudentCard>
 <StudentCard><h2>Suggested prerequisites</h2>{course.prerequisites.length?<ul>{course.prerequisites.map(id=><li key={id}><Link href={'/student/courses/'+id}>{getCourse(id)?.title??id}</Link></li>)}</ul>:<p>No previous course required.</p>}<p className="zs-muted">Suggested sequence, not an authorization rule.</p></StudentCard>
 <StudentCard><h2>Course content</h2><p>Chapter and lesson content will be added in the next milestone.</p></StudentCard>
 <StudentCard><h2>Enrollment</h2><p>{enrollment.message}</p><StudentButton disabled>Enroll in course</StudentButton></StudentCard>
 </>;
}
