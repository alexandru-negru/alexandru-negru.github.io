import { LaneId, RunId } from '../content/cv.model';

export const FROM = 2017;

export interface Run {
  id: RunId;
  start: number;
  /** null means present */
  end: number | null;
  target: string;
}

export interface Lane {
  id: LaneId;
  runs: Run[];
  dots: number[];
}

/** Dates are decimal years: 2023.83 = November 2023. */
export const LANES: Lane[] = [
  {
    id: 'work',
    runs: [
      { id: 'mt', start: 2021.58, end: 2023.83, target: 'mt' },
      { id: 'dev', start: 2023.83, end: null, target: 'dev' },
    ],
    dots: [2021.58, 2022.67, 2023.83],
  },
  {
    id: 'proj',
    runs: [
      { id: 'sk', start: 2025, end: 2025.5, target: 'sk' },
      { id: 'ws', start: 2025.5, end: 2026.5, target: 'ws' },
    ],
    dots: [2025, 2025.5, 2026.5],
  },
  {
    id: 'edu',
    runs: [
      { id: 'col', start: 2017.67, end: 2021.5, target: 'edu' },
      { id: 'uni', start: 2021.67, end: 2025.5, target: 'edu' },
    ],
    dots: [2017.67, 2021.67, 2025.5],
  },
];

/** The thesis was about SkillMap: draws the dotted link between studies and projects. */
export const THESIS = 2025.5;
