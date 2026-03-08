import React, { useEffect, useRef, useState } from 'react';
import { Camera, RefreshCw, X, Zap, Grid3X3, ZapOff } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CameraViewProps {
  onCapture: (imageData: string) => void;
  onClose: () => void;
}

export const CameraView: React.FC<CameraViewProps> = ({ onCapture, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [isFlashOn, setIsFlashOn] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [hasFlash, setHasFlash] = useState(false);

  useEffect(() => {
    async function startCamera() {
      // Stop existing stream
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }

      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode, width: { ideal: 1920 }, height: { ideal: 1080 } },
          audio: false,
        });
        
        setStream(mediaStream);
        
        const track = mediaStream.getVideoTracks()[0];
        const capabilities = track.getCapabilities() as any;
        setHasFlash(!!capabilities.torch);
        setIsFlashOn(false); // Reset flash state on camera change

        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      } catch (err) {
        console.error('Error accessing camera:', err);
        setError('Could not access camera. Please ensure permissions are granted.');
      }
    }

    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [facingMode]);

  const toggleCamera = () => {
    setFacingMode((prev) => (prev === 'environment' ? 'user' : 'environment'));
  };

  const toggleFlash = async () => {
    if (stream && hasFlash) {
      const track = stream.getVideoTracks()[0];
      try {
        await track.applyConstraints({
          advanced: [{ torch: !isFlashOn } as any]
        });
        setIsFlashOn(!isFlashOn);
      } catch (err) {
        console.error('Error toggling flash:', err);
      }
    }
  };

  const captureImage = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.95);
        onCapture(dataUrl);
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black flex flex-col"
    >
      <div className="relative flex-1 flex items-center justify-center overflow-hidden">
        {error ? (
          <div className="text-black dark:text-white text-center p-10 bg-white dark:bg-gray-900 rounded-[2.5rem] max-w-sm shadow-2xl border border-gray-200 dark:border-gray-800">
            <div className="w-16 h-16 bg-red-50 dark:bg-red-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <X className="text-red-500" size={32} />
            </div>
            <h3 className="text-xl font-black mb-2 font-display tracking-tight">CAMERA ERROR</h3>
            <p className="mb-8 text-gray-700 dark:text-gray-400 text-sm leading-relaxed">{error}</p>
            <button
              onClick={onClose}
              className="w-full py-4 bg-black dark:bg-white text-white dark:text-black rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all active:scale-95"
            >
              Close Camera
            </button>
          </div>
        ) : (
          <>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full h-full object-cover opacity-80"
            />
            <canvas ref={canvasRef} className="hidden" />
            
            {/* Grid Overlay */}
            {showGrid && (
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <div className="w-full h-full grid grid-cols-3 grid-rows-3">
                  {[...Array(9)].map((_, i) => (
                    <div key={i} className="border-[0.5px] border-white/10" />
                  ))}
                </div>
              </div>
            )}

            {/* Viewfinder Overlay */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center p-8">
              <div className="w-full h-full max-w-md max-h-[70vh] border-2 border-white/20 rounded-3xl relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full pb-4">
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] font-black text-white/40 uppercase tracking-[0.4em]">Document Viewfinder</span>
                    <div className="w-1 h-1 bg-blue-500 rounded-full animate-ping mt-2" />
                  </div>
                </div>
                {/* Corner Accents */}
                <div className="absolute -top-1 -left-1 w-12 h-12 border-t-4 border-l-4 border-blue-500 rounded-tl-xl" />
                <div className="absolute -top-1 -right-1 w-12 h-12 border-t-4 border-r-4 border-blue-500 rounded-tr-xl" />
                <div className="absolute -bottom-1 -left-1 w-12 h-12 border-b-4 border-l-4 border-blue-500 rounded-bl-xl" />
                <div className="absolute -bottom-1 -right-1 w-12 h-12 border-b-4 border-r-4 border-blue-500 rounded-br-xl" />
              </div>
            </div>
          </>
        )}

        <div className="absolute top-8 left-8 flex gap-4">
          <button
            onClick={() => setShowGrid(!showGrid)}
            className={`p-4 rounded-2xl transition-all ${showGrid ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/20' : 'bg-white/10 text-white/70 hover:bg-white/20 backdrop-blur-md'}`}
          >
            <Grid3X3 size={24} />
          </button>
          
          {hasFlash && (
            <button
              onClick={toggleFlash}
              className={`p-4 rounded-2xl transition-all ${isFlashOn ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20' : 'bg-white/10 text-white/70 hover:bg-white/20 backdrop-blur-md'}`}
            >
              {isFlashOn ? <Zap size={24} /> : <ZapOff size={24} />}
            </button>
          )}
        </div>

        <button
          onClick={onClose}
          className="absolute top-8 right-8 p-4 bg-white/10 text-white/70 hover:bg-white/20 rounded-2xl backdrop-blur-md transition-all active:scale-90"
        >
          <X size={24} />
        </button>
      </div>

      <div className="h-48 bg-black flex items-center justify-between px-8 sm:px-16 relative border-t border-white/5">
        <button
          onClick={toggleCamera}
          className="flex flex-col items-center gap-3 text-white/40 hover:text-white transition-all group"
        >
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:border-white/20 transition-all">
            <RefreshCw size={28} />
          </div>
          <span className="text-[10px] uppercase tracking-widest font-black">Switch</span>
        </button>

        <button
          onClick={captureImage}
          className="w-28 h-28 rounded-full border-4 border-white/10 flex items-center justify-center p-2 hover:scale-105 active:scale-90 transition-all duration-500 group"
        >
          <div className="w-full h-full bg-white rounded-full flex items-center justify-center shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gray-200 translate-y-full group-active:translate-y-0 transition-transform" />
            <div className="w-20 h-20 border-2 border-gray-300 rounded-full relative z-10" />
          </div>
        </button>

        <div className="flex flex-col items-center gap-3 text-blue-500/40">
          <div className="p-4 rounded-2xl bg-blue-500/5 border border-blue-500/10">
            <Camera size={28} />
          </div>
          <span className="text-[10px] uppercase tracking-widest font-black">Ready</span>
        </div>
      </div>
    </motion.div>
  );
};
