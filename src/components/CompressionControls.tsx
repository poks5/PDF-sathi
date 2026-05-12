import React, { useState } from 'react';
import { 
  Zap, 
  Target, 
  Layers, 
  Image as ImageIcon, 
  ChevronRight,
  Download,
  Loader2
} from 'lucide-react';
import { PDFFile, CompressionSettings } from '../types';
import { cn } from '../lib/utils';

interface CompressionControlsProps {
  files: PDFFile[];
  isProcessing: boolean;
  onProcess: () => void;
  settings: CompressionSettings;
  setSettings: (settings: CompressionSettings) => void;
}

export default function CompressionControls({ files, isProcessing, onProcess, settings, setSettings }: CompressionControlsProps) {
  const [activeTab, setActiveTab] = useState<'preset' | 'custom'>('preset');

  return (
    <div className="space-y-6">
      <div>
        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-4">Mode Selection</label>
        <div className="flex p-1 bg-slate-100 rounded-2xl">
          <button 
            onClick={() => setActiveTab('preset')}
            className={cn(
              "flex-1 py-2 text-xs font-bold rounded-xl transition-all",
              activeTab === 'preset' ? "bg-white shadow-sm text-brand-primary" : "text-slate-500"
            )}
          >
            Presets
          </button>
          <button 
            onClick={() => setActiveTab('custom')}
            className={cn(
              "flex-1 py-2 text-xs font-bold rounded-xl transition-all",
              activeTab === 'custom' ? "bg-white shadow-sm text-brand-primary" : "text-slate-500"
            )}
          >
            Custom
          </button>
        </div>
      </div>

      {activeTab === 'preset' ? (
        <div className="grid grid-cols-2 gap-3">
          {[
            { id: 'low', label: 'Max Quality', sub: 'Low Comp' },
            { id: 'medium', label: 'Balanced', sub: 'Recommended' },
            { id: 'high', label: 'Minimum Size', sub: 'Aggressive' },
            { id: 'custom', label: 'Custom', sub: 'Target Size' },
          ].map((preset) => (
            <button
              key={preset.id}
              onClick={() => setSettings({ ...settings, level: preset.id as any })}
              className={cn(
                "p-3 rounded-2xl border-2 text-left transition-all",
                settings.level === preset.id 
                  ? "border-brand-primary bg-brand-primary/5 ring-4 ring-brand-primary/10" 
                  : "border-slate-100 hover:border-slate-200"
              )}
            >
              <div className={cn("font-bold text-sm", settings.level === preset.id ? "text-brand-primary" : "text-slate-700")}>
                {preset.label}
              </div>
              <div className="text-[10px] text-slate-400 font-medium">{preset.sub}</div>
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
           <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-xs font-semibold">Image Quality</span>
              <span className="text-xs font-bold text-brand-primary">{Math.round(settings.imageQuality * 100)}%</span>
            </div>
            <input 
              type="range" 
              min="0.1" 
              max="1" 
              step="0.1"
              value={settings.imageQuality}
              onChange={(e) => setSettings({ ...settings, imageQuality: parseFloat(e.target.value) })}
              className="w-full accent-brand-primary h-1.5 bg-slate-200 rounded-full"
            />
          </div>

          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-xs font-semibold">Target File Size</span>
              <span className="text-xs font-bold text-brand-primary">{settings.targetSizeMB || 2} MB</span>
            </div>
            <div className="flex gap-2">
              {[1, 2, 5, 10].map(size => (
                <button
                  key={size}
                  onClick={() => setSettings({ ...settings, targetSizeMB: size })}
                  className={cn(
                    "flex-1 py-2 text-[10px] font-bold border rounded-lg transition-all",
                    settings.targetSizeMB === size ? "bg-brand-primary border-brand-primary text-white" : "border-slate-200"
                  )}
                >
                  {size}MB
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="pt-4 border-t border-slate-200/50">
        <button 
          onClick={onProcess}
          disabled={files.length === 0 || isProcessing}
          className={cn(
            "w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-xl transition-all",
            files.length === 0 
              ? "bg-slate-100 text-slate-300 cursor-not-allowed" 
              : "bg-brand-primary text-white shadow-brand-primary/25 hover:translate-y-[-2px] active:translate-y-0"
          )}
        >
          {isProcessing ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <Download className="w-5 h-5" />
          )}
          Compress {files.length > 1 ? `Batch (${files.length})` : "Now"}
        </button>
        <p className="text-[10px] text-center text-slate-400 mt-3 px-4">
          By clicking compress, you agree to our terms of processing. Files are deleted immediately after download.
        </p>
      </div>
    </div>
  );
}
