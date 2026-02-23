import { MultiplierLevel } from '../types';

export const MULTIPLIERS: MultiplierLevel[] = [
  { level: 1, text: "Kelipatan 1", modal: "80k", multiplier: 1 },
  { level: 2, text: "Kelipatan 3", modal: "400k", multiplier: 3 },
  { level: 3, text: "Kelipatan 8", modal: "800k", multiplier: 8 },
  { level: 4, text: "Kelipatan 24", modal: "4.000k", multiplier: 24 },
  { level: 5, text: "Kelipatan 72", modal: "8.000k", multiplier: 72 },
  { level: 6, text: "Kelipatan 216", modal: "40.000k", multiplier: 216 }
];

export const LEOPARD_PAYOUT = 180;
export const BIG_SMALL_PAYOUT = 1;
export const ODD_EVEN_PAYOUT = 1;

export const STORAGE_KEYS = {
  HISTORY: 'sicbo_history',
  BANKROLL: 'sicbo_bankroll',
  SETTINGS: 'sicbo_settings'
};
