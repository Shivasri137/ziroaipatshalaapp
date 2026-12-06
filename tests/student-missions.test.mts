import {test} from 'node:test';
import assert from 'node:assert/strict';
import {missions,getMission,filterMissions} from '../lib/student/missions.ts';
test('unique missions and valid rubric',()=>{assert.equal(new Set(missions.map(m=>m.id)).size,6);for(const m of missions){assert.equal(m.rubric.reduce((n,r)=>n+r.points,0),10);assert.ok(m.steps.length>0&&m.minutes>0);}});
test('track and difficulty filters',()=>{assert.equal(filterMissions('explorer','all').length,2);assert.equal(filterMissions('innovator','advanced').length,1);assert.equal(filterMissions('explorer','advanced').length,0);assert.equal(getMission('missing'),undefined);});
