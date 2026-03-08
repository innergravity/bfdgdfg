import React, { useState, useRef, useEffect } from 'react';
import { Camera, Upload, FileDown, Moon, Sun, Plus, Loader2, Trash2, ScanText, Zap, Shield, Cpu, FileText, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CameraView } from './components/CameraView';
import { ImageEditor } from './components/ImageEditor';
import { DocumentList } from './components/DocumentList';
import { OCRModal } from './components/OCRModal';
import { InfoModal } from './components/InfoModal';
import { generatePDF } from './utils/pdfGenerator';
import { createWorker } from 'tesseract.js';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Logo } from './components/Logo';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface Page {
  id: string;
  image: string;
  customPageNumber?: string;
}

export default function App() {
  const [pages, setPages] = useState<Page[]>([]);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [editingImage, setEditingImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [ocrText, setOcrText] = useState<string | null>(null);
  const [isOcrProcessing, setIsOcrProcessing] = useState(false);
  const [isUploadingMultiple, setIsUploadingMultiple] = useState(false);
  const [uploadNotification, setUploadNotification] = useState<{ show: boolean; count: number }>({ show: false, count: 0 });
  const [pdfQuality, setPdfQuality] = useState<'low' | 'medium' | 'high'>('high');
  const [showPageNumbers, setShowPageNumbers] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [infoModal, setInfoModal] = useState<{ isOpen: boolean; type: 'privacy' | 'about' | 'terms' }>({
    isOpen: false,
    type: 'about'
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    document.body.className = darkMode ? 'dark-mode' : 'light-mode';
  }, [darkMode]);

  const handleCapture = (imageData: string) => {
    setIsCameraOpen(false);
    setEditingImage(imageData);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      if (files.length === 1) {
        // Single file - open editor
        const reader = new FileReader();
        reader.onload = (event) => {
          if (event.target?.result) {
            setEditingImage(event.target.result as string);
          }
        };
        reader.readAsDataURL(files[0]);
      } else {
        // Multiple files - process all with feedback
        setIsUploadingMultiple(true);
        let processedCount = 0;
        
        Array.from(files).forEach((file: File) => {
          const reader = new FileReader();
          reader.onload = (event) => {
            if (event.target?.result) {
              setPages(prev => [...prev, {
                id: crypto.randomUUID(),
                image: event.target?.result as string
              }]);
              processedCount++;
              
              // Show notification when all files are processed
              if (processedCount === files.length) {
                setUploadNotification({ show: true, count: files.length });
                setIsUploadingMultiple(false);
                
                // Auto-hide notification after 3 seconds
                setTimeout(() => {
                  setUploadNotification({ show: false, count: 0 });
                }, 3000);
              }
            }
          };
          reader.onerror = () => {
            processedCount++;
            if (processedCount === files.length) {
              setIsUploadingMultiple(false);
            }
          };
          reader.readAsDataURL(file);
        });
      }
    }
    
    // Reset file input so same file can be selected again
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSaveEdit = (editedImage: string) => {
    setPages((prev) => [...prev, {
      id: crypto.randomUUID(),
      image: editedImage
    }]);
    setEditingImage(null);
  };

  const handleUpdatePageNumber = (index: number, newNumber: string) => {
    setPages(prev => {
      const next = [...prev];
      next[index] = { ...next[index], customPageNumber: newNumber };
      return next;
    });
  };

  const handleDownloadPDF = async () => {
    if (pages.length === 0) return;
    
    setIsGenerating(true);
    try {
      const pdfBlob = await generatePDF(
        pages.map(p => p.image), 
        pdfQuality, 
        showPageNumbers,
        pages.map(p => p.customPageNumber)
      );
      const url = URL.createObjectURL(pdfBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `WordScan_${new Date().getTime()}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleOCR = async () => {
    if (pages.length === 0) return;
    
    setIsOcrProcessing(true);
    try {
      const worker = await createWorker('eng');
      let combinedText = '';
      
      for (let i = 0; i < pages.length; i++) {
        const { data: { text } } = await worker.recognize(pages[i].image);
        combinedText += `--- PAGE ${pages[i].customPageNumber || (i + 1)} ---\n${text}\n\n`;
      }
      
      await worker.terminate();
      setOcrText(combinedText);
    } catch (error) {
      console.error('OCR Error:', error);
      alert('Failed to extract text. Please try again.');
    } finally {
      setIsOcrProcessing(false);
    }
  };

  const clearAll = () => {
    if (confirm('Are you sure you want to clear all pages?')) {
      setPages([]);
    }
  };

  return (
    <div className={cn("min-h-screen flex flex-col transition-colors duration-300 font-sans", darkMode ? 'dark-mode' : 'light-mode')}>
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/90 dark:bg-black/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 px-4 sm:px-8 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <Logo />
          <div className="flex flex-col">
            <h1 className="text-xl font-black tracking-tighter text-black dark:text-white font-display leading-none">
              WORD<span className="text-brand-600">SCAN</span>
            </h1>
              <p className="text-[9px] text-gray-600 dark:text-gray-400 uppercase tracking-[0.2em] font-bold mt-0.5">Neural Core v2.4</p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="flex items-center gap-1 p-1 bg-gray-100 dark:bg-gray-900 rounded-xl border border-gray-300 dark:border-gray-700">
            <button
              onClick={() => {
                const levels: ('low' | 'medium' | 'high')[] = ['low', 'medium', 'high'];
                const nextIdx = (levels.indexOf(pdfQuality) + 1) % levels.length;
                setPdfQuality(levels[nextIdx]);
              }}
              className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-all group"
            >
              <span className="hidden md:inline text-[10px] font-bold text-gray-600 dark:text-gray-400 uppercase">Quality</span>
              <span className={cn(
                "text-[10px] font-bold uppercase",
                pdfQuality === 'high' ? 'text-brand-500' : 
                pdfQuality === 'medium' ? 'text-yellow-500' : 
                'text-red-500'
              )}>{pdfQuality}</span>
            </button>

            <div className="w-px h-4 bg-gray-300 dark:bg-gray-700" />

            <button
              onClick={() => setShowPageNumbers(!showPageNumbers)}
              className="flex items-center gap-2 px-3 py-1.5 hover:bg-white dark:hover:bg-slate-700 rounded-lg transition-all"
            >
              <span className="hidden md:inline text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase">Index</span>
              <span className={cn(
                "text-[10px] font-bold uppercase",
                showPageNumbers ? 'text-brand-500' : 'text-slate-400'
              )}>{showPageNumbers ? 'On' : 'Off'}</span>
            </button>
          </div>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2.5 bg-gray-100 dark:bg-gray-900 rounded-xl border border-gray-300 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-all"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          {pages.length > 0 && (
            <button
              onClick={clearAll}
              className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-red-500/10 rounded-xl border border-transparent hover:border-red-500/20 transition-all active:scale-90"
              title="Purge Memory"
            >
              <Trash2 size={20} />
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col max-w-3xl mx-auto w-full relative">
        {/* Upload Notification */}
        <AnimatePresence>
          {uploadNotification.show && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-green-500/90 backdrop-blur-sm px-6 py-4 rounded-xl text-white font-semibold flex items-center gap-3 shadow-lg"
            >
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
              {uploadNotification.count === 1 
                ? "1 file uploaded successfully" 
                : `${uploadNotification.count} files uploaded successfully`}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex-1 flex flex-col">
          <DocumentList
            pages={pages}
            onReorder={setPages}
            onDelete={(idx) => setPages(pages.filter((_, i) => i !== idx))}
            onUpdatePageNumber={handleUpdatePageNumber}
            showPageNumbers={showPageNumbers}
          />
        </div>

        {/* Floating Action Buttons */}
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-6 sm:gap-8 z-40">
          <motion.button
            whileHover={{ scale: isUploadingMultiple ? 1 : 1.05, y: isUploadingMultiple ? 0 : -2 }}
            whileTap={{ scale: isUploadingMultiple ? 1 : 0.95 }}
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploadingMultiple}
            className={cn(
              "w-14 h-14 sm:w-16 sm:h-16 glass-panel rounded-[2rem] flex items-center justify-center transition-all group",
              isUploadingMultiple 
                ? "opacity-50 cursor-not-allowed text-gray-400 dark:text-gray-600" 
                : "text-gray-600 dark:text-gray-400 hover:text-blue-500"
            )}
            title="Upload multiple photos"
          >
            {isUploadingMultiple ? <Loader2 className="animate-spin" size={24} /> : <Upload size={24} />}
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsCameraOpen(true)}
            className="w-20 h-20 sm:w-24 sm:h-24 bg-brand-600 rounded-[3rem] flex items-center justify-center shadow-[0_0_40px_rgba(37,99,235,0.3)] text-white transition-all relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            <Plus size={44} strokeWidth={3} className="relative z-10" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDownloadPDF}
            disabled={pages.length === 0 || isGenerating}
            className={cn(
              "w-14 h-14 sm:w-16 sm:h-16 rounded-[2rem] flex items-center justify-center transition-all border shadow-lg",
              pages.length === 0 
                ? "bg-gray-100 dark:bg-gray-900 text-gray-400 dark:text-gray-600 cursor-not-allowed border-gray-200 dark:border-gray-800" 
                : "bg-white dark:bg-gray-900 text-black dark:text-white hover:border-blue-500/30 border-gray-200 dark:border-gray-800 shadow-lg"
            )}
          >
            {isGenerating ? <Loader2 className="animate-spin" size={24} /> : <FileDown size={24} />}
          </motion.button>
        </div>

        {/* Advanced Feature Buttons (Side) */}
        {pages.length > 0 && (
          <div className="fixed top-32 right-4 sm:right-8 flex flex-col gap-4 z-20">
            <motion.button
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              whileHover={{ x: -5 }}
              onClick={handleOCR}
              disabled={isOcrProcessing}
              className="w-12 h-12 sm:w-14 sm:h-14 glass-panel rounded-2xl flex items-center justify-center text-brand-500 hover:bg-brand-500/10 transition-all group"
              title="Extract Text (OCR)"
            >
              {isOcrProcessing ? <Loader2 className="animate-spin" size={24} /> : <ScanText size={24} />}
            </motion.button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800 py-12 px-8 mt-auto">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <Logo size={32} iconSize={18} />
              <h2 className="text-xl font-black text-black dark:text-white font-display">WORDSCAN</h2>
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-400 leading-relaxed max-w-sm">
              A powerful, local-first document scanner that runs entirely in your browser. No data leaves your device, keeping your privacy intact.
            </p>
          </div>
          <div>
            <h4 className="text-[10px] font-black text-gray-500 dark:text-gray-500 uppercase tracking-[0.3em] mb-6">Resources</h4>
            <ul className="space-y-4 text-sm font-medium text-gray-700 dark:text-gray-300">
              <li><button onClick={() => setInfoModal({ isOpen: true, type: 'about' })} className="hover:text-brand-500 transition-colors">About Us</button></li>
              <li><button onClick={() => setInfoModal({ isOpen: true, type: 'privacy' })} className="hover:text-brand-500 transition-colors">Privacy Policy</button></li>
              <li><button onClick={() => setInfoModal({ isOpen: true, type: 'terms' })} className="hover:text-brand-500 transition-colors">Terms of Service</button></li>
            </ul>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-[10px] font-bold text-gray-600 dark:text-gray-600 uppercase tracking-widest">© 2026 WordScan Pro. All Rights Reserved.</p>
          <p className="text-[10px] font-bold text-gray-600 dark:text-gray-600 uppercase tracking-widest">Designed by Ritesh</p>
        </div>
      </footer>

      <InfoModal 
        isOpen={infoModal.isOpen} 
        onClose={() => setInfoModal({ ...infoModal, isOpen: false })} 
        type={infoModal.type} 
      />

      {/* Hidden File Input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        accept="image/*"
        multiple
        className="hidden"
        aria-label="Upload multiple photos"
      />

      {/* Modals */}
      <AnimatePresence>
        {isCameraOpen && (
          <CameraView
            onCapture={handleCapture}
            onClose={() => setIsCameraOpen(false)}
          />
        )}
        {editingImage && (
          <ImageEditor
            image={editingImage}
            onSave={handleSaveEdit}
            onCancel={() => setEditingImage(null)}
          />
        )}
        {ocrText && (
          <OCRModal
            text={ocrText}
            onClose={() => setOcrText(null)}
          />
        )}
      </AnimatePresence>

      {/* Loading Overlays */}
      <AnimatePresence>
        {(isGenerating || isOcrProcessing) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex flex-col items-center justify-center text-white"
          >
            <div className="relative mb-8">
              <div className="w-24 h-24 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
              <Cpu className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-500 animate-pulse" size={32} />
            </div>
            <h3 className="text-2xl font-black tracking-tighter mb-2 font-display">
              {isGenerating ? "COMPILING PDF" : "ANALYZING TEXT"}
            </h3>
            <div className="flex items-center gap-2 text-cyan-400/60 font-mono text-xs uppercase tracking-widest">
              <span className="animate-pulse">Processing Neural Layers</span>
              <span className="flex gap-1">
                <span className="w-1 h-1 bg-cyan-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <span className="w-1 h-1 bg-cyan-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <span className="w-1 h-1 bg-cyan-400 rounded-full animate-bounce" />
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
