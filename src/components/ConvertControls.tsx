import React, { useState } from 'react';
import { FileImage, FileText, Image as ImageIcon, Download, Settings, ChevronRight } from 'lucide-react';
import { PDFFile } from '../types';
import { cn } from '../lib/utils';

export default function ConvertControls({ files, isProcessing, onProcess }: { files: PDFFile[], isProcessing: boolean, onProcess: () => void }) {
  const [format, setFormat] = useState<'jpg' | 'png'>('jpg');
  const [quality, setQuality] = useState(0.8);
  
  return (
    <div className="space-y-6">
      <div>
        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-4">Target Format</label>
        <div className="grid grid-cols-2 gap-2">
          {[
            { id: 'jpg', label: 'JPEG Image', icon: FileImage },
            { id: 'png', label: 'PNG Image', icon: ImageIcon },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setFormat(f.id as any)}
              className={cn(
                "flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all",
                format === f.id ? "border-brand-primary bg-brand-primary/5 text-brand-primary" : "border-slate-100 hover:border-slate-200"
              )}
            >
              <f.icon className="w-6 h-6" />
              <span className="text-[10px] font-bold uppercase">{f.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Export DPI</label>
        <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium outline-none">
            <option>72 DPI (Standard)</option>
            <option>150 DPI (Web High)</option>
            <option>300 DPI (Print Quality)</option>
        </select>
      </div>

      <div className="pt-4 border-t border-slate-200/50">
        <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Options</span>
            <ImageIcon className="w-4 h-4 text-slate-300" />
        </div>
        <div className="space-y-3">
            <div className="flex items-center gap-2">
                <input type="checkbox" id="zipExport" defaultChecked className="accent-brand-primary" />
                <label htmlFor="zipExport" className="text-xs font-semibold">Download as .ZIP</label>
            </div>
            <div className="flex items-center gap-2">
                <input type="checkbox" id="separateImages" className="accent-brand-primary" />
                <label htmlFor="separateImages" className="text-xs font-semibold">Extract Images Only</label>
            </div>
        </div>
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
        <Download className="w-5 h-5" />
        Convert to Images
      </button>
    </div>
  );
}
