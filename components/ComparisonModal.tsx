import React from 'react';
import { Provider } from '../types';
import { X, Check, AlertTriangle, Minus } from 'lucide-react';

interface ComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  providers: Provider[];
}

const ComparisonModal: React.FC<ComparisonModalProps> = ({ isOpen, onClose, providers }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-sm z-[100] overflow-y-auto animate-in fade-in duration-300">
      <div className="min-h-screen p-4 flex items-center justify-center">
        <div className="bg-white rounded-[32px] shadow-2xl w-full max-w-[90rem] overflow-hidden animate-in zoom-in-95 duration-300 border border-white/10">
          
          {/* Header */}
          <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0 z-20">
            <div>
               <h2 className="text-2xl font-black text-slate-900 tracking-tight">Comparison Console</h2>
               <p className="text-slate-500 text-sm font-medium mt-1">Analyzing {providers.length} selected providers</p>
            </div>
            <button 
              onClick={onClose} 
              className="p-3 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors text-slate-500"
            >
              <X size={24} />
            </button>
          </div>

          <div className="overflow-x-auto p-8 bg-gray-50/50">
            {providers.length === 0 ? (
              <div className="text-center py-20 text-gray-400">
                <p>No providers selected for comparison.</p>
              </div>
            ) : (
              <table className="w-full text-left border-separate border-spacing-0 rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-sm">
                <thead>
                  <tr>
                     <th className="p-6 w-48 bg-gray-50/80 backdrop-blur border-b border-r border-gray-200 sticky left-0 z-10"></th>
                     {providers.map(p => (
                       <th key={p.provider_id} className="p-6 min-w-[300px] border-b border-r border-gray-100 last:border-r-0 bg-white align-top hover:bg-blue-50/30 transition-colors">
                          <div className="mb-2">
                             <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 border border-slate-100 px-2 py-1 rounded-md">{p.delivery_mode}</span>
                          </div>
                          <div className="font-black text-xl text-slate-900 leading-tight">{p.name}</div>
                       </th>
                     ))}
                  </tr>
                </thead>
                <tbody className="text-sm">
                   {/* Price Row */}
                   <tr>
                      <td className="p-6 font-bold text-slate-500 uppercase tracking-widest text-[10px] bg-gray-50 border-b border-r border-gray-200 sticky left-0">Total Investment</td>
                      {providers.map(p => (
                        <td key={p.provider_id} className="p-6 border-b border-r border-gray-100 last:border-r-0">
                          <div className="text-2xl font-black text-slate-900">${p.price_current.toLocaleString()}</div>
                          {p.price_standard > p.price_current && (
                            <div className="text-xs font-medium text-green-600 mt-1 flex items-center gap-1">
                              <span className="line-through text-gray-400">${p.price_standard.toLocaleString()}</span>
                              <span className="bg-green-100 px-1.5 py-0.5 rounded">Save {Math.round((1 - p.price_current/p.price_standard)*100)}%</span>
                            </div>
                          )}
                        </td>
                      ))}
                   </tr>

                   {/* Rating Row */}
                   <tr>
                      <td className="p-6 font-bold text-slate-500 uppercase tracking-widest text-[10px] bg-gray-50 border-b border-r border-gray-200 sticky left-0">Student Verified</td>
                      {providers.map(p => (
                        <td key={p.provider_id} className="p-6 border-b border-r border-gray-100 last:border-r-0">
                          <div className="flex items-center gap-2 mb-1">
                             <div className="bg-slate-900 text-white font-black px-2 py-0.5 rounded text-sm">{p.review_avg}</div>
                             <div className="text-xs text-slate-500 font-bold">{p.review_count} Reviews</div>
                          </div>
                          <div className="w-full bg-gray-100 h-1.5 rounded-full mt-2 overflow-hidden">
                            <div className="bg-blue-500 h-full rounded-full" style={{ width: `${(p.review_avg / 5) * 100}%` }}></div>
                          </div>
                        </td>
                      ))}
                   </tr>

                   {/* Duration Row */}
                   <tr>
                      <td className="p-6 font-bold text-slate-500 uppercase tracking-widest text-[10px] bg-gray-50 border-b border-r border-gray-200 sticky left-0">Time to Complete</td>
                      {providers.map(p => (
                        <td key={p.provider_id} className="p-6 border-b border-r border-gray-100 last:border-r-0 font-bold text-slate-700">
                          {p.duration_months} Months
                        </td>
                      ))}
                   </tr>

                   {/* Features Row */}
                   <tr>
                      <td className="p-6 font-bold text-slate-500 uppercase tracking-widest text-[10px] bg-gray-50 border-b border-r border-gray-200 sticky left-0">Key Assets</td>
                      {providers.map(p => (
                        <td key={p.provider_id} className="p-6 border-b border-r border-gray-100 last:border-r-0 align-top">
                          <ul className="space-y-3">
                             {p.features.map((f, i) => (
                               <li key={i} className="flex items-start gap-2 text-xs font-bold text-slate-600 leading-snug">
                                 <div className="bg-blue-50 text-blue-600 p-0.5 rounded-full mt-0.5 shrink-0"><Check size={10} /></div>
                                 {f}
                               </li>
                             ))}
                          </ul>
                        </td>
                      ))}
                   </tr>

                   {/* Risk Row */}
                   <tr>
                      <td className="p-6 font-bold text-slate-500 uppercase tracking-widest text-[10px] bg-gray-50 border-r border-gray-200 sticky left-0">Risk Profile</td>
                      {providers.map(p => (
                        <td key={p.provider_id} className="p-6 border-r border-gray-100 last:border-r-0 align-top">
                          {p.red_flag_count && p.red_flag_count > 0 ? (
                             <div className="flex items-start gap-2 bg-red-50 p-3 rounded-xl border border-red-100">
                               <AlertTriangle size={16} className="text-red-600 shrink-0 mt-0.5" />
                               <div>
                                 <div className="text-red-800 font-black text-xs uppercase tracking-wider mb-1">Caution</div>
                                 <div className="text-red-600 text-xs font-medium leading-relaxed">
                                   {p.red_flag_count} Potential issues detected. Verify assessment methods.
                                 </div>
                               </div>
                             </div>
                          ) : (
                             <div className="flex items-center gap-2 text-green-700 font-bold text-xs bg-green-50 px-3 py-2 rounded-xl border border-green-100">
                               <Check size={14} /> No Red Flags Detected
                             </div>
                          )}
                        </td>
                      ))}
                   </tr>
                </tbody>
              </table>
            )}
          </div>
          
          <div className="p-6 bg-white border-t border-gray-100 flex justify-end gap-4">
             <button onClick={onClose} className="text-slate-500 font-bold text-sm px-6 py-3 hover:bg-gray-50 rounded-xl transition-colors">
               Cancel
             </button>
             <button onClick={onClose} className="bg-slate-900 text-white font-bold text-sm px-8 py-3 rounded-xl hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/20">
               Close Console
             </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ComparisonModal;