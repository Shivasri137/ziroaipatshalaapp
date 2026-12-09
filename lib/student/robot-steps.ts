export type Move = 'up' | 'right' | 'down' | 'left';
export type Square = Readonly<{ col: number; row: number }>;
export const robotStart: Square = { col: 0, row: 2 };
export const robotGoal: Square = { col: 2, row: 0 };
export const robotBlocks: readonly Square[] = [{ col: 0, row: 0 }, { col: 1, row: 0 }, { col: 1, row: 2 }, { col: 2, row: 2 }];
export const robotMoveLimit = 8;
export const directions: Readonly<Record<Move, { label: string; arrow: string; col: number; row: number }>> = {
  up: { label: 'Up', arrow: '↑', col: 0, row: -1 },
  right: { label: 'Right', arrow: '→', col: 1, row: 0 },
  down: { label: 'Down', arrow: '↓', col: 0, row: 1 },
  left: { label: 'Left', arrow: '←', col: -1, row: 0 },
};
export const sameSquare = (a: Square, b: Square) => a.col === b.col && a.row === b.row;
export type RobotFrame = { square: Square; step: number; result: 'moving' | 'bump' | 'home' | 'short' };
export function traceRobot(plan: readonly Move[]): RobotFrame[] {
  const frames: RobotFrame[] = [];
  let square = robotStart;
  for (const [index, move] of plan.slice(0, robotMoveLimit).entries()) {
    const delta = directions[move];
    const next = { col: square.col + delta.col, row: square.row + delta.row };
    if (next.col < 0 || next.col > 2 || next.row < 0 || next.row > 2 || robotBlocks.some(block => sameSquare(block, next))) {
      return [...frames, { square, step: index + 1, result: 'bump' }];
    }
    square = next;
    const result = sameSquare(square, robotGoal) ? 'home' : 'moving';
    frames.push({ square, step: index + 1, result });
    if (result === 'home') return frames;
  }
  if (frames.length) frames[frames.length - 1] = { ...frames[frames.length - 1], result: 'short' };
  return frames;
}
