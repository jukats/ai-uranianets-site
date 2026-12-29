/** Recenter a repeated track without changing its visible image offset. */
export function loopPosition(position: number, cycleWidth: number): number {
  if (cycleWidth <= 0) return position;
  return 2 * cycleWidth + ((position % cycleWidth) + cycleWidth) % cycleWidth;
}
