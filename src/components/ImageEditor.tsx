import React, { useEffect, useRef, useState } from 'react';
import Cropper from 'cropperjs';
import 'cropperjs/dist/cropper.css';
import { Check, X, RotateCw, Filter, Crop as CropIcon, Sparkles, Layers, Zap, Cpu, FileText, Wand2, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ImageEditorProps {
  image: string;
  onSave: (editedImage: string) => void;
  onCancel: () => void;
}

type FilterType = 'none' | 'grayscale' | 'bw' | 'scan' | 'enhanced' | 'neon';

const FILTER_CONFIGS: { id: FilterType; name: string; desc: string; icon: any; css: string }[] = [
  { id: 'none', name: 'Original', desc: 'Raw capture', icon: Filter, css: 'none' },
  { id: 'scan', name: 'Document', desc: 'Crisp text', icon: FileText, css: 'grayscale(1) contrast(2) brightness(1.1)' },
  { id: 'enhanced', name: 'Vibrant', desc: 'Color boost', icon: Sparkles, css: 'saturate(1.5) contrast(1.1)' },
  { id: 'grayscale', name: 'Grayscale', desc: 'Classic gray', icon: Layers, css: 'grayscale(1)' },
  { id: 'bw', name: 'Ink', desc: 'High contrast', icon: Zap, css: 'grayscale(1) contrast(5)' },
  { id: 'neon', name: 'Cyber', desc: 'Futuristic', icon: Cpu, css: 'hue-rotate(150deg) saturate(2) brightness(1.2)' },
];

export const ImageEditor: React.FC<ImageEditorProps> = ({ image, onSave, onCancel }) => {
  const imageRef = useRef<HTMLImageElement>(null);
  const cropperRef = useRef<Cropper | null>(null);
  const [filter, setFilter] = useState<FilterType>('none');
  const [activeFilter, setActiveFilter] = useState<FilterType>('none');
  const [isCropping, setIsCropping] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isComparing, setIsComparing] = useState(false);

  useEffect(() => {
    if (filter === 'none') {
      setActiveFilter('none');
      return;
    }
    
    // Reset activeFilter to none to show the scan effect from original
    setActiveFilter('none');
    
    // Delay filter application until scan completes
    const timer = setTimeout(() => {
      setActiveFilter(filter);
    }, 1400); // Slightly before 1.5s to feel more synchronized
    
    return () => clearTimeout(timer);
  }, [filter]);

  useEffect(() => {
    if (imageRef.current && isLoaded) {
      cropperRef.current = new Cropper(imageRef.current, {
        viewMode: 1,
        dragMode: isCropping ? 'crop' : 'move',
        autoCropArea: 0.9,
        restore: false,
        guides: true,
        center: true,
        highlight: false,
        cropBoxMovable: true,
        cropBoxResizable: true,
        toggleDragModeOnDblclick: false,
        autoCrop: isCropping,
        ready() {
          if (!isCropping) {
            cropperRef.current?.clear();
          }
        }
      });
    }

    return () => {
      cropperRef.current?.destroy();
    };
  }, [isLoaded]);

  useEffect(() => {
    if (cropperRef.current) {
      if (isCropping) {
        cropperRef.current.setDragMode('crop');
        cropperRef.current.crop();
      } else {
        cropperRef.current.setDragMode('move');
        cropperRef.current.clear();
      }
    }
  }, [isCropping]);

  const handleRotate = () => {
    cropperRef.current?.rotate(90);
  };

  const applyFilter = (canvas: HTMLCanvasElement) => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return canvas;

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];

      if (filter === 'grayscale') {
        const avg = (r + g + b) / 3;
        data[i] = avg;
        data[i + 1] = avg;
        data[i + 2] = avg;
      } else if (filter === 'bw') {
        const avg = (r + g + b) / 3;
        // Simple thresholding
        const val = avg > 128 ? 255 : 0;
        data[i] = val;
        data[i + 1] = val;
        data[i + 2] = val;
      } else if (filter === 'scan') {
        // High contrast B&W specifically for text
        const avg = (r * 0.299 + g * 0.587 + b * 0.114);
        // Aggressive thresholding for document feel
        const val = avg > 140 ? 255 : 0;
        data[i] = val;
        data[i + 1] = val;
        data[i + 2] = val;
      } else if (filter === 'enhanced') {
        const factor = 1.6;
        data[i] = Math.min(255, factor * (r - 128) + 128);
        data[i + 1] = Math.min(255, factor * (g - 128) + 128);
        data[i + 2] = Math.min(255, factor * (b - 128) + 128);
      } else if (filter === 'neon') {
        // Futuristic tint
        data[i] = r * 0.8;
        data[i + 1] = Math.min(255, g * 1.2 + 20);
        data[i + 2] = Math.min(255, b * 1.3 + 40);
      }
    }

    ctx.putImageData(imageData, 0, 0);
    return canvas;
  };

  const handleSave = () => {
    if (cropperRef.current) {
      // If we are not in cropping mode, we want to save the whole image (potentially rotated)
      // but cropper.getCroppedCanvas() with no selection might behave differently depending on version.
      // To be safe, if not cropping, we can temporarily enable crop to get the full canvas or use specific options.
      
      const canvas = cropperRef.current.getCroppedCanvas({
        maxWidth: 4096, // Increased for better quality
        maxHeight: 4096,
        fillColor: '#fff',
        imageSmoothingEnabled: true,
        imageSmoothingQuality: 'high',
      });

      if (canvas) {
        const filteredCanvas = applyFilter(canvas);
        onSave(filteredCanvas.toDataURL('image/jpeg', 0.9));
      }
    }
  };

  const handleAutoEnhance = () => {
    setFilter('enhanced');
    setIsCropping(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-white dark:bg-black flex flex-col"
    >
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
        <button onClick={onCancel} className="p-2 text-gray-600 hover:text-gray-900 dark:hover:text-white transition-all active:scale-90">
          <X size={24} />
        </button>
        <div className="flex flex-col items-center">
          <h2 className="text-xs font-black text-black dark:text-white uppercase tracking-[0.3em] font-display">Neural Processor</h2>
          <span className="text-[9px] text-gray-600 dark:text-gray-500 font-bold uppercase tracking-widest">Enhancement Module v2.0</span>
        </div>
        <button onClick={handleSave} className="p-2 text-blue-500 hover:scale-110 transition-all active:scale-90">
          <Check size={28} strokeWidth={3} />
        </button>
      </div>

      <div className="flex-1 relative overflow-hidden bg-gray-50 dark:bg-gray-950 flex items-center justify-center p-4 sm:p-8">
        <div className="relative group max-w-2xl w-full h-full flex items-center justify-center">
          <div className="relative w-full h-full flex items-center justify-center">
            <div 
              className="relative max-w-full max-h-full flex items-center justify-center"
              style={{ 
                filter: (isCropping || isComparing) ? 'none' : FILTER_CONFIGS.find(f => f.id === activeFilter)?.css,
                transition: 'filter 0.6s ease-in-out'
              }}
            >
              <img 
                ref={imageRef} 
                src={image} 
                alt="To edit" 
                className="max-w-full max-h-full shadow-2xl rounded-lg border border-white/10" 
                onLoad={() => setIsLoaded(true)}
              />
            </div>
            {isLoaded && !isCropping && (
              <>
                <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center">
                  <AnimatePresence>
                    {activeFilter !== filter && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.1 }}
                        className="bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 text-white text-[10px] uppercase tracking-[0.2em] font-bold flex items-center gap-3"
                      >
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
                        Neural Processing...
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <motion.div 
                  key={filter}
                  initial={{ top: '0%', opacity: 1 }}
                  animate={{ top: '100%', opacity: 0 }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                  className="absolute left-0 right-0 h-1.5 bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,1)] z-20 pointer-events-none" 
                />
                
                {activeFilter !== 'none' && (
                  <button
                    onMouseDown={() => setIsComparing(true)}
                    onMouseUp={() => setIsComparing(false)}
                    onMouseLeave={() => setIsComparing(false)}
                    onTouchStart={() => setIsComparing(true)}
                    onTouchEnd={() => setIsComparing(false)}
                    className="absolute bottom-4 right-4 p-3 bg-black/60 backdrop-blur-md border border-white/20 rounded-full text-white shadow-lg active:scale-90 transition-all z-20"
                    title="Hold to compare"
                  >
                    <Eye size={20} />
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 p-4 sm:p-6 flex flex-col gap-6 border-t border-gray-200 dark:border-gray-800 shadow-2xl">
        <div className="flex justify-center gap-8 sm:gap-12">
          <button
            onClick={() => setIsCropping(!isCropping)}
            className={`flex flex-col items-center gap-2 transition-all ${isCropping ? 'text-blue-500' : 'text-gray-600 dark:text-gray-500 hover:text-gray-800 dark:hover:text-gray-400'}`}
          >
            <div className={`p-3 rounded-xl transition-all duration-300 ${isCropping ? 'bg-blue-500/10 border border-blue-500/30' : 'bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700'}`}>
              <CropIcon size={20} />
            </div>
            <span className="text-[9px] uppercase tracking-widest font-black">Crop</span>
          </button>
          
          <button
            onClick={handleRotate}
            className="flex flex-col items-center gap-2 text-gray-600 dark:text-gray-500 hover:text-gray-800 dark:hover:text-gray-400 transition-all group"
          >
            <div className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 group-hover:border-gray-300 dark:group-hover:border-gray-600 transition-all">
              <RotateCw size={20} />
            </div>
            <span className="text-[9px] uppercase tracking-widest font-black">Rotate</span>
          </button>

          <button
            onClick={handleAutoEnhance}
            className={`flex flex-col items-center gap-2 transition-all ${filter === 'enhanced' ? 'text-brand-500' : 'text-slate-400 dark:text-slate-600 hover:text-slate-600 dark:hover:text-slate-400'}`}
          >
            <div className={`p-3 rounded-xl transition-all duration-300 ${filter === 'enhanced' ? 'bg-brand-500/10 border border-brand-500/30' : 'bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700'}`}>
              <Wand2 size={20} />
            </div>
            <span className="text-[9px] uppercase tracking-widest font-black">Auto</span>
          </button>
        </div>

        <div className="flex items-center gap-4 overflow-x-auto pb-4 no-scrollbar px-2">
          {FILTER_CONFIGS.map((f) => (
            <motion.button
              key={f.id}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setFilter(f.id);
                setIsCropping(false);
              }}
              className={`flex flex-col items-center gap-3 min-w-[100px] group transition-all`}
            >
              <div className={`relative w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
                filter === f.id 
                  ? 'border-brand-500 ring-4 ring-brand-500/10' 
                  : 'border-slate-200 dark:border-slate-800 group-hover:border-slate-300 dark:group-hover:border-slate-700'
              }`}>
                <img 
                  src={image} 
                  alt={f.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  style={{ filter: f.css }}
                />
                <div className={`absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity`}>
                  <f.icon className="text-white" size={20} />
                </div>
                {filter === f.id && (
                  <motion.div 
                    layoutId="activeFilter"
                    className="absolute inset-0 bg-brand-500/10 flex items-center justify-center"
                  >
                    <div className="bg-brand-500 text-white p-1 rounded-full">
                      <Check size={12} strokeWidth={4} />
                    </div>
                  </motion.div>
                )}
              </div>
              <div className="text-center">
                <p className={`text-[10px] font-black uppercase tracking-widest ${filter === f.id ? 'text-brand-500' : 'text-slate-900 dark:text-white'}`}>
                  {f.name}
                </p>
                <p className="text-[8px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-tight">
                  {f.desc}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
