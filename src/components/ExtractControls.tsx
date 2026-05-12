import React, { useState } from 'react';
import { ImageIcon, Download, Search, Loader2, Sparkles, Box } from 'lucide-react';
import { PDFFile } from '../types';
import { cn } from '../lib/utils';

export default function ExtractControls({ files, isProcessing, onProcess }: { files: PDFFile[], isProcessing: boolean, onProcess: () => void }) {
  const [format, setFormat] = useState<'png' | 'jpg'>('png');
  
  return (
    <div className="space-y-6">
      <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100">
        <div className="flex items-center gap-2 text-emerald-600 mb-2">
          <Sparkles className="w-4 h-4" />
          <span className="text-[11px] font-bold uppercase tracking-wider">Image Miner AI</span>
        </div>
        <p className="text-[11px] text-emerald-900/60 leading-relaxed">
          Deep scan documents to extract embedded high-resolution graphics and photos automatically.
        </p>
      </div>

      <div>
        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-4">Export Settings</label>
        <div className="flex gap-2 p-1 bg-slate-100 rounded-2xl">
          <button 
            onClick={() => setFormat('png')}
            className={cn(
              "flex-1 py-2 text-xs font-bold rounded-xl transition-all",
              format === 'png' ? "bg-white shadow-sm text-brand-primary" : "text-slate-500"
            )}
          >
            PNG
          </button>
          <button 
            onClick={() => setFormat('jpg')}
            className={cn(
              "flex-1 py-2 text-xs font-bold rounded-xl transition-all",
              format === 'jpg' ? "bg-white shadow-sm text-brand-primary" : "text-slate-500"
            )}
          >
            JPG
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
            <span className="text-xs font-semibold">Min Image Size</span>
            <span className="text-xs font-bold text-brand-primary">100 KB</span>
        </div>
        <input type="range" className="w-full h-1.5 bg-slate-200 rounded-full accent-brand-primary" />
      </div>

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
        <ImageIcon className="w-5 h-5" />
        Extract All Images
      </button>
    </div>
  );
}
