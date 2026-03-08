import React from 'react';
import { Trash2, GripVertical, FileText, Layers } from 'lucide-react';
import { motion, Reorder } from 'motion/react';

interface Page {
  id: string;
  image: string;
  customPageNumber?: string;
}

interface DocumentListProps {
  pages: Page[];
  onReorder: (newPages: Page[]) => void;
  onDelete: (index: number) => void;
  onUpdatePageNumber: (index: number, newNumber: string) => void;
  showPageNumbers?: boolean;
}

export const DocumentList: React.FC<DocumentListProps> = ({ pages, onReorder, onDelete, onUpdatePageNumber, showPageNumbers }) => {
  if (pages.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
        <div className="relative mb-12">
          <div className="w-32 h-32 bg-brand-500/10 dark:bg-brand-500/20 rounded-[3rem] flex items-center justify-center">
            <Layers size={56} className="text-brand-500/50" />
          </div>
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-4 border-2 border-dashed border-brand-500/20 rounded-[3.5rem]" 
          />
        </div>
        <h2 className="text-2xl font-black tracking-tight text-black dark:text-white mb-3 font-display">READY TO SCAN</h2>
        <p className="text-sm text-gray-700 dark:text-gray-400 max-w-xs mx-auto leading-relaxed font-medium">
          Upload images or use the camera to start building your document. Everything stays local.
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-8 pb-48 no-scrollbar max-w-4xl mx-auto w-full">
      <div className="flex items-center justify-between px-2">
        <h3 className="text-[10px] font-black text-gray-600 dark:text-gray-400 uppercase tracking-[0.3em]">Document Pages</h3>
        <span className="text-[10px] font-bold text-brand-500 uppercase tracking-widest">{pages.length} Pages</span>
      </div>

      <Reorder.Group axis="y" values={pages} onReorder={onReorder} className="space-y-4">
        {pages.map((page, index) => (
          <Reorder.Item
            key={page.id}
            value={page}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="classic-card p-4 flex items-center gap-4 sm:gap-6 group"
          >
            <div className="cursor-grab active:cursor-grabbing text-gray-400 dark:text-gray-700 group-hover:text-blue-500 transition-colors">
              <GripVertical size={20} />
            </div>
            
            <div className="w-16 h-20 sm:w-20 sm:h-24 bg-gray-100 dark:bg-gray-900 rounded-xl overflow-hidden flex-shrink-0 border border-gray-200 dark:border-gray-800 relative shadow-sm">
              <img src={page.image} alt={`Page ${index + 1}`} className="w-full h-full object-cover" />
              <div className="absolute top-1.5 right-1.5 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm text-black dark:text-white text-[10px] font-bold px-2 py-0.5 rounded border border-gray-200 dark:border-gray-800 shadow-sm">
                {index + 1}
              </div>
              {showPageNumbers && (
                <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 flex items-center justify-center">
                  <input
                    type="text"
                    value={page.customPageNumber ?? (index + 1).toString()}
                    onChange={(e) => onUpdatePageNumber(index, e.target.value)}
                    className="w-12 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm text-black dark:text-white text-[10px] font-bold px-1 py-0.5 rounded border border-gray-200 dark:border-gray-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 outline-none text-center transition-all shadow-sm"
                    placeholder="ID"
                  />
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <FileText size={14} className="text-blue-500/60" />
                <p className="text-sm font-bold text-gray-800 dark:text-gray-200 truncate">Page_{index + 1}.jpg</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[9px] font-bold text-gray-500 dark:text-gray-600 uppercase tracking-widest">Status: Ready</span>
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
              </div>
            </div>

            <button
              onClick={() => onDelete(index)}
              className="p-2 text-gray-400 dark:text-gray-700 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-all"
            >
              <Trash2 size={18} />
            </button>
          </Reorder.Item>
        ))}
      </Reorder.Group>
    </div>
  );
};
