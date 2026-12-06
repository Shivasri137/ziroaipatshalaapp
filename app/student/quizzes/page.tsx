import Link from 'next/link';
import {publicQuizzes} from '../../../lib/student/quiz-bank.server';
import {StudentCard} from '../../../components/student/ui';
export default function Page(){return <><h1>Assessments</h1><p>Practice quizzes for the three learning tracks. No grades are stored.</p>{publicQuizzes().map(q=><StudentCard key={q.id}><h2>{q.title}</h2><Link className="zs-button" href={'/student/quizzes/'+q.id}>Start quiz</Link></StudentCard>)}</>;}
