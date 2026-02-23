import { DiceRoll, Prediction } from '../types';
import { MULTIPLIERS } from './constants';

export const analyzeLeopardPattern = (history: DiceRoll[]): { warning: boolean; prediction: number | undefined; confidence: number } => {
  if (history.length < 10) {
    return { warning: false, prediction: undefined, confidence: 0 };
  }

  const leopardHistory = history.filter(h => h.isLeopard);
  const gamesSinceLastLeopard = history.findIndex(h => h.isLeopard);

  if (gamesSinceLastLeopard === -1) {
    if (history.length > 50) {
      const frequencyMap = new Map<number, number>();
      history.slice(0, 30).forEach(h => {
        h.dice.forEach(die => {
          frequencyMap.set(die, (frequencyMap.get(die) || 0) + 1);
        });
      });

      let maxCount = 0;
      let hotNumber = 1;
      frequencyMap.forEach((count, num) => {
        if (count > maxCount) {
          maxCount = count;
          hotNumber = num;
        }
      });

      return {
        warning: true,
        prediction: hotNumber,
        confidence: Math.min(95, 60 + (history.length - 50) * 0.5)
      };
    }
    return { warning: false, prediction: undefined, confidence: 0 };
  }

  if (gamesSinceLastLeopard > 30) {
    const recentDice = history.slice(0, 10).flatMap(h => h.dice);
    const frequencyMap = new Map<number, number>();
    recentDice.forEach(die => {
      frequencyMap.set(die, (frequencyMap.get(die) || 0) + 1);
    });

    let maxCount = 0;
    let hotNumber = 1;
    frequencyMap.forEach((count, num) => {
      if (count > maxCount) {
        maxCount = count;
        hotNumber = num;
      }
    });

    return {
      warning: true,
      prediction: hotNumber,
      confidence: Math.min(98, 70 + gamesSinceLastLeopard * 0.5)
    };
  }

  return { warning: false, prediction: undefined, confidence: 0 };
};

