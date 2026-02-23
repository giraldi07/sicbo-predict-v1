import React, { useState, useMemo, useEffect } from 'react';
import { BarChart3, Trash2, AlertTriangle } from 'lucide-react';
import { DiceRoll, BankrollState } from './types';
import { generatePrediction, calculateStatistics } from './utils/predictions';
import { saveHistory, loadHistory, saveBankroll, loadBankroll, clearAllData } from './utils/storage';
import { BIG_SMALL_PAYOUT, LEOPARD_PAYOUT } from './utils/constants';
import { BankrollPanel } from './components/BankrollPanel';
import { PredictionPanel } from './components/PredictionPanel';
import { LeopardAlert } from './components/LeopardAlert';
import { StatisticsPanel } from './components/StatisticsPanel';
import { InputPanel } from './components/InputPanel';
import { HistoryTable } from './components/HistoryTable';

const App = () => {
  const [history, setHistory] = useState<DiceRoll[]>([]);
  const [currentRoll, setCurrentRoll] = useState<number[]>([]);
  const [showResetModal, setShowResetModal] = useState(false);
  const [bankroll, setBankroll] = useState<BankrollState | null>(null);

  useEffect(() => {
    const savedHistory = loadHistory();
    const savedBankroll = loadBankroll();
    if (savedHistory.length > 0) setHistory(savedHistory);
    if (savedBankroll) setBankroll(savedBankroll);
  }, []);

  useEffect(() => {
    if (history.length > 0) {
      saveHistory(history);
    }
  }, [history]);

  useEffect(() => {
    if (bankroll) {
      saveBankroll(bankroll);
    }
  }, [bankroll]);

  const prediction = useMemo(() => generatePrediction(history), [history]);
  const statistics = useMemo(() => calculateStatistics(history), [history]);

  const calculateRecommendedBet = (): number => {
    if (!bankroll) return 0;
    const baseUnit = bankroll.initialBalance * 0.01;
    return Math.floor(baseUnit * prediction.betAdvice.multiplier);
  };

  const handleSetBankroll = (amount: number) => {
    setBankroll({
      initialBalance: amount,
      currentBalance: amount,
      totalWins: 0,
      totalLosses: 0,
      biggestWin: 0,
      biggestLoss: 0,
      sessionProfit: 0
    });
  };

  const handleNumberClick = (num: number) => {
    if (currentRoll.length < 3) {
      const newRoll = [...currentRoll, num];
      setCurrentRoll(newRoll);

      if (newRoll.length === 3) {
        setTimeout(() => processNewRoll(newRoll), 100);
      }
    }
  };

  const processNewRoll = (roll: number[]) => {
    const total = roll.reduce((a, b) => a + b, 0);
    const isBig = total >= 11;
    const isOdd = total % 2 !== 0;
    const isLeopard = roll[0] === roll[1] && roll[1] === roll[2];
    const leopardNumber = isLeopard ? roll[0] : undefined;

    const isCorrectSize = history.length > 0 ? prediction.size === (isBig ? 'BIG' : 'SMALL') : null;
    const isCorrectParity = history.length > 0 ? prediction.parity === (isOdd ? 'ODD' : 'EVEN') : null;
    const isCorrectLeopard = history.length > 0 && prediction.leopardPrediction
      ? prediction.leopardPrediction === leopardNumber
      : null;

    const betAmount = bankroll ? calculateRecommendedBet() : 0;
    let result = 0;

    if (bankroll && betAmount > 0) {
      if (isLeopard && isCorrectLeopard) {
        result = betAmount * LEOPARD_PAYOUT;
      } else if (isCorrectSize) {
        result = betAmount * BIG_SMALL_PAYOUT;
      } else {
        result = -betAmount;
      }

      const newBalance = bankroll.currentBalance + result;
      const newProfit = bankroll.sessionProfit + result;

      setBankroll({
        ...bankroll,
        currentBalance: newBalance,
        sessionProfit: newProfit,
        totalWins: result > 0 ? bankroll.totalWins + 1 : bankroll.totalWins,
        totalLosses: result < 0 ? bankroll.totalLosses + 1 : bankroll.totalLosses,
        biggestWin: Math.max(bankroll.biggestWin, result),
        biggestLoss: Math.min(bankroll.biggestLoss, result)
      });
    }

    const newEntry: DiceRoll = {
      id: Date.now(),
      num: history.length + 1,
      dice: roll,
      total,
      isBig,
      isOdd,
      isLeopard,
      leopardNumber,
      prediction: history.length > 0 ? prediction : null,
      isCorrectSize,
      isCorrectParity,
      isCorrectLeopard,
      betAmount,
      result
    };

    setHistory(prev => [newEntry, ...prev].slice(0, 100));
    setCurrentRoll([]);
  };

  const handleUndo = () => {
    if (currentRoll.length > 0) {
      setCurrentRoll(prev => prev.slice(0, -1));
    } else if (history.length > 0) {
      const lastEntry = history[0];
      if (lastEntry.result !== undefined && bankroll) {
        setBankroll({
          ...bankroll,
          currentBalance: bankroll.currentBalance - lastEntry.result,
          sessionProfit: bankroll.sessionProfit - lastEntry.result,
          totalWins: lastEntry.result > 0 ? bankroll.totalWins - 1 : bankroll.totalWins,
          totalLosses: lastEntry.result < 0 ? bankroll.totalLosses - 1 : bankroll.totalLosses
        });
      }
      setHistory(prev => prev.slice(1));
    }
  };

  const clearAll = () => {
    setHistory([]);
    setCurrentRoll([]);
    setBankroll(null);
    clearAllData();
    setShowResetModal(false);
  };

  return (
    <div className="min-h-screen bg-[#1a1c23] text-slate-200 font-sans selection:bg-rose-500/30 pb-10">
      {showResetModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#252836] border border-slate-700 p-6 rounded-2xl max-w-sm w-full shadow-2xl">
            <h3 className="text-xl font-black text-rose-500 mb-2 flex items-center gap-2">
              <AlertTriangle /> Reset Semua Data?
            </h3>
            <p className="text-slate-400 text-sm mb-6">
              Semua histori, prediksi, dan data modal akan dihapus permanen.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowResetModal(false)}
                className="flex-1 py-3 rounded-xl bg-slate-700 hover:bg-slate-600 font-bold"
              >
                Batal
              </button>
              <button
                onClick={clearAll}
                className="flex-1 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold"
              >
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-md mx-auto space-y-4 p-4">
        <div className="flex items-center justify-between py-2 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-purple-500 to-rose-500 rounded-lg">
              <BarChart3 size={20} className="text-white" />
            </div>
            <div>
              <h1 className="font-black text-xl text-white leading-none tracking-tight">
                SICBO PRO AI
              </h1>
              <p className="text-[10px] text-purple-400 font-bold uppercase tracking-widest mt-1">
                Advanced Pattern Analytics
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowResetModal(true)}
            className="p-2 text-slate-500 hover:text-rose-400 bg-[#252836] rounded-lg"
          >
            <Trash2 size={18} />
          </button>
        </div>

        <BankrollPanel bankroll={bankroll} onSetBankroll={handleSetBankroll} />

        {bankroll && (
          <>
            {prediction.leopardWarning && (
              <LeopardAlert
                isActive={prediction.leopardWarning}
                predictedNumber={prediction.leopardPrediction}
                confidence={prediction.confidence}
              />
            )}

            <PredictionPanel
              prediction={prediction}
              recommendedBet={calculateRecommendedBet()}
            />

            {history.length > 0 && <StatisticsPanel stats={statistics} />}

            <InputPanel
              currentRoll={currentRoll}
              onNumberClick={handleNumberClick}
              onUndo={handleUndo}
              canUndo={currentRoll.length > 0 || history.length > 0}
            />

            <HistoryTable history={history} />
          </>
        )}
      </div>
    </div>
  );
};

export default App;
