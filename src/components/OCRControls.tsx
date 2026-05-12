import React, { useState } from 'react';
import { Search, Loader2, Languages, Type, Globe, Sparkles } from 'lucide-react';
import { PDFFile } from '../types';
import { cn } from '../lib/utils';

export default function OCRControls({ files, isProcessing, onProcess }: { files: PDFFile[], isProcessing: boolean, onProcess: () => void }) {
  const [language, setLanguage] = useState('eng');
  
  return (
    <div className="space-y-6">
      <div className="bg-brand-primary/5 rounded-2xl p-4 border border-brand-primary/10">
        <div className="flex items-center gap-2 text-brand-primary mb-2">
          <Sparkles className="w-4 h-4" />
          <span className="text-[11px] font-bold uppercase tracking-wider">AI Intelligent Scan</span>
        </div>
        <p className="text-[11px] text-slate-500 leading-relaxed">
          Our OCR engine uses Tesseract.js to detect text in images and scans. Best for searchable PDFs.
        </p>
      </div>

      <div>
        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-4">Recognition Language</label>
        <div className="grid grid-cols-2 gap-2">
          {[
            { id: 'eng', label: 'English', icon: Globe },
            { id: 'fra', label: 'French', icon: Languages },
            { id: 'deu', label: 'German', icon: Languages },
            { id: 'spa', label: 'Spanish', icon: Languages },
          ].map((lang) => (
            <button
              key={lang.id}
              onClick={() => setLanguage(lang.id)}
              className={cn(
                "flex items-center gap-2 p-3 rounded-xl border text-xs font-semibold transition-all",
                language === lang.id ? "border-brand-primary bg-brand-primary/5 text-brand-primary" : "border-slate-100 hover:border-slate-200"
              )}
            >
              <lang.icon className="w-4 h-4" />
              {lang.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4 pt-4 border-t border-slate-200/50">
        <div className="flex items-center gap-2">
            <input type="checkbox" id="searchable" defaultChecked className="accent-brand-primary" />
            <label htmlFor="searchable" className="text-xs font-semibold">Make Searchable PDF</label>
        </div>
        <div className="flex items-center gap-2">
            <input type="checkbox" id="exportTxt" className="accent-brand-primary" />
            <label htmlFor="exportTxt" className="text-xs font-semibold">Also Export as .txt</label>
        </div>
      </div>

      <button 
        onClick={onProcess}
        disabled={files.length === 0 || isProcessing}
        className={cn(
          "w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-xl transition-all",
          files.length === 0 
            ? "bg-slate-100 text-slate-300 cursor-not-allowed" 
            : "bg-slate-900 text-white shadow-slate-900/20 hover:translate-y-[-2px]"
        )}
      >
        <Search className="w-5 h-5" />
        Process OCR
      </button>
    </div>
  );
}
