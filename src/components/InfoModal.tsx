import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Shield, Info } from 'lucide-react';
import { Logo } from './Logo';

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'privacy' | 'about' | 'terms';
}

export const InfoModal: React.FC<InfoModalProps> = ({ isOpen, onClose, type }) => {
  const content = {
    privacy: {
      title: 'Privacy Policy',
      icon: <Shield className="text-blue-500" />,
      body: (
        <div className="space-y-4 text-sm leading-relaxed">
          <p>Your privacy is important to us. This policy explains how we handle your data.</p>
          <h4 className="font-bold text-black dark:text-white">1. Data Collection</h4>
          <p>We do not store your scanned documents on our servers. All processing happens locally in your browser or through temporary memory during PDF generation.</p>
          <h4 className="font-bold text-black dark:text-white">2. Usage</h4>
          <p>WordScan uses browser-based OCR and PDF generation. Your images never leave your device unless you explicitly share them.</p>
          <h4 className="font-bold text-black dark:text-white">3. Third Parties</h4>
          <p>We use Tesseract.js for OCR, which runs locally. No third-party tracking is implemented in this version of the app.</p>
        </div>
      )
    },
    about: {
      title: 'About Us',
      icon: <Info className="text-blue-500" />,
      body: (
        <div className="space-y-4 text-sm leading-relaxed">
          <p className="text-lg font-medium text-black dark:text-white">Welcome to WordScan Pro.</p>
          <p>I am the owner <span className="font-bold text-blue-600">Ritesh</span> and we are trying to make every thing easy for everyone through making websites which can substitute apps.</p>
          <p>Our mission is to provide powerful, accessible tools that run directly in the browser, eliminating the need for heavy installations and complex setups.</p>
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800">
            <p className="italic text-blue-700 dark:text-blue-400">"Technology should be seamless, fast, and available to everyone, everywhere."</p>
          </div>
        </div>
      )
    },
    terms: {
      title: 'Terms of Service',
      icon: <Logo size={24} iconSize={14} />,
      body: (
        <div className="space-y-4 text-sm leading-relaxed">
          <p>By using WordScan, you agree to the following terms:</p>
          <h4 className="font-bold text-black dark:text-white">1. Acceptance</h4>
          <p>You agree to use this service for lawful purposes only. We are not responsible for the content you scan or generate.</p>
          <h4 className="font-bold text-black dark:text-white">2. Service Availability</h4>
          <p>We strive for 100% uptime but do not guarantee uninterrupted service. This is a web-based tool provided "as is".</p>
          <h4 className="font-bold text-black dark:text-white">3. Intellectual Property</h4>
          <p>The WordScan interface and brand are the property of Ritesh. You retain all rights to your documents.</p>
        </div>
      )
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg bg-white dark:bg-gray-900 rounded-[2rem] shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-800"
          >
            <div className="p-8 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-2xl">
                  {content[type].icon}
                </div>
                <h2 className="text-xl font-black text-black dark:text-white tracking-tight font-display">
                  {content[type].title}
                </h2>
              </div>
              <button onClick={onClose} className="p-2 text-gray-600 hover:text-gray-900 dark:hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>
            <div className="p-8 max-h-[60vh] overflow-y-auto no-scrollbar">
              {content[type].body}
            </div>
            <div className="p-6 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-800 text-center">
              <button 
                onClick={onClose}
                className="px-8 py-2.5 bg-black dark:bg-white text-white dark:text-black rounded-xl font-bold text-sm hover:scale-105 transition-all"
              >
                Got it
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
