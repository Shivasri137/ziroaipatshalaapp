import {publicQuiz} from '../../../../lib/student/quiz-bank.server';
export async function GET(_request:Request,{params}:{params:Promise<{id:string}>}){
 const quiz=publicQuiz((await params).id);
 return Response.json(quiz??{error:'Quiz not found'},{status:quiz?200:404,headers:{'Cache-Control':'no-store'}});
}
