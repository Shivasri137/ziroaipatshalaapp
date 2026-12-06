import {gradeQuiz,publicQuiz} from '../../../../lib/student/quiz-bank.server';
export async function POST(request:Request){
 const headers={'Cache-Control':'no-store'};
 const fail=(error:string,status:number)=>Response.json({error},{status,headers});
 if(request.headers.get('content-type')?.split(';')[0].trim().toLowerCase()!=='application/json')return fail('JSON required',415);
 try{
 const reader=request.body?.getReader();if(!reader)return fail('Missing body',400);
 const decoder=new TextDecoder();let raw='',size=0;
 while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>4096){await reader.cancel();return fail('Request too large',413);}raw+=decoder.decode(value,{stream:true});}raw+=decoder.decode();
 const body=JSON.parse(raw);if(!body||typeof body!=='object'||Array.isArray(body)||Object.keys(body).length!==2||!Object.prototype.hasOwnProperty.call(body,'quizId')||!Object.prototype.hasOwnProperty.call(body,'answers'))return fail('Invalid request',400);if(typeof body.quizId!=='string'||!publicQuiz(body.quizId))return fail('Quiz not found',404);
 const result=gradeQuiz(body.quizId,body.answers);if(!result)return fail('Invalid or incomplete answers',400);
 return Response.json({...result,mode:'preview',saved:false},{headers});
 }catch{return fail('Invalid request',400);}
}
