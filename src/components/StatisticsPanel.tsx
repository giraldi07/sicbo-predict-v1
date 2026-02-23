import React from 'react';
import { BarChart3, Target, Flame, TrendingUp } from 'lucide-react';
import { Statistics } from '../types';

interface StatisticsPanelProps {
  stats: Statistics;
}

export const StatisticsPanel: React.FC<StatisticsPanelProps> = ({ stats }) => {
  return (
    <div className="bg-[#252836] rounded-2xl p-4 border border-slate-800">
      <div className="flex items-center gap-2 mb-4">
        <BarChart3 size={18} className="text-purple-400" />
        <h3 className="text-sm font-black text-white uppercase">Statistik AI</h3>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-[#1a1c23] rounded-xl p-3 border border-slate-700/50">
          <div className="flex items-center gap-2 mb-1">
            <Target size={12} className="text-emerald-400" />
            <p className="text-[9px] text-slate-500 font-bold uppercase">Win Rate</p>
          </div>
          <p className="text-2xl font-black text-emerald-400">{stats.winRate.toFixed(1)}%</p>
          <p className="text-[10px] text-slate-400 mt-0.5">
            {stats.correctPredictions}/{stats.totalGames} Games
          </p>
        </div>

        <div className="bg-[#1a1c23] rounded-xl p-3 border border-slate-700/50">
          <div className="flex items-center gap-2 mb-1">
            <Flame size={12} className="text-orange-400" />
            <p className="text-[9px] text-slate-500 font-bold uppercase">Best Streak</p>
          </div>
          <p className="text-2xl font-black text-orange-400">{stats.bestStreak}</p>
          <p className="text-[10px] text-slate-400 mt-0.5">
            Current: {stats.currentStreak >= 0 ? '+' : ''}{stats.currentStreak}
          </p>
        </div>

        <div className="col-span-2 bg-gradient-to-r from-rose-500/10 to-blue-500/10 rounded-xl p-3 border border-slate-700/50">
          <p className="text-[9px] text-slate-500 font-bold uppercase mb-2">Distribusi Hasil</p>
          <div className="grid grid-cols-2 gap-2 text-[10px]">
            <div className="flex justify-between">
              <span className="text-rose-400 font-bold">BIG:</span>
              <span className="text-white font-black">{stats.bigCount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-400 font-bold">SMALL:</span>
              <span className="text-white font-black">{stats.smallCount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-purple-400 font-bold">ODD:</span>
              <span className="text-white font-black">{stats.oddCount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-emerald-400 font-bold">EVEN:</span>
              <span className="text-white font-black">{stats.evenCount}</span>
            </div>
          </div>
        </div>

        {stats.leopardCount > 0 && (
          <div className="col-span-2 bg-amber-500/10 rounded-xl p-3 border border-amber-500/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xl">🎲</span>
                <p className="text-[9px] text-amber-400 font-bold uppercase">Leopard Muncul</p>
              </div>
              <p className="text-2xl font-black text-amber-400">{stats.leopardCount}x</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
