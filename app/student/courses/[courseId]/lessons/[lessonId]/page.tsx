import {notFound} from 'next/navigation';
import {getCourse} from '../../../../../../lib/student/courses';
import {getLesson,lessonParams} from '../../../../../../lib/student/lessons';
import LessonReader from '../../../../../../components/student/lesson-reader';
import './lesson.css';
export function generateStaticParams(){return lessonParams();}
export default async function LessonPage({params}:{params:Promise<{courseId:string;lessonId:string}>}){
 const {courseId,lessonId}=await params;const course=getCourse(courseId);const entry=getLesson(courseId,lessonId);
 if(!course||!entry)notFound();
 return <LessonReader key={courseId+'/'+lessonId} courseId={courseId} courseTitle={course.title} track={course.track} entry={entry}/>;
}
