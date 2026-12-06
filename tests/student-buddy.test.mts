import {test} from 'node:test';
import assert from 'node:assert/strict';
import {topics,actions,buddyReply,liveBuddyAvailability} from '../lib/student/buddy.ts';
test('all nine curated combinations',()=>{for(const t of topics)for(const a of actions){const r=buddyReply({topic:t.id,action:a});assert.equal(r?.mode,'curated');assert.ok(r?.text);}});
test('reject arbitrary input and extra fields',()=>{for(const x of [null,[],{}, {topic:'patterns',action:'chat'},{topic:'unknown',action:'hint'},{topic:'patterns',action:'hint',message:'personal data'}])assert.equal(buddyReply(x),null);});
test('live provider fails closed',()=>assert.equal(liveBuddyAvailability().enabled,false));
