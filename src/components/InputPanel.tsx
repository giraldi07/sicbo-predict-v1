import React from 'react';
import { RotateCcw } from 'lucide-react';

interface InputPanelProps {
  currentRoll: number[];
  onNumberClick: (num: number) => void;
  onUndo: () => void;
  canUndo: boolean;
}

export const InputPanel: React.FC<InputPanelProps> = ({
  currentRoll,
  onNumberClick,
  onUndo,
  canUndo
}) => {
  return (
    <div className="bg-[#252836] rounded-2xl p-4 border border-slate-800">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider">Input Hasil Dadu</h3>
        <button
          onClick={onUndo}
          disabled={!canUndo}
          className="text-[10px] bg-slate-700 px-3 py-1.5 rounded-lg text-slate-200 font-bold flex items-center gap-1 disabled:opacity-50 hover:bg-slate-600 transition-colors"
        >
          <RotateCcw size={12} /> UNDO
        </button>
      </div>

      <div className="flex justify-center gap-3 mb-5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl font-black border-2 transition-all ${
              currentRoll[i]
                ? 'bg-white text-slate-900 border-white scale-110 shadow-[0_0_15px_rgba(255,255,255,0.2)]'
                : 'bg-[#1a1c23] border-slate-700 text-slate-600'
            }`}
          >
            {currentRoll[i] || '?'}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[1, 2, 3, 4, 5, 6].map((num) => (
          <button
            key={num}
            onClick={() => onNumberClick(num)}
            className="bg-slate-700 hover:bg-slate-600 active:scale-95 transition-all py-3.5 rounded-xl text-xl font-black text-white shadow-sm border border-slate-600"
          >
            {num}
          </button>
        ))}
      </div>
    </div>
  );
};
