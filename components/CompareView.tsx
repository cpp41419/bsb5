import React, { useState, useMemo } from 'react';
import { PROVIDERS } from '../constants';
import { Provider } from '../types';
import SEO from './SEO';
import ComparisonModal from './ComparisonModal';
import FilterSortModal from './FilterSortModal';
import { AlertTriangle, Check, Search, Filter, ArrowUpDown, ChevronDown, ChevronUp, MessageSquarePlus, SlidersHorizontal, X, Tag, ChevronRight } from 'lucide-react';

interface CompareViewProps {
  courseCode: string;
  onOpenFeedback: () => void;
  onViewProvider?: (providerId: string) => void;
}

const CompareView: React.FC<CompareViewProps> = ({ courseCode, onOpenFeedback, onViewProvider }) => {
  const [sortConfig, setSortConfig] = useState<{ key: keyof Provider; direction: 'asc' | 'desc' } | null>(null);
  const [filterMode, setFilterMode] = useState<string>('All');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const sortedProviders = useMemo(() => {
    let sortableItems = PROVIDERS.filter(p => p.course_code === courseCode);
    
    if (filterMode !== 'All') {
       sortableItems = sortableItems.filter(p => p.delivery_mode === filterMode);
    }

    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        // @ts-ignore
        const aVal = a[sortConfig.key];
        // @ts-ignore
        const bVal = b[sortConfig.key];
        if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return sortableItems;
  }, [sortConfig, filterMode, courseCode]);

  const requestSort = (key: keyof Provider) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';
    setSortConfig({ key, direction });
  };

  const resetFilters = () => {
    setFilterMode('All');
    setSortConfig(null);
  };

  const getSortIcon = (key: keyof Provider) => {
    if (!sortConfig || sortConfig.key !== key) return <ArrowUpDown size={14} className="opacity-30" />;
    return sortConfig.direction === 'asc' ? <ChevronUp size={14} className="text-[#1a56db]" /> : <ChevronDown size={14} className="text-[#1a56db]" />;
  };

  const toggleSelection = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSelectedIds(prev => prev.includes(id) ? prev.filter(item => item !== id) : prev.length >= 4 ? prev : [...prev, id]);
  };

  const selectedProvidersList = PROVIDERS.filter(p => selectedIds.includes(p.provider_id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 animate-in fade-in duration-500 pb-32">
      <SEO 
        title={`Compare ${courseCode} Providers`}
        description={`Side-by-side comparison of Registered Training Organisations for ${courseCode}.`}
      />

      <div className="mb-10 text-center">
        <h1 className="text-4xl font-black text-gray-900 mb-4">Comparison Table</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Unbiased data for {courseCode}. No pay-to-play rankings.
        </p>
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden mb-12">
        
        {/* Mobile Info Bar (Replaces Sticky Header) */}
        <div className="md:hidden p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
             <div className="text-xs font-black text-slate-500 uppercase tracking-wider">{sortedProviders.length} Providers Found</div>
             {(filterMode !== 'All' || sortConfig) && (
                 <button onClick={resetFilters} className="text-[10px] font-bold text-blue-600 flex items-center gap-1">
                   Reset Filters <X size={10} />
                 </button>
             )}
        </div>

        {/* Desktop Toolbar */}
        <div className="hidden md:flex p-6 border-b border-gray-100 bg-gray-50 flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4 w-full md:w-auto">
            <select 
              value={filterMode}
              onChange={(e) => setFilterMode(e.target.value)}
              className="pl-4 pr-10 py-2.5 border border-gray-300 rounded-xl text-sm font-bold bg-white outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer hover:border-blue-400 transition-colors"
            >
              <option value="All">All Delivery Modes</option>
              <option value="Online">Online</option>
              <option value="Face-to-Face">Face-to-Face</option>
              <option value="Hybrid">Hybrid</option>
            </select>
            {sortConfig && (
              <button 
                onClick={resetFilters}
                className="text-sm font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1"
              >
                Clear Sort <X size={14} />
              </button>
            )}
          </div>
          <div className="text-sm text-gray-500 font-bold">Showing {sortedProviders.length} Providers</div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 text-gray-400 font-black text-[10px] uppercase tracking-[0.2em] border-b border-gray-100">
              <tr>
                <th className="p-5 text-center w-20">Compare</th>
                <th className="p-5 cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => requestSort('name')}>
                  <div className="flex items-center gap-2">Provider {getSortIcon('name')}</div>
                </th>
                <th className="p-5 cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => requestSort('price_current')}>
                   <div className="flex items-center gap-2">Price {getSortIcon('price_current')}</div>
                </th>
                <th className="p-5 cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => requestSort('review_avg')}>
                   <div className="flex items-center gap-2">Rating {getSortIcon('review_avg')}</div>
                </th>
                <th className="p-5">Risk</th>
                <th className="p-5">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {sortedProviders.map((provider) => (
                <tr 
                  key={provider.provider_id} 
                  className={`hover:bg-blue-50 transition-colors duration-200 group cursor-pointer border-l-4 border-transparent hover:border-blue-500 ${selectedIds.includes(provider.provider_id) ? 'bg-blue-50/50' : ''}`}
                  onClick={() => onViewProvider?.(provider.provider_id)}
                >
                  <td className="p-5 text-center" onClick={(e) => toggleSelection(provider.provider_id, e)}>
                    <input type="checkbox" checked={selectedIds.includes(provider.provider_id)} readOnly className="w-5 h-5 accent-blue-600 rounded cursor-pointer" />
                  </td>
                  <td className="p-5">
                    <div className="font-black text-gray-900 group-hover:text-blue-600 transition-colors">{provider.name}</div>
                    <div className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-widest">{provider.delivery_mode}</div>
                  </td>
                  <td className="p-5">
                    <div className="font-black text-gray-900">${provider.price_current.toLocaleString()}</div>
                    {provider.price_standard > provider.price_current && (
                      <div className="flex flex-col items-start gap-1 mt-1">
                        <span className="text-xs text-gray-400 line-through">${provider.price_standard.toLocaleString()}</span>
                        <span className="flex items-center gap-1 bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded border border-green-200">
                          <Tag size={10} />
                          Save {Math.round(((provider.price_standard - provider.price_current) / provider.price_standard) * 100)}%
                        </span>
                      </div>
                    )}
                  </td>
                  <td className="p-5 font-bold text-gray-700">{provider.review_avg}/5.0</td>
                  <td className="p-5">
                    {provider.red_flag_count ? (
                      <span className="bg-red-50 text-red-600 text-[10px] font-black px-2 py-1 rounded uppercase">{provider.red_flag_count} Flags</span>
                    ) : (
                      <Check size={16} className="text-green-500" />
                    )}
                  </td>
                  <td className="p-5">
                    <button className="text-blue-600 font-black text-xs uppercase tracking-widest hover:underline flex items-center gap-1">
                      Profile 
                      <ChevronRight size={14} className="transform -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Floating Action Button for Mobile Filtering */}
      <button 
        onClick={() => setShowMobileFilters(true)}
        className="md:hidden fixed bottom-8 right-6 z-40 bg-slate-900 text-white w-14 h-14 rounded-full shadow-xl shadow-slate-900/30 active:scale-95 transition-all hover:scale-105 flex items-center justify-center border border-slate-700"
        aria-label="Filter and Sort"
      >
        <SlidersHorizontal size={24} />
        {(filterMode !== 'All' || sortConfig !== null) && (
          <span className="absolute top-0 right-0 flex h-4 w-4">
             <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
             <span className="relative inline-flex rounded-full h-4 w-4 bg-blue-500 border-2 border-slate-900"></span>
          </span>
        )}
      </button>

      {selectedIds.length > 0 && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-slate-950 text-white pl-8 pr-2 py-2 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center gap-6 border border-slate-800 scale-in duration-300 w-max max-w-[90vw]">
          <div className="flex items-center gap-4">
            <span className="bg-blue-600 px-3 py-1 rounded-full text-xs font-black">{selectedIds.length}</span>
            <span className="font-black text-xs uppercase tracking-widest hidden sm:inline">Compare Selected</span>
          </div>
          <button 
            onClick={() => setIsComparisonOpen(true)}
            className="bg-white text-slate-900 px-6 py-3 rounded-full font-black text-xs uppercase tracking-widest hover:bg-blue-50 transition-all shadow-xl whitespace-nowrap"
          >
            Open Console
          </button>
        </div>
      )}

      {/* Mobile Filters Modal Component */}
      <FilterSortModal 
        isOpen={showMobileFilters}
        onClose={() => setShowMobileFilters(false)}
        filterMode={filterMode}
        setFilterMode={setFilterMode}
        sortConfig={sortConfig}
        requestSort={requestSort}
        onReset={resetFilters}
        providerCount={sortedProviders.length}
      />

      <ComparisonModal isOpen={isComparisonOpen} onClose={() => setIsComparisonOpen(false)} providers={selectedProvidersList} />
    </div>
  );
};

export default CompareView;