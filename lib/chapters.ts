type Chapter = {
  id: string;
  start: number;
  end: number;
  focus: number;
  // Scroll fraction, film time in seconds, horizontal focal point.
  beats: [number, number, number][];
};

export const chapters: Chapter[] = [
  { id: "top", start: 0, end: 2, focus: 38, beats: [[0.42, 0.52, 40], [0.66, 0.84, 55]] },
  { id: "about", start: 2, end: 8, focus: 50, beats: [[0.38, 4, 50], [0.54, 5.6, 53], [0.72, 6.7, 50]] },
  {
    id: "practice", start: 8, end: 21, focus: 50,
    // Linger on each test result. Finish before the doors cover the display.
    beats: [
      [0.1, 9.3, 50], [0.16, 10.45, 50],
      [0.29, 12.8, 50], [0.35, 13.95, 50],
      [0.48, 16.3, 50], [0.54, 17.45, 50],
      [0.69, 19.8, 50], [0.84, 20.9, 50],
    ],
  },
  { id: "doors", start: 21, end: 22, focus: 50, beats: [] },
  { id: "projects", start: 22, end: 24, focus: 50, beats: [] },
  { id: "experience", start: 24, end: 25, focus: 48, beats: [] },
  { id: "skills", start: 25, end: 25.5, focus: 60, beats: [] },
  { id: "ai-workflow", start: 25.5, end: 26, focus: 70, beats: [] },
  { id: "vision", start: 26, end: 30, focus: 22, beats: [[0.65, 28.8, 48]] },
  { id: "contact", start: 30, end: 31.95, focus: 35, beats: [] },
];

export const windows = {
  push: [0.37, 0.68], pull: [0.72, 0.94],
  letters: [0.08, 0.2], exit: [0.24, 0.34],
} as const;
