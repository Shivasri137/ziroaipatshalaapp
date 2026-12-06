import {test} from 'node:test';
import assert from 'node:assert/strict';
import {activities,getActivities,evaluateActivity} from '../lib/student/activities.ts';
test('four activities across three courses',()=>{assert.equal(activities.length,4);assert.equal(getActivities('explorer-intro').length,2);assert.equal(getActivities('unknown').length,0);});
test('correct, missing and invalid answers',()=>{for(const a of activities){assert.ok(evaluateActivity(a,{}).every(r=>!r.answered&&!r.correct));assert.ok(evaluateActivity(a,Object.fromEntries(a.items.map(i=>[i.id,i.answer]))).every(r=>r.answered&&r.correct));assert.ok(evaluateActivity(a,Object.fromEntries(a.items.map(i=>[i.id,'invalid']))).every(r=>!r.answered&&!r.correct));}});
