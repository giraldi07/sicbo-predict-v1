import React from 'react';
import { Sparkles, Zap } from 'lucide-react';

interface LeopardAlertProps {
  isActive: boolean;
  predictedNumber?: number;
  confidence: number;
}

export const LeopardAlert: React.FC<LeopardAlertProps> = ({ isActive, predictedNumber, confidence }) => {
  if (!isActive || !predictedNumber) return null;

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 rounded-2xl p-4 border-2 border-yellow-400 shadow-[0_0_20px_rgba(234,179,8,0.4)] animate-pulse">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4xKSIvPjwvc3ZnPg==')] opacity-30"></div>

      <div className="relative">
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-1">
            <Sparkles size={18} className="text-white animate-spin" />
            <Zap size={18} className="text-white" />
          </div>
          <h3 className="text-sm font-black text-white uppercase tracking-wider">LEOPARD ALERT!</h3>
        </div>

        <div className="bg-black/30 backdrop-blur-sm rounded-xl p-3 border border-yellow-300/50">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[10px] font-bold text-yellow-100 uppercase">Smart Prediksi ANY (Triple)</p>
            <span className="text-[10px] font-black text-yellow-300 bg-black/40 px-2 py-0.5 rounded">
              {confidence.toFixed(0)}% Confidence
            </span>
          </div>

          <div className="flex items-center justify-center gap-3 my-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg border-2 border-yellow-300 transform hover:scale-110 transition-transform">
                <span className="text-2xl font-black text-slate-900">{predictedNumber}</span>
              </div>
            ))}
          </div>

          <p className="text-xs text-center text-yellow-100 font-bold">
            Prediksi: {predictedNumber}-{predictedNumber}-{predictedNumber}
          </p>
          <p className="text-[10px] text-center text-yellow-200/80 mt-1">
            Payout: 180x lipat!
          </p>
        </div>

        <div className="mt-3 bg-black/20 rounded-lg p-2">
          <p className="text-[9px] text-yellow-100 text-center leading-tight">
            AI mendeteksi pola kemunculan Leopard tinggi. Pertimbangkan untuk bet kecil pada ANY.
          </p>
        </div>
      </div>
    </div>
  );
};
