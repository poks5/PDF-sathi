import React from 'react';
import { X, Download, Maximize2, Share2, Info } from 'lucide-react';
import { PDFFile } from '../types';
import { motion } from 'motion/react';

interface PreviewModalProps {
  file: PDFFile;
  onClose: () => void;
}

export default function PreviewModal({ file, onClose }: PreviewModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
        onClick={onClose}
      />
      
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 40 }}
        className="relative bg-white w-full max-w-5xl h-full max-h-[90vh] rounded-[2.5rem] overflow-hidden flex flex-col shadow-2xl"
      >
        {/* Header */}
        <div className="p-6 flex items-center justify-between border-b border-slate-100">
          <div className="flex items-center gap-4">
             <div className="w-12 h-12 bg-slate-50 flex items-center justify-center rounded-2xl">
               <img src={file.previewUrl} className="w-8 h-8 object-contain" />
             </div>
             <div>
               <h3 className="font-bold text-lg leading-none mb-1">{file.name}</h3>
               <p className="text-xs text-slate-400">{(file.size / (1024 * 1024)).toFixed(2)} MB • {file.pages} Pages</p>
             </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-xl transition-all">
              <Share2 className="w-5 h-5" />
            </button>
            <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-xl transition-all" onClick={onClose}>
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto bg-slate-100/50 p-8 flex justify-center">
          <div className="max-w-3xl w-full bg-white shadow-2xl rounded-sm aspect-[1/1.414] relative overflow-hidden group">
            {file.previewUrl ? (
              <img src={file.previewUrl} className="w-full h-full object-contain" />
            ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-slate-300">
                    <Info className="w-16 h-16 mb-4" />
                    <p className="font-medium text-slate-400">Preview rendering...</p>
                </div>
            )}
            <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/20 to-transparent flex items-end justify-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="bg-white/90 backdrop-blur px-4 py-2 rounded-full text-xs font-bold shadow-lg">PAGE 1 OF {file.pages}</span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-6">
                <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Status</span>
                    <span className="text-xs font-bold text-emerald-500">Verified & Ready</span>
                </div>
            </div>
            <div className="flex gap-3">
                 <button className="px-6 py-3 rounded-2xl bg-white border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 transition-all flex items-center gap-2">
                    <Maximize2 className="w-4 h-4" />
                    Full Screen
                </button>
                <button className="px-8 py-3 rounded-2xl bg-brand-primary text-white font-bold text-sm shadow-xl shadow-brand-primary/20 hover:translate-y-[-2px] transition-all flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    Export Preview
                </button>
            </div>
        </div>
      </motion.div>
    </div>
  );
}
