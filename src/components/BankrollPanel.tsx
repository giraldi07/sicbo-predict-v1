import React, { useState } from 'react';
import { Wallet, TrendingUp, TrendingDown, DollarSign, Settings } from 'lucide-react';
import { BankrollState } from '../types';

interface BankrollPanelProps {
  bankroll: BankrollState | null;
  onSetBankroll: (amount: number) => void;
}

export const BankrollPanel: React.FC<BankrollPanelProps> = ({ bankroll, onSetBankroll }) => {
  const [showSetup, setShowSetup] = useState(!bankroll);
  const [inputAmount, setInputAmount] = useState('');

  const handleSetup = () => {
    const amount = parseFloat(inputAmount);
    if (amount > 0) {
      onSetBankroll(amount);
      setShowSetup(false);
      setInputAmount('');
    }
  };

  if (showSetup || !bankroll) {
    return (
      <div className="bg-gradient-to-br from-emerald-950/40 to-[#252836] rounded-2xl p-5 border-2 border-emerald-500/30">
        <div className="flex items-center gap-2 mb-4">
          <Wallet size={20} className="text-emerald-400" />
          <h3 className="text-lg font-black text-white">Setup Modal Awal</h3>
        </div>
        <p className="text-xs text-slate-400 mb-4">Masukkan jumlah modal yang akan Anda gunakan untuk bermain</p>
        <div className="space-y-3">
          <div>
            <label className="text-[10px] text-slate-400 font-bold uppercase mb-1 block">Jumlah Modal (Rp)</label>
            <input
              type="number"
              value={inputAmount}
              onChange={(e) => setInputAmount(e.target.value)}
              placeholder="Contoh: 1000000"
              className="w-full bg-[#1a1c23] border border-slate-700 rounded-xl px-4 py-3 text-white font-bold text-lg focus:outline-none focus:border-emerald-500"
            />
          </div>
          <button
            onClick={handleSetup}
            disabled={!inputAmount || parseFloat(inputAmount) <= 0}
            className="w-full bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 disabled:from-slate-700 disabled:to-slate-600 text-white font-black py-3 rounded-xl transition-all disabled:opacity-50"
          >
            Mulai Bermain
          </button>
        </div>
      </div>
    );
  }

  const profitPercentage = ((bankroll.sessionProfit / bankroll.initialBalance) * 100).toFixed(2);
  const isProfit = bankroll.sessionProfit >= 0;

  return (
    <div className={`rounded-2xl p-5 border-2 transition-all ${
      isProfit
        ? 'bg-gradient-to-br from-emerald-950/40 to-[#252836] border-emerald-500/40'
        : 'bg-gradient-to-br from-rose-950/40 to-[#252836] border-rose-500/40'
    }`}>
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          <Wallet size={20} className={isProfit ? 'text-emerald-400' : 'text-rose-400'} />
          <h3 className="text-lg font-black text-white">Manajemen Modal</h3>
        </div>
        <button
          onClick={() => setShowSetup(true)}
          className="p-1.5 text-slate-400 hover:text-white bg-slate-700/50 rounded-lg"
        >
          <Settings size={14} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className="bg-[#1a1c23] rounded-xl p-3 border border-slate-700/50">
          <p className="text-[9px] text-slate-500 font-bold uppercase mb-1">Modal Awal</p>
          <p className="text-lg font-black text-white">Rp {bankroll.initialBalance.toLocaleString('id-ID')}</p>
        </div>
        <div className="bg-[#1a1c23] rounded-xl p-3 border border-slate-700/50">
          <p className="text-[9px] text-slate-500 font-bold uppercase mb-1">Saldo Saat Ini</p>
          <p className={`text-lg font-black ${isProfit ? 'text-emerald-400' : 'text-rose-400'}`}>
            Rp {bankroll.currentBalance.toLocaleString('id-ID')}
          </p>
        </div>
      </div>

      <div className="bg-[#1a1c23] rounded-xl p-3 border border-slate-700/50 mb-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            {isProfit ? (
              <TrendingUp size={16} className="text-emerald-400" />
            ) : (
              <TrendingDown size={16} className="text-rose-400" />
            )}
            <p className="text-[9px] text-slate-500 font-bold uppercase">Profit/Loss Sesi</p>
          </div>
          <div className="text-right">
            <p className={`text-xl font-black ${isProfit ? 'text-emerald-400' : 'text-rose-400'}`}>
              {isProfit ? '+' : ''}{bankroll.sessionProfit.toLocaleString('id-ID')}
            </p>
            <p className={`text-[10px] font-bold ${isProfit ? 'text-emerald-400' : 'text-rose-400'}`}>
              {isProfit ? '+' : ''}{profitPercentage}%
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 text-[10px]">
        <div className="bg-emerald-500/10 rounded-lg p-2 border border-emerald-500/20">
          <p className="text-emerald-400 font-bold mb-0.5">Total Menang</p>
          <p className="text-white font-black">{bankroll.totalWins}x</p>
        </div>
        <div className="bg-rose-500/10 rounded-lg p-2 border border-rose-500/20">
          <p className="text-rose-400 font-bold mb-0.5">Total Kalah</p>
          <p className="text-white font-black">{bankroll.totalLosses}x</p>
        </div>
      </div>
    </div>
  );
};
