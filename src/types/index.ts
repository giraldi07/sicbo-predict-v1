export interface DiceRoll {
  id: number;
  num: number;
  dice: number[];
  total: number;
  isBig: boolean;
  isOdd: boolean;
  isLeopard: boolean;
  leopardNumber?: number;
  prediction: Prediction | null;
  isCorrectSize: boolean | null;
  isCorrectParity: boolean | null;
  isCorrectLeopard: boolean | null;
  betAmount?: number;
  result?: number;
}

export interface Prediction {
  size: 'BIG' | 'SMALL';
  parity: 'ODD' | 'EVEN';
  reason: string;
  pattern: string;
  lossStreak: number;
  betAdvice: MultiplierLevel;
  leopardWarning: boolean;
  leopardPrediction?: number;
  confidence: number;
}

export interface MultiplierLevel {
  level: number;
  text: string;
  modal: string;
  multiplier: number;
}

export interface BankrollState {
  initialBalance: number;
  currentBalance: number;
  totalWins: number;
  totalLosses: number;
  biggestWin: number;
  biggestLoss: number;
  sessionProfit: number;
}

export interface Statistics {
  totalGames: number;
  correctPredictions: number;
  winRate: number;
  bigCount: number;
  smallCount: number;
  oddCount: number;
  evenCount: number;
  leopardCount: number;
  currentStreak: number;
  bestStreak: number;
  worstStreak: number;
}
