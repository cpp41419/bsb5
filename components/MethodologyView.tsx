import React from 'react';
import { ShieldCheck, Database, Calculator, Scale } from 'lucide-react';

const MethodologyView: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 animate-in fade-in duration-500">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Our Methodology</h1>
        <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
          We believe in radical transparency. Here is exactly how we calculate scores, rank providers, and detect risks. No black boxes. No paid favors.
        </p>
      </div>

      <div className="space-y-12">
        {/* Section 1: Data Sources */}
        <section className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-blue-100 text-blue-700 rounded-lg">
              <Database size={24} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">1. Data Sources</h2>
          </div>
          <div className="prose text-gray-600 leading-relaxed">
            <p className="mb-4">
              Our intelligence is gathered from three distinct layers to ensure accuracy:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Direct RTO Submissions:</strong> Providers submit their pricing, duration, and assessment guides via our portal. We manually verify these against their student handbooks.</li>
              <li><strong>Public Scraping:</strong> We monitor public RTO websites and government training databases (training.gov.au) for course scope and currency.</li>
              <li><strong>Student Sentiment:</strong> We aggregate reviews from third-party platforms (Google Reviews, ProductReview, etc.) and weight them by recency.</li>
            </ul>
          </div>
        </section>

        {/* Section 2: Ranking Logic */}
        <section className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-purple-100 text-purple-700 rounded-lg">
              <Calculator size={24} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">2. The "Best Match" Algorithm</h2>
          </div>
          <div className="prose text-gray-600 leading-relaxed">
            <p className="mb-4">
              Our "Best Overall Match" tile isn't an opinion. It's a formula.
            </p>
            <div className="bg-gray-50 p-4 rounded-lg font-mono text-sm text-slate-700 mb-4 border border-gray-200">
              Score = (0.4 × MatchScore) + (0.3 × ReviewScore) + (0.2 × CompletionRate) + (0.1 × PriceScore)
            </div>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>MatchScore:</strong> How well the provider fits your specific quiz answers (industry, learning style).</li>
              <li><strong>ReviewScore:</strong> Normalized average of student ratings (providers with &lt;10 reviews are penalized).</li>
              <li><strong>CompletionRate:</strong> Based on federal NCVER data where available.</li>
              <li><strong>PriceScore:</strong> Inverted. Lower prices score higher, but with diminishing returns for "too cheap" options that trigger risk flags.</li>
            </ul>
          </div>
        </section>

        {/* Section 3: Risk Detection */}
        <section className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-red-100 text-red-700 rounded-lg">
              <ShieldCheck size={24} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">3. The Tick & Flick Detector</h2>
          </div>
          <div className="prose text-gray-600 leading-relaxed">
            <p className="mb-4">
              We assign "Risk Flags" to providers based on patterns associated with low-quality training (diploma mills).
            </p>
            <div className="grid md:grid-cols-2 gap-4 mt-6">
               <div className="border border-red-100 bg-red-50 p-4 rounded-lg">
                 <h4 className="font-bold text-red-800 mb-2">High Risk Indicators (Weight: 3)</h4>
                 <ul className="text-sm text-red-700 space-y-1">
                   <li>• Course duration &lt; 4 weeks</li>
                   <li>• 100% Multiple Choice assessment</li>
                   <li>• No simulated workplace options</li>
                 </ul>
               </div>
               <div className="border border-yellow-100 bg-yellow-50 p-4 rounded-lg">
                 <h4 className="font-bold text-yellow-800 mb-2">Caution Indicators (Weight: 1-2)</h4>
                 <ul className="text-sm text-yellow-700 space-y-1">
                   <li>• Email-only support</li>
                   <li>• Price &lt; $500 (Unsustainable model)</li>
                   <li>• "Guaranteed Pass" marketing language</li>
                 </ul>
               </div>
            </div>
          </div>
        </section>

        {/* Section 4: Independence */}
        <section className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-green-100 text-green-700 rounded-lg">
              <Scale size={24} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">4. Editorial Independence</h2>
          </div>
          <div className="prose text-gray-600 leading-relaxed">
            <p>
              We are an independent comparison entity. We are not an RTO. 
              <strong> Providers cannot pay to change their star rating, their risk score, or their price listing.</strong>
            </p>
            <p className="mt-4">
              We may receive a standard referral fee if you enroll through our links, but this fee is consistent across partners and does not influence the algorithmic ranking. If a provider sucks, we say they suck.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default MethodologyView;