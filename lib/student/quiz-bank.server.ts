import type {Question,Quiz,QuizResult} from './quiz-types';
type Keyed=Question&{answer:string;explanation:string};
const tf=[{id:'true',label:'True'},{id:'false',label:'False'}];
const mc=(id:string,prompt:string,labels:string[],answer:string,explanation:string):Keyed=>({id,kind:'mcq',prompt,options:labels.map((label,i)=>({id:String(i),label})),answer,explanation});
const truth=(id:string,prompt:string,answer:string,explanation:string):Keyed=>({id,kind:'true_false',prompt,options:tf,answer,explanation});
const bank:readonly (Omit<Quiz,'questions'>&{questions:readonly Keyed[]})[]=[
{id:'explorer-ai',courseId:'explorer-intro',title:'AI foundations',questions:[mc('q1','What can AI learn from examples?',['Patterns','Feelings','Magic'],'0','AI can learn patterns from examples.'),truth('q2','AI can make mistakes.','true','AI predictions are not always correct.'),mc('q3','What should you keep private from unfamiliar AI tools?',['A fictional fruit','Your home address','An imaginary robot'],'1','Keep identifying information private.')]},
{id:'creator-prompts',courseId:'creator-prompts',title:'Prompt design',questions:[mc('q1','What describes who will read an AI response?',['Format','Goal','Audience'],'2','Audience identifies the intended reader.'),truth('q2','A clear prompt guarantees a factually correct answer.','false','Even clear prompts can produce errors.'),mc('q3','Which instruction specifies a format?',['Write five sentences','Write for children','Explain a topic'],'0','Five sentences specifies the output structure.')]},
{id:'innovator-python',courseId:'innovator-python',title:'Python foundations',questions:[mc('q1','What is score after score = 2 followed by score = score + 1?',['2','3','1'],'1','Adding one to two gives three.'),truth('q2','Indentation defines Python code blocks.','true','Python uses indentation to group statements.'),mc('q3','Which expression checks whether score is at least 3?',['score < 3','score == 2','score >= 3'],'2','The >= operator includes equality and greater values.')]}
];
export function publicQuizzes(){return bank.map(({id,courseId,title})=>({id,courseId,title}));}
export function publicQuiz(id:string):Quiz|undefined{const q=bank.find(q=>q.id===id);if(!q)return;return {id:q.id,courseId:q.courseId,title:q.title,questions:q.questions.map(({id,kind,prompt,options})=>({id,kind,prompt,options}))};}
export function gradeQuiz(id:string,input:unknown):QuizResult|undefined{
 const q=bank.find(q=>q.id===id);if(!q||!input||typeof input!=='object'||Array.isArray(input))return;
 const answers=input as Record<string,unknown>;
 if(Object.keys(answers).length!==q.questions.length||!q.questions.every(x=>Object.prototype.hasOwnProperty.call(answers,x.id)&&x.options.some(o=>o.id===answers[x.id])))return;
 const items=q.questions.map(x=>({id:x.id,correct:answers[x.id]===x.answer,explanation:x.explanation}));
 return {score:items.filter(x=>x.correct).length,total:items.length,items};
}
