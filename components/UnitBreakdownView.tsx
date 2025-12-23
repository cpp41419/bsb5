
import React, { useState, useMemo } from 'react';
import { CORE_UNITS_BSB40520, CORE_UNITS_BSB50820 } from '../constants';
import SEO from './SEO';
import { CourseUnit } from '../types';
import { Layers, HardHat, Building2, BookOpen, Store, ChevronRight, Binary } from 'lucide-react';

interface UnitBreakdownProps {
  courseCode: string;
}

const UnitBreakdownView: React.FC<UnitBreakdownProps> = ({ courseCode }) => {
  const [activeTab, setActiveTab] = useState<'track_a' | 'track_b' | 'track_c'>('track_a');

  const activeUnits = useMemo(() => {
    return courseCode === 'BSB50820' ? CORE_UNITS_BSB50820 : CORE_UNITS_BSB40520;
  }, [courseCode]);

  // Group units by cluster if they exist
  const clusters = useMemo(() => {
    // Fixed: Explicitly type grouped to Record<string, CourseUnit[]> to ensure 'units' is correctly typed in the map loop.
    const grouped: Record<string, CourseUnit[]> = {};
    activeUnits.forEach(unit => {
      const cluster = unit.cluster || "Core Competencies";
      if (!grouped[cluster]) grouped[cluster] = [];
      grouped[cluster].push(unit);
    });
    return grouped;
  }, [activeUnits]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 animate-in fade-in duration-500">
      <SEO 
        title={`${courseCode} Curriculum Breakdown`} 
        description={`Detailed breakdown of the ${courseCode} qualification. Real-world applications for different industry tracks.`}
      />

      <div className="text-center mb-16">
        <div className="inline-flex items-center justify-center p-2 bg-slate-100 text-slate-900 rounded-full mb-4 px-5">
           <Binary size={16} className="mr-2" />
           <span className="text-[10px] font-black tracking-[0.2em] uppercase">Academic Forensics</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-6">Curriculum Console</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto font-medium">
          Strategic mapping of the <span className="text-blue-600">{courseCode}</span> units against real-world industry tracks.
        </p>
      </div>

      <div className="sticky top-20 z-30 bg-white/90 backdrop-blur-xl py-6 border-b border-gray-100 mb-12 shadow-sm transition-all duration-300">
        <div className="flex justify-center w-full px-2">
          <div className="bg-slate-100 p-1.5 rounded-2xl flex w-full max-w-2xl shadow-inner border border-slate-200/50">
            <button
              onClick={() => setActiveTab('track_a')}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl font-black transition-all text-xs uppercase tracking-widest ${
                activeTab === 'track_a' ? 'bg-white text-orange-600 shadow-xl ring-1 ring-black/5' : 'text-gray-400 hover:text-gray-900'
              }`}
            >
              <HardHat size={18} className="shrink-0" />
              <span>Construction</span>
            </button>
            <button
              onClick={() => setActiveTab('track_b')}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl font-black transition-all text-xs uppercase tracking-widest ${
                activeTab === 'track_b' ? 'bg-white text-blue-600 shadow-xl ring-1 ring-black/5' : 'text-gray-400 hover:text-gray-900'
              }`}
            >
              <Building2 size={18} className="shrink-0" />
              <span>Corporate</span>
            </button>
            <button
              onClick={() => setActiveTab('track_c')}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl font-black transition-all text-xs uppercase tracking-widest ${
                activeTab === 'track_c' ? 'bg-white text-emerald-600 shadow-xl ring-1 ring-black/5' : 'text-gray-400 hover:text-gray-900'
              }`}
            >
              <Store size={18} className="shrink-0" />
              <span>Small Biz</span>
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-16">
        {Object.entries(clusters).map(([clusterName, units]: [string, CourseUnit[]]) => (
          <div key={clusterName} className="space-y-8">
            <div className="flex items-center gap-4">
              <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] whitespace-nowrap">{clusterName}</h2>
              <div className="h-px bg-slate-100 w-full" />
            </div>
            <div className="grid gap-8">
              {units.map((unit) => (
                <div key={unit.code} className="bg-white rounded-[32px] border border-gray-100 shadow-xl shadow-slate-200/40 overflow-hidden hover:shadow-2xl transition-all group">
                  <div className="bg-slate-50/50 p-8 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[10px] font-black text-white bg-slate-900 px-2 py-1 rounded-md uppercase tracking-widest">
                          {unit.code}
                        </span>
                        <h3 className="text-xl font-black text-gray-900">{unit.title}</h3>
                      </div>
                      {unit.reframe_title && (
                        <p className="text-blue-600 font-bold italic text-lg tracking-tight">"{unit.reframe_title}"</p>
                      )}
                    </div>
                    <div className="p-4 bg-white rounded-2xl shadow-inner border border-gray-200 flex flex-wrap gap-2 md:max-w-xs">
                      {unit.topics.slice(0, 3).map(t => (
                        <span key={t} className="text-[10px] font-black text-slate-500 bg-slate-100 px-2 py-1 rounded uppercase">{t}</span>
                      ))}
                    </div>
                  </div>

                  <div className="p-8 md:p-12 grid md:grid-cols-2 gap-12">
                    <div>
                      <h4 className="font-black text-slate-400 mb-4 text-[10px] uppercase tracking-widest flex items-center gap-2">
                        Technical Scope
                      </h4>
                      <p className="text-gray-600 leading-relaxed font-medium text-lg">{unit.description}</p>
                    </div>

                    <div className={`rounded-3xl p-8 transition-all duration-500 border-l-8 shadow-inner ${
                      activeTab === 'track_a' ? 'bg-orange-50 border-orange-400' : 
                      activeTab === 'track_b' ? 'bg-blue-50 border-blue-400' : 
                      'bg-emerald-50 border-emerald-400'
                    }`}>
                      <h4 className={`font-black mb-4 text-[10px] uppercase tracking-widest flex items-center gap-2 transition-colors duration-300 ${
                        activeTab === 'track_a' ? 'text-orange-800' : 
                        activeTab === 'track_b' ? 'text-blue-800' : 
                        'text-emerald-800'
                      }`}>
                        {activeTab === 'track_a' ? <HardHat size={18} /> : 
                         activeTab === 'track_b' ? <Building2 size={18} /> : 
                         <Store size={18} />}
                        Field Execution
                      </h4>
                      <p className={`text-xl font-bold leading-relaxed transition-colors duration-500 ${
                        activeTab === 'track_a' ? 'text-orange-950' : 
                        activeTab === 'track_b' ? 'text-blue-950' : 
                        'text-emerald-950'
                      }`}>
                        {activeTab === 'track_a' ? unit.track_a_app : 
                         activeTab === 'track_b' ? unit.track_b_app : 
                         unit.track_c_app}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UnitBreakdownView;
