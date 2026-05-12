import React from 'react';
import { 
  FileText, 
  Settings, 
  Scissors, 
  Combine, 
  Lock, 
  Image as ImageIcon, 
  Search, 
  Languages, 
  Info,
  Menu,
  X,
  Zap,
  Box
} from 'lucide-react';
import { cn } from '../lib/utils';
import { ToolType } from '../types';

interface SidebarProps {
  activeTool: ToolType;
  setActiveTool: (tool: ToolType) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const TOOLS: { id: ToolType; label: string; icon: any; description: string }[] = [
  { id: 'compress', label: 'Compress', icon: Zap, description: 'Reduce file size intelligently' },
  { id: 'ocr', label: 'AI OCR', icon: Search, description: 'Extract and search text' },
  { id: 'organize', label: 'Merge & Split', icon: Scissors, description: 'Arrange your documents' },
  { id: 'convert', label: 'Convert', icon: FileText, description: 'PDF to Image & more' },
  { id: 'security', label: 'Security', icon: Lock, description: 'Protect with passwords' },
  { id: 'extract', label: 'Assets', icon: ImageIcon, description: 'Extract images from PDF' },
];

export default function Sidebar({ activeTool, setActiveTool, isOpen, setIsOpen }: SidebarProps) {
  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 h-full",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex flex-col h-full">
          <div className="p-6">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center shadow-lg shadow-brand-primary/30">
                <Box className="text-white w-6 h-6" />
              </div>
              <div>
                <h1 className="font-bold text-xl tracking-tight">OmniPDF</h1>
                <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">AI Studio v1</p>
              </div>
            </div>

            <nav className="space-y-1">
              {TOOLS.map((tool) => {
                const Icon = tool.icon;
                const isActive = activeTool === tool.id;
                
                return (
                  <button
                    key={tool.id}
                    onClick={() => {
                      setActiveTool(tool.id);
                      if (window.innerWidth < 768) setIsOpen(false);
                    }}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-200 group text-left",
                      isActive 
                        ? "bg-brand-primary text-white shadow-xl shadow-brand-primary/20" 
                        : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                    )}
                  >
                    <Icon className={cn("w-5 h-5", isActive ? "text-white" : "group-hover:scale-110 transition-transform")} />
                    <div className="flex flex-col">
                      <span className="font-semibold text-sm leading-none">{tool.label}</span>
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="mt-auto p-6 space-y-4">
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/50">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Usage Profile</h4>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="font-medium">Free Plan</span>
                  <span className="text-brand-primary">12/20 files</span>
                </div>
                <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full w-[60%] bg-brand-primary rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
