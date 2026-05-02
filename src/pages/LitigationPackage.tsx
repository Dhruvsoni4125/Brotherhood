import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useParams } from 'react-router-dom';
import { Shield, FileText, CheckCircle, Clock, User, Send } from 'lucide-react';

interface LegalNotice {
  id: number;
  notice_type: string;
  status: string;
  content: string;
  advocate_notes?: string;
  dispatch_date?: string;
  created_at: string;
}

export default function LitigationPackage() {
  const { documentId } = useParams();
  const [notices, setNotices] = useState<LegalNotice[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    fetchNotices();
  }, [documentId]);

  const fetchNotices = async () => {
    try {
      const res = await fetch(`/api/legal-notices?document_id=${documentId}`);
      const data = await res.json();
      setNotices(data);
    } catch (err) {
      console.error('Failed to fetch notices:', err);
    } finally {
      setLoading(false);
    }
  };

  const generateNotice = async () => {
    setGenerating(true);
    
    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const sampleNotice = {
      document_id: parseInt(documentId!),
      notice_type: 'breach_of_contract',
      status: 'draft',
      content: generateSampleNoticeContent()
    };

    const res = await fetch('/api/legal-notices', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(sampleNotice)
    });

    if (res.ok) {
      fetchNotices();
    }
    
    setGenerating(false);
  };

  const updateNoticeStatus = async (id: number, status: string) => {
    await fetch('/api/legal-notices', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status })
    });
    fetchNotices();
  };

  const generateSampleNoticeContent = () => {
    return `LEGAL NOTICE

To,
M/s ABC Developers Private Limited
[Builder Address]

Dear Sir/Madam,

Re: Breach of Builder-Buyer Agreement dated [Date] for Unit MD-1/2404, Aegis Trine Towers

Under instructions from and on behalf of my client [Buyer Name], I hereby serve you this legal notice for material breaches of the Builder-Buyer Agreement.

1. FACTS IN BRIEF

1.1 My client entered into a Builder-Buyer Agreement with you on [Date] for purchase of Unit MD-1/2404 at Aegis Trine Towers for a total consideration of ₹[Amount].

1.2 My client has fulfilled all payment obligations as per the agreed schedule and has paid ₹[Amount] to date.

1.3 As per Clause 9.1 of the Agreement, possession was to be delivered by [Date], with possession being conditional upon issuance of Occupation Certificate.

2. MATERIAL BREACHES

2.1 False Representation of Possession Readiness

On 15th January 2024, you issued communication claiming "possession is ready" and demanding final payment. However:

a) No Occupation Certificate has been obtained from the competent authority, in direct violation of Clause 9.1(i)

b) Photographic evidence dated 20th January 2024 demonstrates:
   - Open sewage pipes in common areas
   - Incomplete electrical installations in lobby
   - Non-functional elevators
   - Incomplete fire safety systems

c) These deficiencies constitute material breach of Clause 9.1(iii) which mandates all common areas and amenities be fully functional before possession.

2.2 Asymmetric Penalty Application

Your payment demand notice dated 25th January 2024 threatens to levy 18% per annum interest on any buyer delay (as per Clause 4.5).

However, you have delayed possession by [X] days beyond the contractual date, yet Clause 9.1 limits your liability to SBI MCLR + 1% (approximately 9.5% per annum).

This creates a 2:1 penalty asymmetry that is:
a) Unconscionable and one-sided
b) Violative of RERA principles of equal treatment
c) Potentially unfair trade practice under Consumer Protection Act, 2019

2.3 Deemed OC Clause - Attempt to Circumvent Statutory Requirements

Clause 7.2(b) of the Agreement attempts to treat the Occupation Certificate as "deemed granted" after 60 days of application, regardless of actual municipal approval.

This clause is:
a) Contrary to mandatory provisions of building regulations
b) An attempt to shift statutory compliance burden to buyer
c) Void and unenforceable as against public policy

3. QUANTIFICATION OF DAMAGES

Based on delay of [X] days at contractual rate of MCLR + 1%:

Principal Amount: ₹[Amount]
Delay Period: [X] days
Applicable Rate: 9.5% per annum
Calculated Compensation: ₹[Amount]

Additional consequential damages:
- Rental costs incurred: ₹[Amount]
- Mental agony and harassment: ₹[Amount]

Total Claim: ₹[Amount]

4. DEMANDS

You are hereby called upon to:

4.1 Immediately cease making false representations about possession readiness

4.2 Complete all pending work and obtain valid Occupation Certificate within 30 days

4.3 Pay compensation of ₹[Amount] for delayed possession within 15 days

4.4 Rectify the asymmetric penalty clauses to ensure parity

5. LEGAL CONSEQUENCES

Please note that if you fail to comply with the above demands within 15 days of receipt of this notice:

a) My client will be constrained to file complaint before RERA Authority
b) Criminal complaint under Section 420 IPC for cheating and fraud
c) Consumer complaint under Consumer Protection Act, 2019
d) Civil suit for specific performance and damages
e) Complaint to Economic Offences Wing for financial fraud

All legal costs, court fees, and advocate fees will be claimed from you.

6. WITHOUT PREJUDICE

This notice is issued without prejudice to my client's rights and contentions, all of which are expressly reserved.

Kindly treat this as most urgent and respond within 15 days.

Yours faithfully,

[Advocate Name]
[Advocate Enrollment Number]
[Date]

Place: [City]`;
  };

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'draft':
        return { label: 'Draft', color: 'bg-slate-100 text-slate-700', icon: FileText };
      case 'advocate_review':
        return { label: 'Under Review', color: 'bg-blue-100 text-blue-700', icon: User };
      case 'approved':
        return { label: 'Approved', color: 'bg-green-100 text-green-700', icon: CheckCircle };
      case 'dispatched':
        return { label: 'Dispatched', color: 'bg-purple-100 text-purple-700', icon: Send };
      default:
        return { label: status, color: 'bg-slate-100 text-slate-700', icon: Clock };
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4" />
          <p className="text-slate-600">Loading litigation package...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-black text-white">
        <div className="container mx-auto px-6 py-12">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-8 h-8 text-slate-300" />
            <span className="text-slate-300">Litigation Package</span>
          </div>
          <h1 className="text-4xl font-bold mb-2" style={{ fontFamily: '"Playfair Display", serif' }}>
            AI-Drafted Legal Notices
          </h1>
          <p className="text-slate-300">
            Comprehensive legal documentation with advocate review and dispatch tracking
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        {/* Generate Notice */}
        {notices.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-12 text-center max-w-3xl mx-auto"
          >
            <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Shield className="w-10 h-10 text-slate-700" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Generate Your Legal Notice
            </h2>
            <p className="text-slate-600 mb-8 max-w-xl mx-auto">
              Our AI will draft a comprehensive 12+ page legal notice based on all contradictions and evidence in your case. The notice will be reviewed by a qualified advocate before dispatch.
            </p>
            <button
              onClick={generateNotice}
              disabled={generating}
              className="bg-slate-800 hover:bg-slate-900 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-3"
            >
              {generating ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
                  Generating Notice...
                </>
              ) : (
                <>
                  <FileText className="w-5 h-5" />
                  Generate Legal Notice
                </>
              )}
            </button>
          </motion.div>
        )}

        {/* Notice List */}
        {notices.length > 0 && (
          <div className="space-y-6">
            {notices.map((notice, idx) => {
              const statusConfig = getStatusConfig(notice.status);
              const StatusIcon = statusConfig.icon;
              
              return (
                <motion.div
                  key={notice.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white rounded-xl shadow-lg overflow-hidden"
                >
                  {/* Notice Header */}
                  <div className="bg-slate-50 border-b p-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="bg-slate-200 w-12 h-12 rounded-lg flex items-center justify-center">
                        <FileText className="w-6 h-6 text-slate-700" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-900">Legal Notice - Breach of Contract</h3>
                        <p className="text-sm text-slate-600">
                          Generated on {new Date(notice.created_at).toLocaleDateString('en-IN')}
                        </p>
                      </div>
                    </div>
                    <div className={`px-4 py-2 rounded-full font-semibold flex items-center gap-2 ${statusConfig.color}`}>
                      <StatusIcon className="w-4 h-4" />
                      {statusConfig.label}
                    </div>
                  </div>

                  {/* Notice Content Preview */}
                  <div className="p-6">
                    <div className="bg-slate-50 rounded-lg p-6 font-mono text-sm text-slate-700 max-h-96 overflow-y-auto border border-slate-200">
                      <pre className="whitespace-pre-wrap">{notice.content}</pre>
                    </div>
                  </div>

                  {/* Status Timeline */}
                  <div className="border-t p-6">
                    <h4 className="font-bold text-slate-900 mb-4">Status Timeline</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <span className="text-slate-700">Draft generated</span>
                      </div>
                      <div className={`flex items-center gap-3 ${notice.status === 'draft' ? 'opacity-50' : ''}`}>
                        <User className="w-5 h-5 text-blue-600" />
                        <span className="text-slate-700">Advocate review</span>
                      </div>
                      <div className={`flex items-center gap-3 ${['draft', 'advocate_review'].includes(notice.status) ? 'opacity-50' : ''}`}>
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <span className="text-slate-700">Approved for dispatch</span>
                      </div>
                      <div className={`flex items-center gap-3 ${notice.status !== 'dispatched' ? 'opacity-50' : ''}`}>
                        <Send className="w-5 h-5 text-purple-600" />
                        <span className="text-slate-700">Dispatched to builder</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  {notice.status === 'draft' && (
                    <div className="border-t p-6 bg-slate-50 flex gap-3">
                      <button
                        onClick={() => updateNoticeStatus(notice.id, 'advocate_review')}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all"
                      >
                        Submit for Advocate Review
                      </button>
                      <button className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-6 py-3 rounded-lg font-semibold transition-all">
                        Download PDF
                      </button>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
