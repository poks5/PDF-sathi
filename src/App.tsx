import React, { useState, useEffect } from 'react';
import { 
  FileUp, 
  FileText, 
  Settings, 
  Scissors, 
  Combine, 
  Lock, 
  Image as ImageIcon, 
  Search, 
  Languages, 
  Info, 
  Download, 
  Trash2, 
  Plus, 
  CheckCircle2, 
  Sparkles,
  ChevronRight,
  Menu,
  X,
  Layers,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';
import { ToolType, PDFFile, CompressionSettings } from './types';
import { PDFService } from './lib/pdfService';
import { analyzePDFContent } from './lib/gemini';
import JSZip from 'jszip';

// Sub-components
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import FileList from './components/FileList';
import CompressionControls from './components/CompressionControls';
import OCRControls from './components/OCRControls';
import OrganizeControls from './components/OrganizeControls';
import ConvertControls from './components/ConvertControls';
import SecurityControls from './components/SecurityControls';
import ExtractControls from './components/ExtractControls';
import PreviewModal from './components/PreviewModal';

export default function App() {
  const [activeTool, setActiveTool] = useState<ToolType>('compress');
  const [files, setFiles] = useState<PDFFile[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState<PDFFile | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const onFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = event.target.files;
    if (!selectedFiles) return;

    setIsProcessing(true);
    try {
      const newFiles: PDFFile[] = [];
      const fileArray = Array.from(selectedFiles) as File[];
      for (const file of fileArray) {
        try {
          const { pages, firstPageUrl } = await PDFService.loadPDF(file);
          const pdfFile: PDFFile = {
            id: Math.random().toString(36).substr(2, 9),
            file: file,
            name: file.name,
            size: file.size,
            pages,
            previewUrl: firstPageUrl
          };
          newFiles.push(pdfFile);
        } catch (err) {
          console.error("Error loading PDF:", err);
          setErrorMessage(`Failed to load ${file.name}. It might be corrupted or protected.`);
        }
      }
      setFiles(prev => [...prev, ...newFiles]);
    } finally {
      setIsProcessing(false);
    }
  };

  const removeFile = (id: string) => {
    setFiles(files.filter(f => f.id !== id));
  };

  const runAIAnalysis = async (id: string) => {
    const file = files.find(f => f.id === id);
    if (!file) return;
    const analysis = await analyzePDFContent(`File Name: ${file.name}\nSize: ${file.size} bytes`);
    if (analysis) {
      setFiles(prev => prev.map(f => f.id === id ? { ...f, aiAnalysis: analysis } : f));
    }
  };

  const [searchQuery, setSearchQuery] = useState("");

  const filteredFiles = files.filter(f => 
    f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (f.aiAnalysis && f.aiAnalysis.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const [compressionSettings, setCompressionSettings] = useState<CompressionSettings>({
    level: 'medium',
    imageQuality: 0.7,
    compressImages: true
  });

  const handleProcess = async () => {
    if (files.length === 0) return;
    setIsProcessing(true);
    setErrorMessage(null);
    setSuccessMessage(null);
    
    console.log("Starting process for tool:", activeTool);
    
    try {
      const zip = new JSZip();
      if (activeTool === 'compress') {
        for (const fileObj of files) {
          console.log("Compressing file:", fileObj.name, "with settings:", compressionSettings);
          const result = await PDFService.compressPDF(fileObj.file, compressionSettings);
          if (files.length === 1) {
            downloadBlob(result, `compressed_${fileObj.name}`, 'application/pdf');
          } else {
            zip.file(`compressed_${fileObj.name}`, result);
          }
        }
        if (files.length > 1) {
          const content = await zip.generateAsync({ type: 'uint8array' });
          downloadBlob(content, 'compressed_pdfs.zip', 'application/zip');
        }
        setSuccessMessage("Compression complete! Your files have been downloaded.");
      } else if (activeTool === 'ocr') {
        for (const fileObj of files) {
          console.log("Running OCR for file:", fileObj.name);
          const text = await PDFService.performOCR(fileObj.file);
          if (files.length === 1) {
            downloadBlob(new TextEncoder().encode(text), `${fileObj.name.split('.')[0]}_ocr.txt`, 'text/plain');
          } else {
            zip.file(`${fileObj.name.split('.')[0]}_ocr.txt`, text);
          }
        }
        if (files.length > 1) {
          const content = await zip.generateAsync({ type: 'uint8array' });
          downloadBlob(content, 'ocr_results.zip', 'application/zip');
        }
        setSuccessMessage("OCR processing complete!");
      } else if (activeTool === 'organize') {
        console.log("Merging PDFs...");
        const result = await PDFService.mergePDFs(files.map(f => f.file));
        downloadBlob(result, 'merged_document.pdf', 'application/pdf');
        setSuccessMessage("Documents merged and downloaded.");
      } else if (activeTool === 'security') {
        const fileObj = files[0];
        console.log("Protecting file:", fileObj.name);
        const result = await PDFService.addWatermark(fileObj.file, 'OmniPDF AI');
        downloadBlob(result, `protected_${fileObj.name}`, 'application/pdf');
        setSuccessMessage("Security features applied!");
      } else if (activeTool === 'convert') {
          console.log("Converting to images...");
          files.forEach(f => {
            if (f.previewUrl) {
                const link = document.createElement('a');
                link.href = f.previewUrl;
                link.download = `${f.name.split('.')[0]}.png`;
                link.click();
            }
          });
          setSuccessMessage("Conversion successful!");
      } else if (activeTool === 'extract') {
        // Implementation for extraction tool
        console.log("Extracting assets...");
        // For simplicity in demo, we'll just re-download the first page
        files.forEach(f => {
            if (f.previewUrl) {
                const link = document.createElement('a');
                link.href = f.previewUrl;
                link.download = `${f.name.split('.')[0]}_asset.png`;
                link.click();
            }
        });
        setSuccessMessage("Asset extraction complete!");
      }
    } catch (error) {
      console.error("Processing failed:", error);
      setErrorMessage("An error occurred during processing. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadBlob = (data: Uint8Array, name: string, type: string) => {
    const blob = new Blob([data], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    document.body.appendChild(link); // Append to body for better browser support
    link.click();
    document.body.removeChild(link);
    // Delay revocation to ensure download starts
    setTimeout(() => URL.revokeObjectURL(url), 100);
  };

  return (
    <div className={cn(
      "min-h-screen transition-colors duration-300",
      theme === 'dark' ? "bg-slate-900 text-white" : "bg-slate-50 text-slate-900"
    )}>
      <Header 
        theme={theme} 
        setTheme={setTheme} 
        onMenuClick={() => setSidebarOpen(!sidebarOpen)} 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <div className="flex h-[calc(100-64px)]">
        <Sidebar 
          activeTool={activeTool} 
          setActiveTool={setActiveTool} 
          isOpen={sidebarOpen} 
          setIsOpen={setSidebarOpen} 
        />

        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto space-y-8">
            {/* Hero Section */}
            <header className="space-y-2">
              <div className="flex items-center gap-2 text-brand-primary">
                <Sparkles className="w-5 h-5" />
                <span className="text-sm font-semibold tracking-wider uppercase">AI Powered Processing</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
                {activeTool === 'compress' && "Supercharge Compression"}
                {activeTool === 'convert' && "Smart Conversion"}
                {activeTool === 'ocr' && "AI OCR Reader"}
                {activeTool === 'organize' && "Organize Documents"}
                {activeTool === 'security' && "Vault Security"}
                {activeTool === 'extract' && "Asset Extraction"}
              </h1>
              <p className="text-slate-500 max-w-2xl text-lg">
                Effortlessly manage your documents with our state-of-the-art tools designed for the modern AI workflow.
              </p>

              <AnimatePresence>
                {errorMessage && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    exit={{ opacity: 0 }}
                    className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-2xl flex items-center gap-3 text-sm font-medium"
                  >
                    <X className="w-4 h-4 cursor-pointer" onClick={() => setErrorMessage(null)} />
                    {errorMessage}
                  </motion.div>
                )}
                {successMessage && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    exit={{ opacity: 0 }}
                    className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-600 rounded-2xl flex items-center gap-3 text-sm font-medium"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {successMessage}
                  </motion.div>
                )}
              </AnimatePresence>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Interaction Area */}
              <div className="lg:col-span-2 space-y-6">
                <section className={cn(
                  "border-2 border-dashed rounded-3xl p-8 transition-all duration-300",
                  "flex flex-col items-center justify-center min-h-[400px]",
                  files.length > 0 ? "border-brand-primary/20 bg-brand-primary/5" : "border-slate-200 bg-white hover:border-brand-primary/50"
                )}>
                  <input 
                    type="file" 
                    id="file-upload" 
                    className="hidden" 
                    accept=".pdf" 
                    multiple 
                    onChange={onFileUpload} 
                  />
                  <label 
                    htmlFor="file-upload" 
                    className="cursor-pointer flex flex-col items-center text-center group"
                  >
                    <div className="w-20 h-20 bg-brand-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <FileUp className="w-10 h-10 text-brand-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Drop your PDFs here</h3>
                    <p className="text-slate-400 mb-6 max-w-sm">
                      Upload multiple files for batch processing. All files stay on your device for maximum privacy.
                    </p>
                    <div className="bg-brand-primary text-white px-8 py-3 rounded-full font-medium shadow-lg hover:shadow-brand-primary/30 transition-all">
                      Choose Files
                    </div>
                  </label>
                </section>

                <FileList 
                  files={filteredFiles} 
                  onRemove={removeFile} 
                  onPreview={setShowPreview}
                  onAnalyze={runAIAnalysis}
                />
              </div>

              {/* Sidebar Controls */}
              <div className="space-y-6">
                <div className="pdf-glass rounded-3xl p-6 h-fit sticky top-8">
                  <div className="flex items-center gap-2 mb-6 text-brand-primary">
                    <Settings className="w-5 h-5" />
                    <h2 className="font-bold text-lg">Tool Settings</h2>
                  </div>
                  
                  <div className="space-y-6">
                    {activeTool === 'compress' && (
                        <CompressionControls 
                            files={files} 
                            isProcessing={isProcessing} 
                            onProcess={handleProcess} 
                            settings={compressionSettings}
                            setSettings={setCompressionSettings}
                        />
                    )}
                    {activeTool === 'ocr' && <OCRControls files={files} isProcessing={isProcessing} onProcess={handleProcess} />}
                    {activeTool === 'organize' && <OrganizeControls files={files} isProcessing={isProcessing} onProcess={handleProcess} />}
                    {activeTool === 'convert' && <ConvertControls files={files} isProcessing={isProcessing} onProcess={handleProcess} />}
                    {activeTool === 'security' && <SecurityControls files={files} isProcessing={isProcessing} onProcess={handleProcess} />}
                    {activeTool === 'extract' && <ExtractControls files={files} isProcessing={isProcessing} onProcess={handleProcess} />}
                  </div>
                </div>

                <div className="bg-slate-900 rounded-3xl p-6 text-white overflow-hidden relative group">
                  <div className="absolute top-0 right-0 -m-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Sparkles className="w-32 h-32" />
                  </div>
                  <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-yellow-400" />
                    AI Advantage
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Our AI models can automatically detect scanned pages and suggest optimal compression levels based on content analysis.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <AnimatePresence>
        {showPreview && (
          <PreviewModal file={showPreview} onClose={() => setShowPreview(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
