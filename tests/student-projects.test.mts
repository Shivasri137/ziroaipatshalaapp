import {test} from 'node:test';
import assert from 'node:assert/strict';
import {validateDraft,validateFileMetadata,MAX_FILE_BYTES,submissionAvailability} from '../lib/student/projects.ts';
test('draft bounds',()=>{assert.equal(validateDraft('Title','Description'),null);assert.ok(validateDraft(' ','Description'));assert.ok(validateDraft('x'.repeat(81),'Description'));assert.ok(validateDraft('Title','x'.repeat(1001)));});
test('metadata checks',()=>{const f={name:'sample.pdf',type:'application/pdf',size:MAX_FILE_BYTES};assert.equal(validateFileMetadata(f),null);assert.ok(validateFileMetadata({...f,size:MAX_FILE_BYTES+1}));assert.ok(validateFileMetadata({...f,size:0}));assert.ok(validateFileMetadata({...f,type:'text/html'}));assert.ok(validateFileMetadata({...f,name:'sample.exe'}));});
test('submission fails closed',()=>assert.equal(submissionAvailability().enabled,false));
