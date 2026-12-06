import {test} from 'node:test';
import assert from 'node:assert/strict';
import {summarizeProgress,type ProgressCatalog,type VerifiedRecord} from '../lib/student/progress.ts';
const catalog:ProgressCatalog={courses:[{id:'a',title:'A',lessonIds:['one','two']},{id:'b',title:'B',lessonIds:[]}],missionIds:['m'],quizzes:[{id:'q',total:3}]};
test('empty progress and unpublished course',()=>{const p=summarizeProgress(catalog,[]);assert.equal(p.xp,0);assert.equal(p.level,1);assert.equal(p.courses[1].percent,null);});
test('deduplication and invalid records',()=>{const records:VerifiedRecord[]=[{kind:'lesson',courseId:'a',lessonId:'one'},{kind:'lesson',courseId:'a',lessonId:'one'},{kind:'lesson',courseId:'a',lessonId:'bad'},{kind:'mission',missionId:'m'},{kind:'mission',missionId:'m'},{kind:'quiz',quizId:'q',score:3},{kind:'quiz',quizId:'q',score:1},{kind:'quiz',quizId:'q',score:99}];const p=summarizeProgress(catalog,records);assert.equal(p.xp,60);assert.equal(p.percent,50);assert.equal(p.quizResults[0].score,3);assert.equal(p.completedMissions,1);});
test('failed quiz earns no XP',()=>assert.equal(summarizeProgress(catalog,[{kind:'quiz',quizId:'q',score:2}]).xp,0));
