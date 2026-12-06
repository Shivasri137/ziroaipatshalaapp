import {test} from 'node:test';
import assert from 'node:assert/strict';
import {tracks,recommendTrack,getTrack,filterUnits} from '../lib/student/paths.ts';
test('age boundaries',()=>{for(const [age,id] of [[7,'explorer'],[10,'explorer'],[11,'creator'],[14,'creator'],[15,'innovator'],[18,'innovator']] as const)assert.equal(recommendTrack(age)?.id,id);for(const age of [6,19,10.5,NaN,Infinity])assert.equal(recommendTrack(age),undefined);});
test('unique tracks and units',()=>{assert.equal(new Set(tracks.map(t=>t.id)).size,3);for(const t of tracks){assert.equal(new Set(t.units.map(u=>u.id)).size,t.units.length);assert.ok(t.units.every(u=>u.objective.length>0));}});
test('difficulty filtering',()=>{const t=getTrack('explorer')!;assert.equal(filterUnits(t,'all').length,6);assert.equal(filterUnits(t,'advanced').length,0);assert.ok(filterUnits(t,'beginner').every(u=>u.difficulty==='beginner'));assert.equal(getTrack('unknown'),undefined);});
