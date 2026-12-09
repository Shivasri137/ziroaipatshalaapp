import {test} from 'node:test';
import assert from 'node:assert/strict';
import {activities,getActivities,evaluateActivity} from '../lib/student/activities.ts';
test('four activities across three courses',()=>{assert.equal(activities.length,4);assert.equal(getActivities('explorer-intro').length,2);assert.equal(getActivities('unknown').length,0);});
test('correct, missing and invalid answers',()=>{for(const a of activities){assert.ok(evaluateActivity(a,{}).every(r=>!r.answered&&!r.correct));assert.ok(evaluateActivity(a,Object.fromEntries(a.items.map(i=>[i.id,i.answer]))).every(r=>r.answered&&r.correct));assert.ok(evaluateActivity(a,Object.fromEntries(a.items.map(i=>[i.id,'invalid']))).every(r=>!r.answered&&!r.correct));}});

test('Explorer can correctly predict a wrong fruit label',()=>{
 const rule=getActivities('explorer-intro').find(a=>a.id==='pattern-sim');
 assert.ok(rule);
 const lime=evaluateActivity(rule,{lime:'apple'}).find(r=>r.id==='lime');
 assert.equal(lime?.correct,true);
 assert.match(lime?.explanation??'',/sorter got it wrong: it is a lime/);
});
