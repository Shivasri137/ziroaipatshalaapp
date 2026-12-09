import test from 'node:test';
import assert from 'node:assert/strict';
import { traceRobot, robotGoal, robotStart, robotMoveLimit } from '../lib/student/robot-steps.ts';

test('stops at the rocket and ignores later commands', () => {
  const path = traceRobot(['up','right','right','up','down']);
  assert.equal(path.length, 4);
  assert.deepEqual(path.at(-1), {square:robotGoal,step:4,result:'home'});
});
test('identifies the first blocked or out-of-bounds step', () => {
  for (const move of ['right','left','down'] as const) {
    assert.deepEqual(traceRobot([move])[0], {square:robotStart,step:1,result:'bump'});
  }
});
test('short or empty plans do not win; plans are bounded', () => {
  assert.deepEqual(traceRobot([]),[]);
  assert.equal(traceRobot(['up']).at(-1)?.result,'short');
  assert.equal(traceRobot(['up','down','up','down','up','down','up','down','up']).length,robotMoveLimit);
});
