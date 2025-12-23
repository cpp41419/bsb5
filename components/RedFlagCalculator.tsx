import React, { useState } from 'react';
import { AlertTriangle, CheckCircle, ShieldAlert, Info } from 'lucide-react';
import { RED_FLAGS } from '../constants';

const RedFlagCalculator: React.FC = () => {
  const [selectedFlags, setSelectedFlags] = useState<string[]>([]);

  const toggleFlag = (id: string) => {
    setSelectedFlags(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const totalRisk = selectedFlags.reduce((acc, id) => {
    const flag = RED_FLAGS.find(f => f.id === id);
    return acc + (flag ? flag.riskWeight : 0);
  }, 0);

  const getRiskLevel = () => {
    if (totalRisk === 0) return { label: 'Safe', color: 'text-green-600', bg: 'bg-green-100', border: 'border-green-200' };
    if (totalRisk <= 2) return { label: 'Proceed with Caution', color: 'text-yellow-600', bg: 'bg-yellow-100', border: 'border-yellow-200' };
    return { label: 'High Risk / Diploma Mill', color: 'text-red-600', bg: 'bg-red-100', border: 'border-red-200' };
  };

  const risk = getRiskLevel();

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
      <div className="bg-slate-900 p-6 text-white">
        <div className="flex items-center gap-2 mb-2">
          <ShieldAlert className="text-red-400" />
          <h3 className="font-bold text-lg">The "Tick & Flick" Detector</h3>
        </div>
        <p className="text-slate-300 text-sm">
          Check any boxes that apply to the provider you are considering. We'll calculate the risk.
        </p>
      </div>
      
      <div className="p-6 md:p-8">
        <div className="space-y-4 mb-8">
          {RED_FLAGS.map((flag) => (
            <label 
              key={flag.id} 
              className={`flex items-start p-4 rounded-xl border-2 cursor-pointer transition-all ${
                selectedFlags.includes(flag.id) 
                  ? 'border-red-500 bg-red-50/50' 
                  : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50'
              }`}
            >
              <input 
                type="checkbox" 
                className="mt-1 w-5 h-5 text-red-600 rounded border-gray-300 focus:ring-red-500"
                checked={selectedFlags.includes(flag.id)}
                onChange={() => toggleFlag(flag.id)}
              />
              <div className="ml-4">
                <span className={`font-bold block ${selectedFlags.includes(flag.id) ? 'text-gray-900' : 'text-gray-700'}`}>
                  {flag.label}
                </span>
                {selectedFlags.includes(flag.id) && (
                  <p className="text-xs text-red-700 mt-1 flex items-center gap-1 animate-in fade-in">
                    <Info size={12} /> {flag.explanation}
                  </p>
                )}
              </div>
            </label>
          ))}
        </div>

        <div className={`border-t-4 ${risk.border} pt-6 text-center transition-colors duration-500`}>
          <p className="text-sm text-gray-500 uppercase font-bold tracking-widest mb-2">Risk Assessment</p>
          <div className={`text-3xl font-black ${risk.color} mb-2`}>{risk.label}</div>
          {totalRisk > 0 && (
            <p className="text-gray-600 max-w-md mx-auto text-sm">
              {totalRisk > 4 
                ? "This provider exhibits multiple warning signs of a low-quality 'certificate mill'. Your qualification may not be respected by employers."
                : "There are some potential issues. Ensure you ask specifically about these points before paying."}
            </p>
          )}
          {totalRisk === 0 && (
             <div className="flex items-center justify-center gap-2 text-green-700 mt-2">
               <CheckCircle size={18} />
               <span className="font-medium text-sm">No red flags selected</span>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RedFlagCalculator;