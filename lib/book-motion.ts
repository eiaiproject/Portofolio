/** Shared timing policy. The transaction supplies the actual duration to CSS. */
export type NavigationTarget = string;
export type MotionMode = "turn" | "jump";

export function durationFor(from: number, to: number, narrow: boolean, mode: MotionMode): number {
  if (mode === "jump") return 260;
  if (from === 0) return narrow ? 600 : 850;
  if (to === 0) return narrow ? 600 : 700;
  return narrow ? 500 : 600;
}
