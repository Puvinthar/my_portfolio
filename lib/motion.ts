// Motion language. Reveals ease out, state changes ease in-out, nothing bounces
// and nothing runs longer than 1.2s.

export const duration = {
  micro: 0.3,
  standard: 0.7,
  large: 1.1,
} as const;

export const ease = {
  reveal: "expo.out",
  soft: "power3.out",
  state: "power2.inOut",
} as const;

export const stagger = {
  tight: 0.04,
  base: 0.06,
  loose: 0.08,
} as const;
