'use client';
import {useState} from 'react';
import {StudentCard,StudentBadge,StudentProgress} from './ui';
import type {Quiz,QuizResult} from '../../lib/student/quiz-types';
export default function QuizPlayer({quiz}:{quiz:Quiz}){
 const [answers,setAnswers]=useState<Record<string,string>>({});const [result,setResult]=useState<QuizResult|null>(null);const [busy,setBusy]=useState(false);const [error,setError]=useState('');
 async function submit(){if(busy)return;setBusy(true);setError('');try{const response=await fetch('/api/quizzes/submit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({quizId:quiz.id,answers})});if(!response.ok)throw Error();setResult(await response.json());}catch{setError('Unable to check answers. Please retry.');}finally{setBusy(false);}}
 return <><section className="zs-hero"><StudentBadge>ASSESSMENT PREVIEW</StudentBadge><h1>{quiz.title}</h1><p>Choose one answer per question. Results are not saved.</p></section><StudentProgress label="Questions answered" value={Object.keys(answers).length/quiz.questions.length*100}/>
 {quiz.questions.map((q,i)=><StudentCard key={q.id}><fieldset disabled={busy||!!result}><legend>{i+1}. {q.prompt}</legend>{q.options.map(o=><label key={o.id} style={{display:'flex',gap:10,padding:10}}><input type="radio" name={q.id} checked={answers[q.id]===o.id} onChange={()=>setAnswers(a=>({...a,[q.id]:o.id}))}/>{o.label}</label>)}</fieldset>{result&&<p>{result.items.find(x=>x.id===q.id)?.correct?'Correct. ':'Review: '}{result.items.find(x=>x.id===q.id)?.explanation}</p>}</StudentCard>)}
 {error&&<p role="alert">{error}</p>}{result?<StudentCard><h2 role="status">Score: {result.score} / {result.total}</h2><p>Preview only. No official grade or certificate.</p><button className="zs-button" onClick={()=>{setAnswers({});setResult(null);setError('');}}>Try again</button></StudentCard>:<button className="zs-button" disabled={busy||Object.keys(answers).length!==quiz.questions.length} onClick={submit}>{busy?'Checking…':'Submit quiz'}</button>}</>;
}
