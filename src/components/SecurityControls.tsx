import React, { useState } from 'react';
import { Lock, Unlock, Mail, ShieldCheck, PenTool, Hash } from 'lucide-react';
import { PDFFile } from '../types';
import { cn } from '../lib/utils';

export default function SecurityControls({ files, isProcessing, onProcess }: { files: PDFFile[], isProcessing: boolean, onProcess: () => void }) {
  const [showPass, setShowPass] = useState(false);
  
  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Set Password</label>
            <div className="relative">
                <input 
                    type={showPass ? "text" : "password"} 
                    placeholder="Enter strong password..." 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-primary"
                />
                <button 
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600"
                >
                    {showPass ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                </button>
            </div>
        </div>

        <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Watermark Text</label>
            <div className="relative">
                <input 
                    type="text" 
                    placeholder="CONFIDENTIAL, DRAFT, etc." 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-primary"
                />
                <PenTool className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
            </div>
        </div>
      </div>

      <div className="pt-4 border-t border-slate-200/50">
        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-4">Permissions</label>
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <span className="text-xs font-medium">Prevent Printing</span>
                <input type="checkbox" className="accent-brand-primary" />
            </div>
            <div className="flex items-center justify-between">
                <span className="text-xs font-medium">Prevent Copying</span>
                <input type="checkbox" className="accent-brand-primary" />
            </div>
            <div className="flex items-center justify-between">
                <span className="text-xs font-medium">Prevent Editing</span>
                <input type="checkbox" defaultChecked className="accent-brand-primary" />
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
            : "bg-emerald-600 text-white shadow-emerald-600/20 hover:translate-y-[-2px]"
        )}
      >
        <ShieldCheck className="w-5 h-5" />
        Apply Protection
      </button>
    </div>
  );
}
