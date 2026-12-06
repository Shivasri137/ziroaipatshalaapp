import {notFound} from 'next/navigation';
import {publicQuiz} from '../../../../lib/student/quiz-bank.server';
import QuizPlayer from '../../../../components/student/quiz-player';
export default async function Page({params}:{params:Promise<{quizId:string}>}){const quiz=publicQuiz((await params).quizId);if(!quiz)notFound();return <QuizPlayer key={quiz.id} quiz={quiz}/>;}
