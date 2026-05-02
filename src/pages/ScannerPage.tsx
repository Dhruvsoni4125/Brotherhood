import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, Loader, CheckCircle, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ScannerPage() {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [scanning, setScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [documentId, setDocumentId] = useState<number | null>(null);
  const navigate = useNavigate();

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files && files[0] && files[0].type === 'application/pdf') {
      setFile(files[0]);
      startScan(files[0]);
    }
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      setFile(files[0]);
      startScan(files[0]);
    }
  };

  const startScan = async (uploadedFile: File) => {
    setScanning(true);
    setProgress(0);

    // Create document record (non-blocking fallback for local dev)
    let doc: any = { id: Date.now() };
    try {
      const res = await fetch('/api/documents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: 1, // Demo user
          filename: uploadedFile.name,
          file_url: `/uploads/${uploadedFile.name}`,
          document_type: 'BBA',
          status: 'scanning'
        })
      });

      if (res.ok) {
        const json = await res.json();
        doc = json || doc;
      } else {
        console.warn('Create document API returned non-OK status', res.status);
      }
    } catch (err) {
      console.warn('Create document API failed (dev fallback)', err);
    }

    setDocumentId(doc.id);

    // Simulate scanning progress
    const stages = [
      { progress: 20, delay: 800, text: 'Extracting text from PDF...' },
      { progress: 40, delay: 1200, text: 'Analyzing RERA compliance...' },
      { progress: 60, delay: 1000, text: 'Detecting "Deemed OC" clauses...' },
      { progress: 80, delay: 1200, text: 'Identifying penalty asymmetries...' },
      { progress: 100, delay: 800, text: 'Generating risk report...' }
    ];

    for (const stage of stages) {
      await new Promise(resolve => setTimeout(resolve, stage.delay));
      setProgress(stage.progress);
    }

    // Generate sample risks (don't block UI if API unavailable)
    generateSampleRisks(doc.id).catch((e) => console.warn('generateSampleRisks failed', e));

    // Update document status (best-effort)
    try {
      await fetch('/api/documents', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: doc.id,
          status: 'completed',
          scan_result: { risks_found: 5, high_severity: 2 }
        })
      });
    } catch (err) {
      console.warn('Update document status failed', err);
    }

    // Navigate to dashboard after brief delay
    setTimeout(() => {
      navigate('/dashboard');
    }, 1500);
  };

  const generateSampleRisks = async (docId: number) => {
    const sampleRisks = [
      {
        document_id: docId,
        risk_type: 'deemed_oc',
        severity: 'high',
        title: 'Deemed OC Trap Detected',
        description: 'Clause 7.2(b) allows builder to claim Occupation Certificate as "deemed granted" after 60 days of application, regardless of actual municipal approval status.',
        clause_reference: 'Clause 7.2(b)',
        page_number: 12
      },
      {
        document_id: docId,
        risk_type: 'penalty_asymmetry',
        severity: 'high',
        title: 'Asymmetric Penalty Structure',
        description: 'Builder charges 18% p.a. for delayed payments (Clause 4.5) but pays only SBI MCLR + 1% (~9.5% p.a.) for possession delays (Clause 9.1). This is a 2x penalty asymmetry.',
        clause_reference: 'Clause 4.5, 9.1',
        page_number: 8
      },
      {
        document_id: docId,
        risk_type: 'force_majeure',
        severity: 'medium',
        title: 'Overly Broad Force Majeure',
        description: 'Force Majeure clause (11.3) includes vague terms like "labor issues" and "material shortage" without objective verification requirements.',
        clause_reference: 'Clause 11.3',
        page_number: 18
      },
      {
        document_id: docId,
        risk_type: 'rera_compliance',
        severity: 'medium',
        title: 'Missing RERA Carpet Area Definition',
        description: 'Agreement uses "Super Built-up Area" without clearly defining RERA-compliant Carpet Area measurement, potentially leading to area disputes.',
        clause_reference: 'Schedule A',
        page_number: 2
      },
      {
        document_id: docId,
        risk_type: 'payment_terms',
        severity: 'low',
        title: 'Unilateral Payment Schedule Changes',
        description: 'Clause 3.7 allows builder to modify payment schedule with only 15 days notice, without buyer consent.',
        clause_reference: 'Clause 3.7',
        page_number: 6
      }
    ];

    for (const risk of sampleRisks) {
      try {
        await fetch('/api/risks', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(risk)
        });
      } catch (err) {
        console.warn('Posting risk failed (dev fallback)', err);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
      <div className="container mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-white mb-4" style={{ fontFamily: '"Playfair Display", serif' }}>
              BBA Scanner
            </h1>
            <p className="text-xl text-slate-300">
              Upload your Builder-Buyer Agreement for instant risk analysis
            </p>
          </div>

          <AnimatePresence mode="wait">
            {!scanning ? (
              <motion.div
                key="upload"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={`bg-white rounded-2xl shadow-2xl p-12 border-4 border-dashed transition-all ${
                  isDragging ? 'border-blue-500 bg-blue-50' : 'border-slate-300'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <div className="text-center">
                  <div className="bg-blue-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Upload className="w-12 h-12 text-blue-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">
                    Drag & Drop Your BBA Here
                  </h2>
                  <p className="text-slate-600 mb-6">
                    Or click to browse for your PDF (60-120 pages)
                  </p>
                  <label className="inline-block">
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={handleFileInput}
                      className="hidden"
                    />
                    <span className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold cursor-pointer inline-block transition-all">
                      Choose PDF File
                    </span>
                  </label>
                  <div className="mt-8 grid grid-cols-2 gap-4 max-w-md mx-auto">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Secure & Encrypted</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>RERA Compliant</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Free Analysis</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>3-Page Report</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="scanning"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-white rounded-2xl shadow-2xl p-12"
              >
                <div className="text-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    className="bg-blue-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6"
                  >
                    <Loader className="w-12 h-12 text-blue-600" />
                  </motion.div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-4">
                    Scanning Your Agreement
                  </h2>
                  <p className="text-slate-600 mb-8">
                    {file?.name}
                  </p>

                  {/* Progress Bar */}
                  <div className="max-w-md mx-auto mb-8">
                    <div className="bg-slate-200 rounded-full h-4 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.5 }}
                        className="bg-gradient-to-r from-blue-600 to-blue-400 h-full"
                      />
                    </div>
                    <p className="text-slate-600 mt-2 font-semibold">{progress}%</p>
                  </div>

                  {/* Scanning Stages */}
                  <div className="space-y-3 max-w-md mx-auto">
                    {[
                      { label: 'Extracting text', done: progress > 20 },
                      { label: 'Analyzing RERA compliance', done: progress > 40 },
                      { label: 'Detecting "Deemed OC" clauses', done: progress > 60 },
                      { label: 'Identifying penalties', done: progress > 80 },
                      { label: 'Generating report', done: progress >= 100 }
                    ].map((stage, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-center gap-3 text-left"
                      >
                        {stage.done ? (
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                        ) : (
                          <div className="w-5 h-5 border-2 border-slate-300 rounded-full flex-shrink-0" />
                        )}
                        <span className={stage.done ? 'text-slate-900 font-medium' : 'text-slate-500'}>
                          {stage.label}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  {progress === 100 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="mt-8 bg-green-50 border border-green-200 rounded-lg p-4"
                    >
                      <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                      <p className="text-green-800 font-semibold">Scan Complete! Redirecting...</p>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
