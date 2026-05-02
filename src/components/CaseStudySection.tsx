import { motion } from 'framer-motion';
import { Award, TrendingUp, CheckCircle } from 'lucide-react';

interface CaseStudy {
  id: number;
  title: string;
  project_name: string;
  unit_number: string;
  issue_description: string;
  outcome: string;
  compensation_amount: number;
  victory_date: string;
}

interface Props {
  caseStudies: CaseStudy[];
}

export default function CaseStudySection({ caseStudies }: Props) {
  // If no case studies from DB, use featured case
  const featured = caseStudies.length > 0 ? caseStudies[0] : {
    id: 1,
    title: 'Deemed OC Trap Exposed',
    project_name: 'Aegis Trine Towers',
    unit_number: 'MD-1/2404',
    issue_description: 'Builder claimed possession was ready and demanded final payment despite no Occupation Certificate. Photographic evidence showed incomplete common areas, open sewage, and non-functional amenities.',
    outcome: 'RERA ordered builder to complete all work, obtain valid OC, and pay ₹4.2L compensation for delay and harassment.',
    compensation_amount: 420000,
    victory_date: '2024-01-15'
  };

  return (
    <section id="case-studies" className="py-20 bg-gradient-to-br from-slate-100 to-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-green-100 border border-green-300 rounded-full px-6 py-2 mb-6">
            <Award className="w-5 h-5 text-green-700" />
            <span className="text-green-800 font-semibold">Real-World Victory</span>
          </div>
          <h2 className="text-5xl font-bold text-slate-900 mb-4" style={{ fontFamily: '"Playfair Display", serif' }}>
            Proven Results
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            See how our forensic analysis helped homebuyers win against builders
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden"
        >
          {/* Case Header */}
          <div className="bg-gradient-to-r from-green-600 to-green-700 p-8 text-white">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-3xl font-bold mb-2">{featured.title}</h3>
                <p className="text-green-100 text-lg">
                  {featured.project_name} • Unit {featured.unit_number}
                </p>
              </div>
              <div className="bg-white text-green-700 px-4 py-2 rounded-lg font-bold text-xl">
                ₹{(featured.compensation_amount / 100000).toFixed(1)}L
              </div>
            </div>
          </div>

          {/* Case Content */}
          <div className="p-8">
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              {/* The Problem */}
              <div>
                <h4 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                    <span className="text-red-600 font-bold">!</span>
                  </div>
                  The Problem
                </h4>
                <p className="text-slate-700 leading-relaxed">
                  {featured.issue_description}
                </p>
              </div>

              {/* The Outcome */}
              <div>
                <h4 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  The Victory
                </h4>
                <p className="text-slate-700 leading-relaxed">
                  {featured.outcome}
                </p>
              </div>
            </div>

            {/* Key Weapons */}
            <div className="border-t pt-8">
              <h4 className="text-xl font-bold text-slate-900 mb-6">Key Weapons Used</h4>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
                  <TrendingUp className="w-8 h-8 text-blue-600 mb-3" />
                  <h5 className="font-bold text-slate-900 mb-2">Contradiction Matrix™</h5>
                  <p className="text-sm text-slate-600">
                    Mapped builder's "possession ready" email against actual BBA clause requiring valid OC
                  </p>
                </div>
                <div className="bg-amber-50 rounded-lg p-6 border border-amber-200">
                  <Award className="w-8 h-8 text-amber-600 mb-3" />
                  <h5 className="font-bold text-slate-900 mb-2">Photo Evidence</h5>
                  <p className="text-sm text-slate-600">
                    Time-stamped photos of incomplete work contradicted builder's completion claims
                  </p>
                </div>
                <div className="bg-green-50 rounded-lg p-6 border border-green-200">
                  <CheckCircle className="w-8 h-8 text-green-600 mb-3" />
                  <h5 className="font-bold text-slate-900 mb-2">Penalty Calculator</h5>
                  <p className="text-sm text-slate-600">
                    Calculated exact compensation using MCLR + 1% for 180-day delay period
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer CTA */}
          <div className="bg-slate-50 border-t p-6 text-center">
            <p className="text-slate-600 mb-4">
              <strong>Victory achieved:</strong> {new Date(featured.victory_date).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
              })}
            </p>
            <p className="text-sm text-slate-500">
              This case study demonstrates real outcomes using our forensic analysis tools.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
