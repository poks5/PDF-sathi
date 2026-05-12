import React from 'react';
import { 
  FileText, 
  Trash2, 
  Eye, 
  Sparkles, 
  CheckCircle2, 
  Loader2,
  Clock,
  ExternalLink
} from 'lucide-react';
import { PDFFile } from '../types';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface FileListProps {
  files: PDFFile[];
  onRemove: (id: string) => void;
  onPreview: (file: PDFFile) => void;
  onAnalyze: (id: string) => void;
}

export default function FileList({ files, onRemove, onPreview, onAnalyze }: FileListProps) {
  if (files.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between px-2">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Queue ({files.length})</h3>
        <button className="text-xs text-brand-primary font-semibold hover:underline">Clear all</button>
      </div>

      <div className="grid gap-4">
        {files.map((file, index) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            key={file.id}
            className="pdf-glass rounded-[2rem] p-4 flex items-center gap-4 group hover:ring-2 hover:ring-brand-primary/20 transition-all"
          >
            <div 
              className="w-16 h-20 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0 cursor-pointer relative"
              onClick={() => onPreview(file)}
            >
              {file.previewUrl ? (
                <img src={file.previewUrl} alt={file.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <FileText className="text-slate-300 w-8 h-8" />
                </div>
              )}
              <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 transition-colors flex items-center justify-center">
                <Eye className="text-white opacity-0 group-hover:opacity-100 w-5 h-5 transition-opacity" />
              </div>
            </div>

            <div className="flex-1 min-w-0 pr-4">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-bold truncate text-sm">{file.name}</h4>
                <div className="flex-shrink-0 bg-slate-100 rounded px-1.5 py-0.5 text-[10px] font-bold text-slate-500">
                  {file.pages} PAGES
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-400">
                <span>{(file.size / (1024 * 1024)).toFixed(2)} MB</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  Ready
                </span>
              </div>
              
              <AnimatePresence>
                {file.aiAnalysis && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="mt-3 p-3 bg-brand-primary/5 rounded-2xl text-[11px] text-brand-primary leading-relaxed border border-brand-primary/10 italic"
                  >
                    <strong>AI Note:</strong> {file.aiAnalysis}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                onClick={() => onAnalyze(file.id)}
                className="p-2.5 text-brand-primary hover:bg-brand-primary/10 rounded-xl"
                title="AI Analysis"
              >
                <Sparkles className="w-5 h-5" />
              </button>
              <button 
                onClick={() => onRemove(file.id)}
                className="p-2.5 text-slate-400 hover:bg-red-50 hover:text-red-500 rounded-xl"
                title="Remove"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
