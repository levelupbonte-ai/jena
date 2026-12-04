export type TattooSizeKey = 'mini' | 'medium' | 'large' | 'custom';

export interface TattooEstimate {
  minEur: number;
  maxEur: number;
  durationLabel: string;
  depositEur: number;
}

const BASE_BY_SIZE: Record<TattooSizeKey, { min: number; max: number; duration: string; deposit: number }> = {
  mini: { min: 250, max: 400, duration: '1.5 – 2.5 hrs', deposit: 100 },
  medium: { min: 450, max: 750, duration: '3 – 4.5 hrs', deposit: 100 },
  large: { min: 850, max: 1250, duration: '1 private day (6 – 7 hrs)', deposit: 150 },
  custom: { min: 1300, max: 2200, duration: '2 or more sessions', deposit: 200 },
};

const STYLE_MULTIPLIER: Record<string, number> = {
  'Fine Line': 1,
  'Micro-Realism': 1.2,
  'Blackwork & Engraving': 1.1,
  'Ornamental & Flow': 1.05,
  'Custom / Cover-Up': 1.15,
};

function roundToTen(value: number): number {
  return Math.round(value / 10) * 10;
}

export function estimateTattooSession(style: string, size: TattooSizeKey): TattooEstimate {
  const base = BASE_BY_SIZE[size];
  const factor = STYLE_MULTIPLIER[style] ?? 1;

  return {
    minEur: roundToTen(base.min * factor),
    maxEur: roundToTen(base.max * factor),
    durationLabel: base.duration,
    depositEur: base.deposit,
  };
}
