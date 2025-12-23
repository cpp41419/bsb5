import React from 'react';
import { STATE_DATA } from '../constants';
import SEO from './SEO';
import { MapPin, DollarSign, Info, AlertCircle } from 'lucide-react';

const StatesView: React.FC = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Table",
    "about": "Government Funding Rules for BSB50820"
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 animate-in fade-in duration-500">
      <SEO 
        title="State Funding Rules for BSB50820 | NSW, VIC, QLD, WA" 
        description="Check your eligibility for Smart & Skilled (NSW), Skills First (VIC) and other government subsidies for the Diploma of Project Management."
        canonical="https://bsb50820compare.com.au/states"
        schema={schema}
      />

      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">State Funding & Eligibility</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          The BSB50820 Diploma of Project Management is nationally recognised, but the <strong>price tag</strong> depends heavily on where you live.
          <br/>Warning: Funding rules change frequently. Always confirm with the provider.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {STATE_DATA.map((state) => (
          <div key={state.code} className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all overflow-hidden">
            <div className="bg-slate-50 p-4 border-b border-gray-100 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <MapPin className="text-blue-600" size={20} />
                <h3 className="font-bold text-lg text-gray-900">{state.name}</h3>
              </div>
              <span className="font-mono text-xs font-bold text-gray-400 bg-white border border-gray-200 px-2 py-1 rounded">
                {state.code}
              </span>
            </div>
            
            <div className="p-6">
              <div className="mb-4">
                <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">Program Name</p>
                <div className="flex items-center gap-2 font-semibold text-gray-800">
                  <DollarSign size={16} className="text-green-600" />
                  {state.fundingName}
                </div>
              </div>

              <div className="mb-6">
                 <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-2">Status</p>
                 <span className={`px-3 py-1 rounded-full text-xs font-bold 
                   ${state.fundingStatus === 'Available' ? 'bg-green-100 text-green-700' : 
                     state.fundingStatus === 'Restricted' ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'}`}>
                   {state.fundingStatus}
                 </span>
              </div>

              <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
                <div className="flex items-start gap-2">
                  <Info size={16} className="text-blue-600 mt-0.5 shrink-0" />
                  <p className="text-sm text-blue-800 leading-snug">
                    <span className="font-bold block mb-1">Local Insight:</span>
                    {state.insight}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {/* Universal Disclaimer Card */}
        <div className="bg-slate-900 rounded-xl border border-slate-800 shadow-sm p-6 text-white flex flex-col justify-center">
           <div className="flex items-center gap-2 mb-4 text-yellow-400">
             <AlertCircle size={24} />
             <h3 className="font-bold text-lg">No "Project License" Exists</h3>
           </div>
           <p className="text-slate-300 text-sm mb-4">
             The BSB50820 Diploma is a <strong>professional qualification</strong>, not a regulatory trade license (like an Electrical License).
           </p>
           <p className="text-slate-400 text-xs">
             However, it is a highly valued "soft requirement" for senior roles across NSW, VIC, and QLD infrastructure projects.
           </p>
        </div>
      </div>
    </div>
  );
};

export default StatesView;