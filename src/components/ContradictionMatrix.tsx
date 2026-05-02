import { motion } from 'framer-motion';
import { Mail, FileText, AlertCircle } from 'lucide-react';
import { useState } from 'react';

interface Contradiction {
  id: number;
  source_type: string;
  source_reference: string;
  claim_text: string;
  contradiction_type: string;
  clause_reference: string;
  clause_text: string;
  impact_level: string;
}

interface Props {
  contradictions: Contradiction[];
}

export default function ContradictionMatrix({ contradictions }: Props) {
  const [selectedContradiction, setSelectedContradiction] = useState<Contradiction | null>(null);

  const getImpactColor = (level: string) => {
    switch (level) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-amber-500';
      case 'low': return 'bg-blue-500';
      default: return 'bg-slate-500';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="bg-gradient-to-r from-amber-600 to-amber-700 p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">Contradiction Matrix™</h2>
        <p className="text-amber-100">
          Visual mapping of builder claims vs. contractual obligations
        </p>
      </div>

      <div className="p-8">
        {/* Matrix Visualization */}
        <div className="space-y-6">
          {contradictions.map((contradiction, idx) => (
            <motion.div
              key={contradiction.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="relative"
            >
              {/* Connection Line */}
              <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-200 via-amber-200 to-red-200 transform -translate-x-1/2" />
              
              <div className="grid md:grid-cols-2 gap-8 relative">
                {/* Left Side: Source Claim */}
                <div className="relative">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 cursor-pointer"
                    onClick={() => setSelectedContradiction(contradiction)}
                  >
                    <div className="flex items-start gap-3 mb-4">
                      {contradiction.source_type === 'email' ? (
                        <Mail className="w-6 h-6 text-blue-600 flex-shrink-0" />
                      ) : (
                        <FileText className="w-6 h-6 text-blue-600 flex-shrink-0" />
                      )}
                      <div>
                        <h3 className="font-bold text-blue-900 mb-1">
                          {contradiction.source_type === 'email' ? 'Builder Email' : 'Evidence'}
                        </h3>
                        <p className="text-xs text-blue-700">{contradiction.source_reference}</p>
                      </div>
                    </div>
                    <div className="bg-white rounded p-4 text-sm text-slate-700 italic border-l-4 border-blue-600">
                      "{contradiction.claim_text}"
                    </div>
                    <div className="mt-3 text-xs text-blue-600 hover:underline">
                      Click to view source document →
                    </div>
                  </motion.div>
                </div>

                {/* Center: Contradiction Indicator */}
                <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: idx * 0.1 + 0.2 }}
                    className={`${getImpactColor(contradiction.impact_level)} w-12 h-12 rounded-full flex items-center justify-center shadow-lg`}
                  >
                    <AlertCircle className="w-6 h-6 text-white" />
                  </motion.div>
                </div>

                {/* Right Side: Contractual Clause */}
                <div className="relative">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-red-50 border-2 border-red-200 rounded-lg p-6 cursor-pointer"
                    onClick={() => setSelectedContradiction(contradiction)}
                  >
                    <div className="flex items-start gap-3 mb-4">
                      <FileText className="w-6 h-6 text-red-600 flex-shrink-0" />
                      <div>
                        <h3 className="font-bold text-red-900 mb-1">Contractual Obligation</h3>
                        <p className="text-xs text-red-700">{contradiction.clause_reference}</p>
                      </div>
                    </div>
                    <div className="bg-white rounded p-4 text-sm text-slate-700 border-l-4 border-red-600">
                      {contradiction.clause_text}
                    </div>
                    <div className="mt-3">
                      <span className={`inline-block text-xs font-bold uppercase px-3 py-1 rounded-full ${getImpactColor(contradiction.impact_level)} text-white`}>
                        {contradiction.impact_level} impact
                      </span>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Source Citation Modal */}
        {selectedContradiction && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6"
            onClick={() => setSelectedContradiction(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Source Citation</h3>
              <div className="bg-slate-50 rounded-lg p-6 mb-6">
                <p className="text-sm text-slate-600 mb-2 font-semibold">
                  {selectedContradiction.source_reference}
                </p>
                <div className="bg-white rounded p-4 border-l-4 border-blue-600">
                  <p className="text-slate-700 italic">"{selectedContradiction.claim_text}"</p>
                </div>
              </div>
              <div className="bg-red-50 rounded-lg p-6 mb-6">
                <p className="text-sm text-red-600 mb-2 font-semibold">
                  Contradicts: {selectedContradiction.clause_reference}
                </p>
                <div className="bg-white rounded p-4 border-l-4 border-red-600">
                  <p className="text-slate-700">{selectedContradiction.clause_text}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedContradiction(null)}
                className="w-full bg-slate-800 hover:bg-slate-900 text-white py-3 rounded-lg font-semibold transition-all"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
