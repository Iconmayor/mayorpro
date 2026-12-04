import { cubicBezier } from 'framer-motion';

export const END = 24.9;
export const REDUCED_T = 19.6;

export const easeInOutSoft = cubicBezier(0.65, 0, 0.35, 1);
export const easeOutBack = cubicBezier(0.34, 1.4, 0.64, 1);
export const easeOutExpo = cubicBezier(0.16, 1, 0.3, 1);

export interface Cue {
  start: number;
  end: number;
  lines: string[];
  mask?: boolean;
}

// Kinetic headline steps (decorative; the real h1 is always in the DOM).
export const cues: Cue[] = [
  { start: 0.6, end: 4.6, lines: ['We build'] },
  { start: 4.6, end: 9.6, lines: ['Digital', 'experiences'] },
  { start: 9.8, end: 15.2, lines: ['Websites'], mask: true },
  { start: 15.4, end: 20, lines: ['That grow', 'businesses'] },
];

export const cueAt = (t: number) => cues.findIndex((c) => t >= c.start && t < c.end);
