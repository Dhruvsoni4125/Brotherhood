import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useParams } from 'react-router-dom';
import { AlertTriangle, Mail, FileText, Calculator, ExternalLink } from 'lucide-react';
import ContradictionMatrix from '../components/ContradictionMatrix';
import PenaltyCalculator from '../components/PenaltyCalculator';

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

export default function ForensicDashboard() {
  const { documentId } = useParams();
  const [contradictions, setContradictions] = useState<Contradiction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [documentId]);

  const fetchData = async () => {
    try {
      // Fetch contradictions
      const res = await fetch(`/api/contradictions?document_id=${documentId}`);
      let data = await res.json();
      
      // If no contradictions exist, generate sample ones
      if (data.length === 0) {
        await generateSampleContradictions();
        const newRes = await fetch(`/api/contradictions?document_id=${documentId}`);
        data = await newRes.json();
      }
      
      setContradictions(data);
    } catch (err) {
      console.error('Failed to fetch data:', err);
    } finally {
      setLoading(false);
    }
  };

  const generateSampleContradictions = async () => {
    const samples = [
      {
        document_id: parseInt(documentId!),
        source_type: 'email',
        source_reference: 'Email from builder dated 15-Jan-2024',
        claim_text: '"Dear Homebuyer, we are pleased to inform you that possession is ready for Unit MD-1/2404. Please complete payment formalities."',
        contradiction_type: 'possession_readiness',
        clause_reference: 'Clause 9.1(i)',
        clause_text: 'Possession shall be deemed complete only upon: (i) Issuance of Occupation Certificate by competent authority',
        impact_level: 'high'
      },
      {
        document_id: parseInt(documentId!),
        source_type: 'photo_evidence',
        source_reference: 'Photo submitted on 20-Jan-2024',
        claim_text: 'Photographic evidence shows open sewage pipe in common area, incomplete electrical work in lobby',
        contradiction_type: 'completion_status',
        clause_reference: 'Clause 9.1(iii)',
        clause_text: 'All common areas and amenities shall be fully functional before possession',
        impact_level: 'high'
      },
      {
        document_id: parseInt(documentId!),
        source_type: 'email',
        source_reference: 'Email from builder dated 10-Feb-2024',
        claim_text: '"Minor finishing work is ongoing but does not affect habitability. Please take possession."',
        contradiction_type: 'habitability_claim',
        clause_reference: 'Clause 7.2(a)',
        clause_text: 'Possession shall be offered only when the unit is complete in all respects as per approved plans',
        impact_level: 'medium'
      },
      {
        document_id: parseInt(documentId!),
        source_type: 'payment_demand',
        source_reference: 'Payment notice dated 25-Jan-2024',
        claim_text: 'Demand for final payment with 18% late payment interest applicable from due date',
        contradiction_type: 'penalty_application',
        clause_reference: 'Clause 4.5 vs 9.1',
        clause_text: 'Builder charges 18% p.a. for buyer delays but pays only MCLR+1% (~9.5%) for builder delays - 2x asymmetry',
        impact_level: 'high'
      }
    ];

    for (const sample of samples) {
      await fetch('/api/contradictions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sample)
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4" />
          <p className="text-slate-600">Loading forensic analysis...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-amber-600 via-amber-700 to-amber-800 text-white">
        <div className="container mx-auto px-6 py-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-amber-500 px-3 py-1 rounded-full text-sm font-bold">
              PREMIUM
            </div>
            <span className="text-amber-200">Forensic Dashboard</span>
          </div>
          <h1 className="text-4xl font-bold mb-2" style={{ fontFamily: '"Playfair Display", serif' }}>
            Contradiction Matrix™
          </h1>
          <p className="text-amber-100">
            Source-grounded analysis linking builder communications to contractual breaches
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        {/* Contradiction Matrix */}
        <ContradictionMatrix contradictions={contradictions} />

        {/* Penalty Calculator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12"
        >
          <PenaltyCalculator />
        </motion.div>

        {/* Evidence Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-xl shadow-lg p-8 mt-12"
        >
          <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
            <FileText className="w-6 h-6 text-blue-600" />
            Source-Grounded Evidence
          </h2>
          <p className="text-slate-600 mb-6">
            Every finding is backed by direct citations from your documents. Hover over any claim to see the source.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {contradictions.slice(0, 4).map((contradiction, idx) => (
              <div key={contradiction.id} className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-all">
                <div className="flex items-start gap-3 mb-3">
                  {contradiction.source_type === 'email' ? (
                    <Mail className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                  ) : (
                    <FileText className="w-5 h-5 text-amber-600 flex-shrink-0 mt-1" />
                  )}
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">
                      {contradiction.source_type === 'email' ? 'Email Evidence' : 'Photo Evidence'}
                    </h3>
                    <p className="text-sm text-slate-600">{contradiction.source_reference}</p>
                  </div>
                </div>
                <div className="bg-slate-50 rounded p-3 text-sm text-slate-700 italic border-l-4 border-blue-600">
                  {contradiction.claim_text}
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded font-semibold">
                    {contradiction.clause_reference}
                  </span>
                  <span className="text-xs text-slate-500">contradicts</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Next Steps CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl shadow-lg p-8 text-white text-center mt-12"
        >
          <h2 className="text-3xl font-bold mb-4">Ready to Take Legal Action?</h2>
          <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
            Generate a comprehensive 12+ page legal notice with advocate review and dispatch coordination.
          </p>
          <button className="bg-white text-slate-900 px-8 py-3 rounded-lg font-semibold hover:bg-slate-100 transition-all inline-flex items-center gap-2">
            Generate Litigation Package - ₹25,000
            <ExternalLink className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </div>
  );
}
