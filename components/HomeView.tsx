
import React, { useState, useMemo } from 'react';
import SummaryTiles from './SummaryTiles';
import RedFlagCalculator from './RedFlagCalculator';
import { PROVIDERS, CORE_UNITS_BSB40520, CORE_UNITS_BSB50820, CONTEXTS, ASSESSMENT_METHODS, FAQS } from '../constants';
import { Qualification } from '../types';
import { ChevronDown, Layers, Users, Briefcase, MessageSquare, Layout, ShieldAlert, BarChart3, HardHat, Building2, Store, FolderOpen, Video, FileCheck, Plus, Minus, ArrowRight } from 'lucide-react';

interface HomeViewProps {
  courseCode: string;
  qualification: Qualification;
  onNavigate: (view: string) => void;
  onOpenFeedback: () => void;
}

const HomeView: React.FC<HomeViewProps> = ({ courseCode, qualification, onNavigate, onOpenFeedback }) => {
  const [activeContext, setActiveContext] = useState<keyof typeof CONTEXTS>('Corporate');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const courseProviders = useMemo(() => {
    return PROVIDERS.filter(p => p.course_code === courseCode);
  }, [courseCode]);

  const activeUnits = useMemo(() => {
    return courseCode === 'BSB50820' ? CORE_UNITS_BSB50820 : CORE_UNITS_BSB40520;
  }, [courseCode]);

  // --- RANKING LOGIC ---
  const bestMatch = useMemo(() => {
    if (courseProviders.length === 0) return null;
    const maxPrice = Math.max(...courseProviders.map(p => p.price_current));
    const minPrice = Math.min(...courseProviders.map(p => p.price_current));
    const priceRange = maxPrice - minPrice || 1;

    const scoredProviders = courseProviders.map(p => {
      const priceScore = 1 - ((p.price_current - minPrice) / priceRange);
      const reviewScore = p.review_avg / 5;
      const overallScore = 
        (0.4 * p.match_score) +
        (0.3 * reviewScore) +
        (0.2 * p.completion_score) +
        (0.1 * priceScore);
      return { ...p, overallScore };
    });
    return scoredProviders.sort((a, b) => b.overallScore - a.overallScore)[0];
  }, [courseProviders]);

  const lowestPrice = useMemo(() => {
    if (courseProviders.length === 0) return null;
    return [...courseProviders].sort((a, b) => a.price_current - b.price_current)[0];
  }, [courseProviders]);

  const highestRated = useMemo(() => {
    if (courseProviders.length === 0) return null;
    const eligible = courseProviders.filter(p => p.review_count >= 10);
    return eligible.sort((a, b) => b.review_avg - a.review_avg)[0] || courseProviders[0];
  }, [courseProviders]);

  const lowestRated = useMemo(() => {
    if (courseProviders.length === 0) return null;
    const eligible = courseProviders.filter(p => p.review_count >= 10);
    const sorted = eligible.sort((a, b) => a.review_avg - b.review_avg);
    return sorted[0] && sorted[0].review_avg < 4 ? sorted[0] : null;
  }, [courseProviders]);

  const bestDeal = useMemo(() => {
    const deals = courseProviders.filter(p => p.discount_valid_until && p.price_standard > p.price_current);
    if (deals.length === 0) return null;
    return deals.sort((a, b) => {
      const discountA = (a.price_standard - a.price_current) / a.price_standard;
      const discountB = (b.price_standard - b.price_current) / b.price_standard;
      return discountB - discountA;
    })[0];
  }, [courseProviders]);

  return (
    <>
      {/* Hero Section */}
      <div className="bg-[#1a56db] text-white pt-12 pb-32 px-6 relative overflow-hidden animate-in fade-in duration-700">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-5 pointer-events-none">
           <div className="absolute -top-24 -right-24 w-[600px] h-[600px] bg-white rounded-full blur-[120px]"></div>
           <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-300 rounded-full blur-[100px]"></div>
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center justify-center p-2 px-4 bg-white/10 border border-white/20 rounded-full mb-6 backdrop-blur-md">
            <ShieldAlert size={18} className="mr-2 text-blue-200" />
            <span className="font-bold text-xs tracking-[0.1em] uppercase text-blue-100">Intelligence Dossier: {courseCode}</span>
          </div>
          
          <h1 className="text-4xl md:text-7xl font-black mb-6 tracking-tight leading-tight">
            {qualification.name.split(' ').map((word, i) => (
              i === 0 || i === 1 ? <span key={i}>{word} </span> : <span key={i} className="text-blue-200">{word} </span>
            ))}
          </h1>
          
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-10 leading-relaxed font-medium">
            {qualification.description} We've scanned the VET sector to bring you the "No-BS" reality of costs, support, and career outcomes.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => onNavigate('compare')}
              className="bg-white text-[#1a56db] px-10 py-5 rounded-xl font-black text-lg hover:bg-blue-50 transition-all shadow-2xl hover:scale-105 active:scale-95"
            >
              Compare {courseProviders.length} Providers
            </button>
            <button 
              onClick={() => {
                const el = document.getElementById('curriculum');
                if(el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-blue-800/40 border-2 border-white/30 text-white px-10 py-5 rounded-xl font-black text-lg hover:bg-white/10 transition-all"
            >
              View Curriculum
            </button>
          </div>
        </div>
      </div>

      {/* Summary Tiles */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-16 mb-24 relative z-20">
        <SummaryTiles 
          bestMatch={bestMatch}
          lowestPrice={lowestPrice}
          highestRated={highestRated}
          lowestRated={lowestRated}
          bestDeal={bestDeal}
        />
      </div>

      {/* Context & Curriculum Section */}
      <div className="bg-white py-20 border-t border-gray-100" id="curriculum">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-6">Strategic Application</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {(Object.keys(CONTEXTS) as Array<keyof typeof CONTEXTS>).map((ctx) => (
                <button
                  key={ctx}
                  onClick={() => setActiveContext(ctx)}
                  className={`px-6 py-3 rounded-full font-bold transition-all flex items-center gap-2 border-2 ${
                    activeContext === ctx 
                      ? 'bg-slate-900 border-slate-900 text-white shadow-xl' 
                      : 'bg-white border-gray-200 text-gray-500 hover:border-gray-300'
                  }`}
                >
                  {ctx === 'Corporate' && <Building2 size={18} />}
                  {ctx === 'Trade' && <HardHat size={18} />}
                  {ctx === 'SmallBusiness' && <Store size={18} />}
                  {CONTEXTS[ctx].title}
                </button>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-4 gap-8 mb-20">
             <div className="lg:col-span-1 space-y-6">
               <div className="bg-slate-50 p-6 rounded-2xl border border-gray-100">
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Market Outlook</h4>
                  <div className="space-y-4">
                    <div>
                      <div className="text-3xl font-black text-slate-900">{qualification.salary_range.high}</div>
                      <div className="text-xs font-bold text-slate-500">Peak Salary Potential</div>
                    </div>
                    <div className="h-px bg-slate-200" />
                    <p className="text-sm text-slate-600 leading-relaxed italic">
                      "Accredited status is non-negotiable for senior roles. Don't settle for unaccredited 'certificates'."
                    </p>
                  </div>
               </div>
               <button onClick={() => onNavigate('career')} className="w-full bg-blue-50 text-blue-700 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-100 transition-colors">
                 Full Career Path <ArrowRight size={18} />
               </button>
             </div>

             <div className="lg:col-span-3 grid md:grid-cols-2 gap-6">
                {activeUnits.map(unit => (
                  <div key={unit.code} className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-xl transition-all group">
                    <div className="flex justify-between items-start mb-4">
                      <span className="bg-gray-100 text-gray-500 px-2 py-1 rounded text-[10px] font-black font-mono">{unit.code}</span>
                      {unit.cluster && <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-full uppercase tracking-wider">{unit.cluster}</span>}
                    </div>
                    <h5 className="font-black text-gray-900 text-lg mb-2 group-hover:text-blue-600 transition-colors">{unit.reframe_title || unit.title}</h5>
                    <p className="text-sm text-gray-600 mb-6 line-clamp-2">{unit.description}</p>
                    <div className={`p-4 rounded-xl text-sm font-medium border-l-4 ${activeContext === 'Corporate' ? 'bg-blue-50 border-blue-400 text-blue-900' : activeContext === 'Trade' ? 'bg-orange-50 border-orange-400 text-orange-900' : 'bg-emerald-50 border-emerald-400 text-emerald-900'}`}>
                      {activeContext === 'Corporate' ? unit.track_b_app : activeContext === 'Trade' ? unit.track_a_app : unit.track_c_app}
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-20 grid lg:grid-cols-2 gap-12 items-start">
         <RedFlagCalculator />
         <div className="space-y-8">
            <div className="bg-slate-900 text-white p-8 rounded-3xl relative overflow-hidden">
               <div className="relative z-10">
                 <h3 className="text-2xl font-black mb-4">Funding Warning</h3>
                 {/* Fixed: Replaced undefined activeCourseCode with courseCode from props */}
                 <p className="text-slate-300 mb-6 leading-relaxed">
                   State funding priorities for {courseCode} change based on industry demand. In NSW, Smart & Skilled subsidies can reduce your fees by over 60%.
                 </p>
                 <button onClick={() => onNavigate('states')} className="bg-white text-slate-900 px-6 py-3 rounded-xl font-bold hover:bg-slate-100 transition-all flex items-center gap-2">
                   Check State Subsidies <ChevronDown size={18} />
                 </button>
               </div>
               <div className="absolute top-0 right-0 p-12 bg-blue-600/20 rounded-full -mr-8 -mt-8 blur-3xl"></div>
            </div>

            <div className="bg-white border border-gray-200 rounded-3xl p-8">
               <h3 className="text-xl font-black text-gray-900 mb-6">Expert Consensus (FAQ)</h3>
               <div className="space-y-4">
                 {FAQS.map((faq, i) => (
                   <div key={i} className="border-b border-gray-100 pb-4 last:border-0">
                      <button 
                        onClick={() => setOpenFaqIndex(openFaqIndex === i ? null : i)}
                        className="w-full text-left font-bold text-gray-800 flex justify-between items-center group"
                      >
                        {faq.question}
                        <Plus size={16} className={`transition-transform ${openFaqIndex === i ? 'rotate-45' : ''}`} />
                      </button>
                      {openFaqIndex === i && <p className="mt-3 text-sm text-gray-600 animate-in fade-in slide-in-from-top-1">{faq.answer}</p>}
                   </div>
                 ))}
               </div>
            </div>
         </div>
      </div>
    </>
  );
};

export default HomeView;
