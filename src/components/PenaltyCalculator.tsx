import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, TrendingUp } from 'lucide-react';

export default function PenaltyCalculator() {
  const [principal, setPrincipal] = useState('5000000');
  const [delayDays, setDelayDays] = useState('180');
  const [mclrRate, setMclrRate] = useState('8.5');
  
  const calculatePenalty = () => {
    const p = parseFloat(principal) || 0;
    const days = parseFloat(delayDays) || 0;
    const rate = (parseFloat(mclrRate) + 1) / 100; // MCLR + 1%
    
    const penalty = (p * rate * days) / 365;
    return penalty;
  };

  const calculateBuilderRate = () => {
    const p = parseFloat(principal) || 0;
    const days = parseFloat(delayDays) || 0;
    const builderRate = 0.18; // 18% p.a.
    
    const builderPenalty = (p * builderRate * days) / 365;
    return builderPenalty;
  };

  const buyerPenalty = calculatePenalty();
  const builderPenalty = calculateBuilderRate();
  const asymmetry = builderPenalty / buyerPenalty;

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
        <h2 className="text-2xl font-bold mb-2 flex items-center gap-3">
          <Calculator className="w-6 h-6" />
          Dynamic Penalty Calculator
        </h2>
        <p className="text-blue-100">
          Calculate compensation using SBI MCLR + 1% logic vs. builder's 18% penalty rate
        </p>
      </div>

      <div className="p-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Principal Amount (₹)
              </label>
              <input
                type="number"
                value={principal}
                onChange={(e) => setPrincipal(e.target.value)}
                className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:outline-none text-lg font-semibold"
                placeholder="5000000"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Delay Period (Days)
              </label>
              <input
                type="number"
                value={delayDays}
                onChange={(e) => setDelayDays(e.target.value)}
                className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:outline-none text-lg font-semibold"
                placeholder="180"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Current SBI MCLR (% p.a.)
              </label>
              <input
                type="number"
                step="0.1"
                value={mclrRate}
                onChange={(e) => setMclrRate(e.target.value)}
                className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:outline-none text-lg font-semibold"
                placeholder="8.5"
              />
              <p className="text-xs text-slate-500 mt-1">
                Current rate as of {new Date().toLocaleDateString('en-IN')}
              </p>
            </div>
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-green-50 border-2 border-green-200 rounded-lg p-6"
            >
              <h3 className="text-sm font-semibold text-green-700 mb-2">
                Your Compensation (MCLR + 1%)
              </h3>
              <p className="text-4xl font-bold text-green-900 mb-1">
                ₹{buyerPenalty.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </p>
              <p className="text-sm text-green-600">
                @ {(parseFloat(mclrRate) + 1).toFixed(1)}% per annum
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="bg-red-50 border-2 border-red-200 rounded-lg p-6"
            >
              <h3 className="text-sm font-semibold text-red-700 mb-2">
                Builder Charges You (18% p.a.)
              </h3>
              <p className="text-4xl font-bold text-red-900 mb-1">
                ₹{builderPenalty.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </p>
              <p className="text-sm text-red-600">
                @ 18.0% per annum
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-amber-50 border-2 border-amber-200 rounded-lg p-6"
            >
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="w-5 h-5 text-amber-600" />
                <h3 className="text-sm font-semibold text-amber-700">
                  Penalty Asymmetry Ratio
                </h3>
              </div>
              <p className="text-4xl font-bold text-amber-900 mb-1">
                {asymmetry.toFixed(1)}x
              </p>
              <p className="text-sm text-amber-600">
                Builder charges {asymmetry.toFixed(1)} times more than they pay
              </p>
            </motion.div>
          </div>
        </div>

        {/* Explanation */}
        <div className="mt-8 bg-slate-50 rounded-lg p-6">
          <h4 className="font-bold text-slate-900 mb-3">How This Works</h4>
          <ul className="space-y-2 text-sm text-slate-700">
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">•</span>
              <span>
                <strong>MCLR + 1%:</strong> As per Clause 9.1 of your BBA, the builder is liable to pay compensation at SBI MCLR + 1% for possession delays. Currently ~{(parseFloat(mclrRate) + 1).toFixed(1)}% p.a.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-600 font-bold">•</span>
              <span>
                <strong>Builder's 18% Rate:</strong> As per Clause 4.5, the builder charges 18% p.a. for any payment delays by the buyer.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-600 font-bold">•</span>
              <span>
                <strong>Asymmetry:</strong> This {asymmetry.toFixed(1)}x difference is unconscionable and potentially violates RERA's principle of equal treatment. This can be challenged.
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
