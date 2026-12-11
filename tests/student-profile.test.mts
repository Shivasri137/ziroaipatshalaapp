import {test} from 'node:test';
import assert from 'node:assert/strict';
import {loadStudentProfile,projectStudentProfile,profileHttpStatus} from '../lib/student/profile.ts';
test('minimal projection',()=>{
  assert.deepEqual(projectStudentProfile({displayName:' Sample ',track:'creator',email:'private'}),{displayName:'Sample',track:'creator'});
  assert.equal(projectStudentProfile({displayName:'',track:'creator'}),null);
  assert.equal(projectStudentProfile({displayName:'Sample',track:'admin'}),null);
});
test('student sees only the validated name and learning track',async()=>{
  let reads=0;
  const state=await loadStudentProfile(async()=>({status:'student',readOwnProfile:async()=>{reads++;return {displayName:'Sample',track:'creator',email:'private'};}}));
  assert.deepEqual(state,{status:'ready',profile:{displayName:'Sample',track:'creator'}});
  assert.equal(reads,1);
  assert.equal(profileHttpStatus(state),200);
});
test('signed-out and forbidden requests do not read profile data',async()=>{
  for(const [status,code] of [['unauthenticated',401],['forbidden',403]] as const){
    const state=await loadStudentProfile(async()=>({status,readOwnProfile:async()=>assert.fail('Unauthorized read')}));
    assert.deepEqual(state,{status});
    assert.equal(profileHttpStatus(state),code);
  }
});
test('missing or malformed profiles and errors fail closed',async()=>{
  const state=await loadStudentProfile(async()=>{throw new Error('not configured');});
  assert.equal(profileHttpStatus(state),503);
  for(const readOwnProfile of [async()=>null,async()=>({displayName:'Sample',track:null}),async()=>{throw new Error('database unavailable');}]){
    assert.deepEqual(await loadStudentProfile(async()=>({status:'student',readOwnProfile})),{status:'unavailable'});
  }
});