export const generatePrediction = (history: DiceRoll[]): Prediction => {
  if (history.length === 0) {
    return {
      size: 'SMALL',
      parity: 'EVEN',
      reason: 'Menunggu Data (Pemanasan)',
      pattern: 'ANALISIS AWAL',
      lossStreak: 0,
      betAdvice: MULTIPLIERS[0],
      leopardWarning: false,
      confidence: 50
    };
  }

  let currentLossStreak = 0;
  for (let i = 0; i < history.length; i++) {
    if (history[i].prediction && !history[i].isCorrectSize) {
      currentLossStreak++;
    } else if (history[i].prediction && history[i].isCorrectSize) {
      break;
    }
  }

  const betIndex = Math.min(currentLossStreak, MULTIPLIERS.length - 1);
  const betAdvice = MULTIPLIERS[betIndex];

  const leopardAnalysis = analyzeLeopardPattern(history);

  const sizes = history.map(h => h.isBig ? 'BIG' : 'SMALL');
  const parities = history.map(h => h.isOdd ? 'ODD' : 'EVEN');

  let nextSize: 'BIG' | 'SMALL' = 'BIG';
  let nextParity: 'ODD' | 'EVEN' = 'ODD';
  let reason = '';
  let patternName = '';
  let confidence = 50;

  if (sizes.length >= 5) {
    const last5 = sizes.slice(0, 5);
    const bigCount = last5.filter(s => s === 'BIG').length;
    const smallCount = last5.filter(s => s === 'SMALL').length;

    if (bigCount >= 4) {
      nextSize = 'SMALL';
      reason = `Dominasi BIG terdeteksi (${bigCount}/5). Koreksi ke SMALL imminent!`;
      patternName = 'KOREKSI DOMINASI';
      confidence = 70 + (bigCount * 5);
    } else if (smallCount >= 4) {
      nextSize = 'BIG';
      reason = `Dominasi SMALL terdeteksi (${smallCount}/5). Koreksi ke BIG imminent!`;
      patternName = 'KOREKSI DOMINASI';
      confidence = 70 + (smallCount * 5);
    } else {
      const last1 = sizes[0];
      const last2 = sizes[1];
      const last3 = sizes[2];

      if (last1 === last2 && last2 === last3) {
        nextSize = last1;
        reason = `Tren ${last1} sangat kuat (3x beruntun). Ikuti momentum!`;
        patternName = 'NAGA KUAT';
        confidence = 75;
      } else if (last1 === last2) {
        if (currentLossStreak > 0 && history[0].prediction?.pattern === 'PINGPONG') {
          nextSize = last1;
          reason = `AI Koreksi! Pola beralih ke NAGA. Ikuti ${last1}!`;
          patternName = 'NAGA (STREAK)';
          confidence = 80;
        } else {
          nextSize = last1;
          reason = `Tren ${last1} berkembang. Riding the wave!`;
          patternName = 'NAGA (STREAK)';
          confidence = 68;
        }
      } else if (last1 !== last2 && last2 !== last3) {
        if (currentLossStreak > 0 && history[0].prediction?.pattern?.includes('NAGA')) {
          nextSize = last1 === 'BIG' ? 'SMALL' : 'BIG';
          reason = 'AI Koreksi! Tren NAGA putus. Switch ke PINGPONG!';
          patternName = 'PINGPONG';
          confidence = 82;
        } else {
          nextSize = last1 === 'BIG' ? 'SMALL' : 'BIG';
          reason = 'Pola Zig-zag konsisten terdeteksi.';
          patternName = 'PINGPONG';
          confidence = 72;
        }
      } else {
        nextSize = last1 === 'BIG' ? 'SMALL' : 'BIG';
        reason = 'Pola transisi. Antisipasi perubahan.';
        patternName = 'TRANSISI';
        confidence = 60;
      }
    }

    const recentParities = parities.slice(0, 5);
    const oddCount = recentParities.filter(p => p === 'ODD').length;
    const evenCount = recentParities.filter(p => p === 'EVEN').length;

    if (oddCount >= 4) {
      nextParity = 'EVEN';
      confidence += 5;
    } else if (evenCount >= 4) {
      nextParity = 'ODD';
      confidence += 5;
    } else {
      nextParity = parities[0] === 'ODD' ? 'EVEN' : 'ODD';
    }
  } else if (sizes.length === 1) {
    nextSize = sizes[0] === 'BIG' ? 'SMALL' : 'BIG';
    nextParity = parities[0] === 'ODD' ? 'EVEN' : 'ODD';
    reason = 'Mencari pola awal. Strategi Zig-zag.';
    patternName = 'PINGPONG';
    confidence = 55;
  } else {
    const last1 = sizes[0];
    const last2 = sizes[1];

    if (last1 === last2) {
      nextSize = last1;
      reason = `Deteksi awal tren ${last1}. Following momentum.`;
      patternName = 'NAGA AWAL';
      confidence = 62;
    } else {
      nextSize = last1 === 'BIG' ? 'SMALL' : 'BIG';
      reason = 'Pola Zig-zag terdeteksi.';
      patternName = 'PINGPONG';
      confidence = 65;
    }

    nextParity = parities[0] === 'ODD' ? 'EVEN' : 'ODD';
  }

  if (leopardAnalysis.warning && leopardAnalysis.prediction) {
    confidence = Math.max(confidence, leopardAnalysis.confidence);
  }

  return {
    size: nextSize,
    parity: nextParity,
    reason,
    pattern: patternName,
    lossStreak: currentLossStreak,
    betAdvice,
    leopardWarning: leopardAnalysis.warning,
    leopardPrediction: leopardAnalysis.prediction,
    confidence: Math.min(99, confidence)
  };
};

export const calculateStatistics = (history: DiceRoll[]) => {
  if (history.length === 0) {
    return {
      totalGames: 0,
      correctPredictions: 0,
      winRate: 0,
      bigCount: 0,
      smallCount: 0,
      oddCount: 0,
      evenCount: 0,
      leopardCount: 0,
      currentStreak: 0,
      bestStreak: 0,
      worstStreak: 0
    };
  }

  const withPredictions = history.filter(h => h.prediction !== null);
  const correctPredictions = withPredictions.filter(h => h.isCorrectSize).length;
  const winRate = withPredictions.length > 0 ? (correctPredictions / withPredictions.length) * 100 : 0;

  let currentStreak = 0;
  let bestStreak = 0;
  let worstStreak = 0;
  let tempStreak = 0;

  for (let i = 0; i < withPredictions.length; i++) {
    if (withPredictions[i].isCorrectSize) {
      tempStreak++;
      if (i === 0) currentStreak = tempStreak;
      bestStreak = Math.max(bestStreak, tempStreak);
    } else {
      tempStreak--;
      if (i === 0) currentStreak = tempStreak;
      worstStreak = Math.min(worstStreak, tempStreak);
    }
  }

  return {
    totalGames: history.length,
    correctPredictions,
    winRate,
    bigCount: history.filter(h => h.isBig).length,
    smallCount: history.filter(h => !h.isBig).length,
    oddCount: history.filter(h => h.isOdd).length,
    evenCount: history.filter(h => !h.isOdd).length,
    leopardCount: history.filter(h => h.isLeopard).length,
    currentStreak,
    bestStreak,
    worstStreak
  };
};
