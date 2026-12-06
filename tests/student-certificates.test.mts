import {test} from 'node:test';
import assert from 'node:assert/strict';
import {certificateEligibility,issuanceAvailability,isVerificationId} from '../lib/student/certificates.ts';
import {createVerificationId} from '../lib/student/certificate-id.server.ts';
const r={courseId:'a',curriculumApproved:true,lessonIds:['1','2'],quizId:'q',quizTotal:10};
const e={enrolled:true,completedLessonIds:['1','2'],quizId:'q',quizScore:7};
test('eligibility and boundaries',()=>{assert.equal(certificateEligibility(r,e).eligible,true);for(const x of [{...e,enrolled:false},{...e,quizScore:6},{...e,quizScore:11},{...e,quizId:'other'},{...e,completedLessonIds:['1','1']}])assert.equal(certificateEligibility(r,x).eligible,false);assert.equal(certificateEligibility({...r,curriculumApproved:false},e).eligible,false);assert.equal(certificateEligibility({...r,lessonIds:[]},e).eligible,false);});
test('issuance disabled and identifiers',()=>{assert.equal(issuanceAvailability().enabled,false);const ids=Array.from({length:100},()=>createVerificationId());assert.equal(new Set(ids).size,100);assert.ok(ids.every(isVerificationId));assert.equal(isVerificationId('SAMPLE'),false);});
