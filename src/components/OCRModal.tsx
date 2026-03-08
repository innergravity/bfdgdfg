import React from 'react';
import { X, Copy, Download } from 'lucide-react';
import { motion } from 'motion/react';
import { Logo } from './Logo';

interface OCRModalProps {
  text: string;
  onClose: () => void;
}

export const OCRModal: React.FC<OCRModalProps> = ({ text, onClose }) => {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(text);
    alert('Text copied to clipboard!');
  };

  const downloadTxt = () => {
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ExtractedText_${new Date().getTime()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="w-full max-w-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-[2rem] overflow-hidden shadow-2xl flex flex-col max-h-[80vh]"
      >
        <div className="p-6 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Logo size={48} iconSize={24} />
            <div>
              <h2 className="text-black dark:text-white font-black tracking-tight font-display">Extracted Text</h2>
              <p className="text-[10px] text-blue-500 uppercase tracking-widest font-bold">OCR Analysis Complete</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-gray-600 hover:text-gray-900 dark:hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 bg-gray-50 dark:bg-gray-950/50 no-scrollbar">
          <pre className="text-gray-800 dark:text-gray-300 font-mono text-sm whitespace-pre-wrap leading-relaxed">
            {text || "No text detected in the document."}
          </pre>
        </div>

        <div className="p-6 border-t border-gray-200 dark:border-gray-800 flex items-center justify-end gap-4">
          <button
            onClick={copyToClipboard}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-100 dark:bg-gray-800 text-black dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700 transition-all font-bold text-sm"
          >
            <Copy size={18} />
            Copy
          </button>
          <button
            onClick={downloadTxt}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-black dark:bg-white text-white dark:text-black hover:scale-105 active:scale-95 transition-all font-bold text-sm"
          >
            <Download size={18} />
            Save .txt
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};
