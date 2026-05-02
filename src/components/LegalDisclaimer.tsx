import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, X } from 'lucide-react';

export default function LegalDisclaimer() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t-2 border-amber-500 shadow-2xl z-50"
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-start gap-4">
            <AlertCircle className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
            <div className="flex-1">
              <h3 className="text-white font-bold mb-1">Legal Disclaimer</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                This platform provides <strong>Forensic Information & Draft Assistance</strong> only. All AI-generated content, including risk reports, contradiction matrices, and legal notices, are for informational purposes and do not constitute final legal advice. Users must consult a qualified advocate before taking any legal action. In compliance with the Advocates Act, 1961, we do not provide legal representation or practice law.
              </p>
            </div>
            <button
              onClick={() => setIsVisible(false)}
              className="text-slate-400 hover:text-white transition-colors p-1"
              aria-label="Close disclaimer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
