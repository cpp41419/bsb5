import React from 'react';
import SEO from './SEO';
import { Shield, AlertTriangle, Copyright, FileText, CheckCircle } from 'lucide-react';

const LicensingView: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 animate-in fade-in duration-500">
      <SEO 
        title="Licensing & Accreditation Information" 
        description="Clarification on BSB qualification licensing status and website intellectual property rights."
      />
      
      <div className="mb-16 text-center">
        <h1 className="text-4xl font-black text-gray-900 mb-6">Licensing & Accreditation</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Clarifying the distinction between <strong>academic qualifications</strong> and <strong>occupational licenses</strong>, plus our content usage terms.
        </p>
      </div>

      <div className="space-y-8">
        {/* Occupational Licensing Alert */}
        <div className="bg-amber-50 border border-amber-200 rounded-3xl p-8 shadow-sm">
           <div className="flex items-start gap-4">
             <div className="bg-amber-100 p-3 rounded-xl shrink-0 text-amber-700">
               <AlertTriangle size={32} />
             </div>
             <div>
               <h2 className="text-2xl font-black text-amber-900 mb-4">Regulatory Notice: Not a Trade License</h2>
               <div className="prose prose-amber text-amber-800 leading-relaxed">
                 <p className="mb-4 font-bold">
                   The BSB40520 Certificate IV in Leadership & Management and BSB50820 Diploma of Project Management are ACADEMIC QUALIFICATIONS, not OCCUPATIONAL LICENSES.
                 </p>
                 <p className="mb-4">
                   Unlike the <em>CPC40120 Certificate IV in Building and Construction</em> (which is a requirement for a Builder's Licence), the BSB qualifications listed on this site do not, on their own, grant eligibility for:
                 </p>
                 <ul className="list-disc pl-5 space-y-2 mb-4 font-medium">
                   <li>QBCC Builder or Contractor Licences</li>
                   <li>NSW Fair Trading Home Building Licences</li>
                   <li>Electrical or Plumbing Contractor Licences</li>
                   <li>Real Estate Agent Licences</li>
                 </ul>
                 <p>
                   These qualifications are designed for <strong>employment outcomes</strong> (getting a job as a Manager or Project Manager) rather than <strong>regulatory outcomes</strong> (getting a government permit to trade).
                 </p>
               </div>
             </div>
           </div>
        </div>

        {/* Website Licensing */}
        <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm">
           <div className="flex items-center gap-3 mb-6">
             <Copyright className="text-blue-600" size={24} />
             <h2 className="text-2xl font-bold text-gray-900">Website Content Licensing</h2>
           </div>
           <div className="prose text-gray-600 leading-relaxed">
             <p className="mb-4">
               <strong>BSB Intelligence Content:</strong> All original text, analysis, algorithms, "Red Flag" methodology, and "Career Architecture" mappings are the intellectual property of BSB Intelligence. 
             </p>
             <p className="mb-4">
               You may not reproduce, scrape, or resell this data for commercial purposes without express written permission.
             </p>
             <p className="mb-6">
               <strong>RTO Data:</strong> Specific details regarding Registered Training Organisations (RTOs), such as their names, course codes, and pricing, are factual public records or provided by the RTOs themselves. We claim no ownership over the trademarks of the individual RTOs listed.
             </p>
           </div>
        </div>

        {/* Third Party Assets */}
        <div className="bg-slate-50 border border-gray-200 rounded-3xl p-8">
           <div className="flex items-center gap-3 mb-6">
             <FileText className="text-slate-500" size={24} />
             <h2 className="text-xl font-bold text-gray-900">Third-Party Assets & Attribution</h2>
           </div>
           <ul className="space-y-4 text-sm text-gray-600">
             <li className="flex items-center gap-2">
               <CheckCircle size={14} className="text-green-500"/>
               <span><span className="font-bold text-slate-900">Icons:</span> Used under the ISC License via Lucide React.</span>
             </li>
             <li className="flex items-center gap-2">
               <CheckCircle size={14} className="text-green-500"/>
               <span><span className="font-bold text-slate-900">Fonts:</span> "Inter" font family used under the SIL Open Font License.</span>
             </li>
             <li className="flex items-center gap-2">
               <CheckCircle size={14} className="text-green-500"/>
               <span><span className="font-bold text-slate-900">Training Package Data:</span> Sourced from training.gov.au (Commonwealth of Australia).</span>
             </li>
           </ul>
        </div>

      </div>
    </div>
  );
};

export default LicensingView;