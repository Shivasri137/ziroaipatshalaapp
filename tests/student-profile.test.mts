import {test} from 'node:test';
import assert from 'node:assert/strict';
import {projectStudentProfile,profileHttpStatus} from '../lib/student/profile.ts';
import {readCurrentStudentProfile} from '../lib/student/profile.server.ts';
test('minimal projection',()=>{assert.deepEqual(projectStudentProfile({displayName:' Sample ',track:'creator',email:'private'}),{displayName:'Sample',track:'creator'});assert.equal(projectStudentProfile({displayName:'',track:'creator'}),null);assert.equal(projectStudentProfile({displayName:'Sample',track:'admin'}),null);});
test('fail closed',async()=>{assert.deepEqual(await readCurrentStudentProfile(),{status:'unavailable'});assert.equal(profileHttpStatus({status:'unavailable'}),503);assert.equal(profileHttpStatus({status:'unauthenticated'}),401);assert.equal(profileHttpStatus({status:'forbidden'}),403);});
