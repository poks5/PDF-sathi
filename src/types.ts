export type ToolType = 'compress' | 'convert' | 'ocr' | 'organize' | 'security' | 'extract';

export interface PDFFile {
  id: string;
  file: File;
  name: string;
  size: number;
  previewUrl?: string;
  pages?: number;
  aiAnalysis?: string;
}

export interface CompressionSettings {
  level: 'low' | 'medium' | 'high' | 'custom';
  targetSizeMB?: number;
  imageQuality: number; // 0 to 1
  compressImages: boolean;
}
