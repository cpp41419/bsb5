import React from 'react';
import { X, ChevronUp, ChevronDown, Check } from 'lucide-react';
import { Provider } from '../types';

interface FilterSortModalProps {
  isOpen: boolean;
  onClose: () => void;
  filterMode: string;
  setFilterMode: (mode: string) => void;
  sortConfig: { key: keyof Provider; direction: 'asc' | 'desc' } | null;
  requestSort: (key: keyof Provider) => void;
  onReset: () => void;
  providerCount: number;
}

const FilterSortModal: React.FC<FilterSortModalProps> = ({
  isOpen,
  onClose,
  filterMode,
  setFilterMode,
  sortConfig,
  requestSort,
  onReset,
  providerCount
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex flex-col justify-end sm:justify-center bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="absolute inset-0" 
        onClick={onClose} 
      />
      <div className="bg-white w-full sm:max-w-md sm:mx-auto sm:rounded-3xl rounded-t-3xl p-6 shadow-2xl animate-in slide-in-from-bottom duration-300 relative z-10 max-h-[90vh] overflow-y-auto">
        <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6 sm:hidden" />
        
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-2xl font-black text-gray-900 tracking-tight">Filter & Sort</h3>
          <button onClick={onClose} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
            <X size={20} className="text-gray-600"/>
          </button>
        </div>

        {/* Filter Section */}
        <div className="mb-8">
          <label className="block text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-4">Delivery Mode</label>
          <div className="grid grid-cols-2 gap-3">
            {['All', 'Online', 'Hybrid', 'Face-to-Face'].map(mode => (
              <button
                key={mode}
                onClick={() => setFilterMode(mode)}
                className={`py-3 px-4 rounded-xl text-sm font-bold border transition-all flex items-center justify-center gap-2 ${
                  filterMode === mode 
                    ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-200' 
                    : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                }`}
              >
                {filterMode === mode && <Check size={14} strokeWidth={3} />}
                {mode === 'All' ? 'Any Mode' : mode}
              </button>
            ))}
          </div>
        </div>

        {/* Sort Section */}
        <div className="mb-8">
          <label className="block text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-4">Sort By</label>
          <div className="space-y-3">
            {[
              { label: 'Provider Name', key: 'name' },
              { label: 'Total Investment', key: 'price_current' },
              { label: 'Student Rating', key: 'review_avg' }
            ].map((option) => (
              <button
                key={option.key}
                onClick={() => requestSort(option.key as keyof Provider)}
                className={`w-full flex justify-between items-center p-4 rounded-xl border transition-all ${
                  sortConfig?.key === option.key 
                    ? 'border-blue-500 bg-blue-50 text-blue-900' 
                    : 'border-gray-200 text-gray-700 hover:border-gray-300'
                }`}
              >
                <span className="font-bold">{option.label}</span>
                {sortConfig?.key === option.key && (
                  <span className="text-xs font-bold text-blue-600 flex items-center gap-1 bg-white px-2 py-1 rounded-lg shadow-sm border border-blue-100">
                    {sortConfig.direction === 'asc' ? 'Low to High' : 'High to Low'}
                    {sortConfig.direction === 'asc' ? <ChevronUp size={14}/> : <ChevronDown size={14}/>}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-4 pt-4 border-t border-gray-100">
          {(filterMode !== 'All' || sortConfig !== null) && (
            <button 
              onClick={onReset}
              className="px-6 py-4 rounded-xl font-bold text-slate-500 hover:bg-gray-100 transition-colors"
            >
              Reset
            </button>
          )}
          <button 
            onClick={onClose} 
            className="flex-1 bg-slate-900 text-white font-bold py-4 rounded-xl shadow-xl hover:bg-slate-800 transition-all active:scale-95"
          >
            Show {providerCount} Providers
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterSortModal;