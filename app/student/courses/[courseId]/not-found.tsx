import Link from 'next/link';
export default function CourseNotFound(){return <section className="zs-card"><h1>Course not found</h1><p>This course is not in the current catalog.</p><Link href="/student/courses">Return to course catalog</Link></section>;}
