import React, { useState } from 'react';
import { Scissors, Combine, Layers, Trash2, ArrowRight, Save, Plus } from 'lucide-react';
import { PDFFile } from '../types';
import { cn } from '../lib/utils';

export default function OrganizeControls({ files, isProcessing, onProcess }: { files: PDFFile[], isProcessing: boolean, onProcess: () => void }) {
  const [mode, setMode] = useState<'merge' | 'split'>('merge');
  
  return (
    <div className="space-y-6">
      <div className="flex p-1 bg-slate-100 rounded-2xl">
        <button 
          onClick={() => setMode('merge')}
          className={cn(
            "flex-1 py-2.5 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2",
            mode === 'merge' ? "bg-white shadow-sm text-brand-primary" : "text-slate-500"
          )}
        >
          <Combine className="w-4 h-4" />
          Merge
        </button>
        <button 
          onClick={() => setMode('split')}
          className={cn(
            "flex-1 py-2.5 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2",
            mode === 'split' ? "bg-white shadow-sm text-brand-primary" : "text-slate-500"
          )}
        >
          <Scissors className="w-4 h-4" />
          Split
        </button>
      </div>

      {mode === 'merge' ? (
        <div className="space-y-4">
          <p className="text-xs text-slate-500 leading-relaxed">
            Select files in the queue to merge them in order. Drag to reorder.
          </p>
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 border-dashed">
            <p className="text-[10px] text-center text-slate-400 font-medium">
              Queue order will be the merging order.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
             <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Page Ranges</label>
                <div className="flex gap-2">
                    <input type="text" placeholder="1-5" className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs outline-none" />
                    <input type="text" placeholder="6-10" className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs outline-none" />
                </div>
                <p className="text-[9px] text-slate-400 font-medium italic">Example: 1-5, 8, 11-15</p>
             </div>
        </div>
      )}

      <button 
        onClick={onProcess}
        disabled={files.length === 0 || isProcessing}
        className={cn(
          "w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-xl transition-all mt-4",
          files.length === 0 
            ? "bg-slate-100 text-slate-300 cursor-not-allowed" 
            : "bg-brand-primary text-white shadow-brand-primary/20 hover:translate-y-[-2px]"
        )}
      >
        {mode === 'merge' ? <Combine className="w-5 h-5" /> : <Scissors className="w-5 h-5" />}
        {mode === 'merge' ? `Merge ${files.length} Files` : "Split PDF"}
      </button>
    </div>
  );
}
