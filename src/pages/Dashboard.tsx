import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, AlertTriangle, TrendingUp, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Document {
  id: number;
  filename: string;
  document_type: string;
  status: string;
  created_at: string;
  scan_result?: any;
}

interface Risk {
  id: number;
  document_id: number;
  risk_type: string;
  severity: string;
  title: string;
  description: string;
  clause_reference: string;
  page_number: number;
}

export default function Dashboard() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [risks, setRisks] = useState<Risk[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [docsRes, risksRes] = await Promise.all([
        fetch('/api/documents'),
        fetch('/api/risks')
      ]);
      const docsData = await docsRes.json();
      const risksData = await risksRes.json();
      setDocuments(docsData);
      setRisks(risksData);
    } catch (err) {
      console.error('Failed to fetch data:', err);
    } finally {
      setLoading(false);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'low': return 'text-blue-600 bg-blue-50 border-blue-200';
      default: return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4" />
          <p className="text-slate-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  const latestDoc = documents[0];
  const docRisks = latestDoc ? risks.filter(r => r.document_id === latestDoc.id) : [];
  const highSeverityCount = docRisks.filter(r => r.severity === 'high').length;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white">
        <div className="container mx-auto px-6 py-12">
          <h1 className="text-4xl font-bold mb-2" style={{ fontFamily: '"Playfair Display", serif' }}>
            Your Legal Dashboard
          </h1>
          <p className="text-blue-200">Risk analysis and document management</p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        {/* Stats Overview */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-3xl font-bold text-slate-900">{documents.length}</span>
            </div>
            <h3 className="text-slate-600 font-medium">Documents Scanned</h3>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="bg-red-100 w-12 h-12 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
              <span className="text-3xl font-bold text-slate-900">{highSeverityCount}</span>
            </div>
            <h3 className="text-slate-600 font-medium">High Severity Risks</h3>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="bg-amber-100 w-12 h-12 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-amber-600" />
              </div>
              <span className="text-3xl font-bold text-slate-900">{risks.length}</span>
            </div>
            <h3 className="text-slate-600 font-medium">Total Risks Found</h3>
          </motion.div>
        </div>

        {/* Latest Document Analysis */}
        {latestDoc && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-xl shadow-lg p-8 mb-12"
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">
                  {latestDoc.filename}
                </h2>
                <p className="text-slate-600">
                  Scanned on {new Date(latestDoc.created_at).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  })}
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => navigate(`/forensic/${latestDoc.id}`)}
                  className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg font-semibold transition-all flex items-center gap-2"
                >
                  View Forensic Dashboard
                  <ExternalLink className="w-4 h-4" />
                </button>
                <button
                  onClick={() => navigate(`/litigation/${latestDoc.id}`)}
                  className="bg-slate-800 hover:bg-slate-900 text-white px-6 py-3 rounded-lg font-semibold transition-all"
                >
                  Generate Legal Notice
                </button>
              </div>
            </div>

            {/* Risk Summary */}
            <div className="border-t pt-6">
              <h3 className="text-xl font-bold text-slate-900 mb-4">Identified Risks</h3>
              <div className="space-y-4">
                {docRisks.map((risk, idx) => (
                  <motion.div
                    key={risk.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + idx * 0.1 }}
                    className={`border rounded-lg p-4 ${getSeverityColor(risk.severity)}`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                        <h4 className="font-bold">{risk.title}</h4>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold uppercase px-2 py-1 rounded">
                          {risk.severity}
                        </span>
                        <span className="text-xs bg-white px-2 py-1 rounded border">
                          {risk.clause_reference}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm ml-8">{risk.description}</p>
                    <div className="mt-2 ml-8 text-xs opacity-75">
                      Page {risk.page_number}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-lg p-8 text-white text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Ready for Deeper Analysis?</h2>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Upgrade to our Forensic Dashboard to see the Contradiction Matrix™, map builder emails to contractual breaches, and calculate exact penalties using SBI MCLR + 1% logic.
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => latestDoc && navigate(`/forensic/${latestDoc.id}`)}
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all"
            >
              Unlock Forensic Dashboard - ₹15,000
            </button>
            <button
              onClick={() => navigate('/scanner')}
              className="bg-blue-800 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-900 transition-all border border-blue-500"
            >
              Scan Another Document
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
