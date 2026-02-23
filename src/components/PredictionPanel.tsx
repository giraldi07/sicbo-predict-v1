import React from 'react';
import { Target, TrendingUp, Brain, Gauge } from 'lucide-react';
import { Prediction } from '../types';

interface PredictionPanelProps {
  prediction: Prediction;
  recommendedBet: number;
}

export const PredictionPanel: React.FC<PredictionPanelProps> = ({ prediction, recommendedBet }) => {
  return (
    <div className={`relative overflow-hidden rounded-2xl p-5 border-2 transition-all duration-300 shadow-xl ${
      prediction.lossStreak > 0
        ? 'border-rose-500/50 bg-gradient-to-br from-rose-950/40 to-[#252836]'
        : 'border-emerald-500/40 bg-gradient-to-br from-[#252836] to-[#1f222e]'
    }`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            {prediction.lossStreak > 0 ? (
              <span className="flex items-center gap-1 text-[10px] font-black bg-rose-500 text-white px-2 py-1 rounded-md shadow-lg animate-pulse">
                KOMPENSASI LVL {prediction.lossStreak}
              </span>
            ) : (
              <span className="text-[10px] font-black text-emerald-400 tracking-wider bg-emerald-500/10 px-2 py-1 rounded-md">
                PREDIKSI NORMAL
              </span>
            )}
            <div className="flex items-center gap-1 bg-slate-800/50 px-2 py-1 rounded-md">
              <Gauge size={10} className="text-blue-400" />
              <span className="text-[9px] font-black text-blue-400">
                {prediction.confidence}% Akurat
              </span>
            </div>
          </div>
          <h2 className={`text-5xl font-black tracking-tighter ${
            prediction.size === 'BIG' ? 'text-rose-500' : 'text-blue-400'
          }`}>
            {prediction.size}
          </h2>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-slate-500 font-bold uppercase">Sub-Target</p>
          <h3 className="text-2xl font-black text-white">{prediction.parity}</h3>
        </div>
      </div>

      <div className="bg-[#1a1c23] p-3 rounded-xl border border-slate-700/50 space-y-3">
        <div className="flex items-start gap-2">
          <Brain size={14} className="text-purple-400 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <p className="text-[10px] text-slate-400 font-bold uppercase">Analisis Pola AI</p>
              <span className="text-[9px] font-black text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded">
                {prediction.pattern}
              </span>
            </div>
            <p className="text-xs text-slate-200 font-medium leading-tight">{prediction.reason}</p>
          </div>
        </div>

        <div className="flex items-start gap-2 pt-2 border-t border-slate-700/50">
          <TrendingUp size={14} className="text-amber-400 mt-0.5 flex-shrink-0" />
          <div className="w-full">
            <div className="flex justify-between items-center mb-1">
              <p className="text-[10px] text-slate-400 font-bold uppercase">Saran Taruhan</p>
              <span className="text-[10px] text-amber-400 font-black">{prediction.betAdvice.text}</span>
            </div>
            <div className="flex justify-between items-center bg-amber-500/10 rounded-lg px-2 py-1.5">
              <span className="text-xs text-amber-300 font-bold">Rekomendasi:</span>
              <span className="text-sm text-amber-400 font-black">
                Rp {recommendedBet.toLocaleString('id-ID')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
