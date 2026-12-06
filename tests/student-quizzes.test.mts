import {test} from 'node:test';
import assert from 'node:assert/strict';
import {publicQuiz,publicQuizzes,gradeQuiz} from '../lib/student/quiz-bank.server.ts';
test('public payload omits keys',()=>{for(const q of publicQuizzes()){const quiz=publicQuiz(q.id)!;assert.equal(quiz.questions.length,3);assert.ok(quiz.questions.every(x=>!('answer' in x)&&!('explanation' in x)));}});
test('scoring and validation',()=>{assert.equal(gradeQuiz('explorer-ai',{q1:'0',q2:'true',q3:'1'})?.score,3);assert.equal(gradeQuiz('explorer-ai',{q1:'1',q2:'false',q3:'0'})?.score,0);assert.equal(gradeQuiz('explorer-ai',{q1:'0'}),undefined);assert.equal(gradeQuiz('explorer-ai',{q1:'0',q2:'true',q3:'bad'}),undefined);assert.equal(gradeQuiz('missing',{}),undefined);});
