import React from 'react';
import SEO from './SEO';
import { Shield, Target, Users, User, Search, BookOpen, Fingerprint, Eye, BarChart, CheckCircle } from 'lucide-react';

interface AboutViewProps {
  section: 'about' | 'mission' | 'team' | 'founder';
  onNavigate: (view: string) => void;
}

const AboutView: React.FC<AboutViewProps> = ({ section, onNavigate }) => {
  
  const NavTab = ({ id, label, icon: Icon }: any) => (
    <button
      onClick={() => onNavigate(id)}
      className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all ${
        section === id
          ? 'bg-slate-900 text-white shadow-lg scale-105'
          : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-200 hover:border-slate-300'
      }`}
    >
      <Icon size={16} />
      {label}
    </button>
  );

  const renderContent = () => {
    switch (section) {
      case 'mission':
        return (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white p-8 md:p-12 rounded-[32px] border border-gray-200 shadow-sm relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-[80px] -mr-16 -mt-16 opacity-50"></div>
               <div className="relative z-10">
                 <h2 className="text-3xl font-black text-slate-900 mb-6">Our Mission: Radical Transparency</h2>
                 <p className="text-xl text-slate-600 leading-relaxed mb-8">
                   The Australian VET sector is opaque. Students are treated as "funding units" rather than learners. 
                   Our mission is to <strong className="text-slate-900">de-risk decision making</strong> for students by providing forensic-level analysis of training providers.
                 </p>
                 <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                       <h3 className="font-bold text-slate-900 flex items-center gap-2 mb-3">
                         <Shield size={20} className="text-red-500" /> The Problem
                       </h3>
                       <p className="text-sm text-slate-600">
                         "Tick and flick" RTOs (Registered Training Organisations) that issue qualifications without teaching skills, devaluing the entire framework.
                       </p>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                       <h3 className="font-bold text-slate-900 flex items-center gap-2 mb-3">
                         <Eye size={20} className="text-emerald-500" /> The Solution
                       </h3>
                       <p className="text-sm text-slate-600">
                         An independent audit layer that scrapes, analyzes, and ranks providers based on real data: price, duration, and verified student outcomes.
                       </p>
                    </div>
                 </div>
               </div>
            </div>
          </div>
        );

      case 'team':
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className="text-center max-w-2xl mx-auto mb-12">
               <h2 className="text-3xl font-black text-slate-900 mb-4">The Forensic Unit</h2>
               <p className="text-slate-600">
                 We are a small, elite team of former RTO auditors, data scientists, and industry educators. We don't employ sales staff.
               </p>
             </div>

             <div className="grid md:grid-cols-3 gap-6">
                {[
                  { name: "Sarah Jenkins", role: "Head of Research", bio: "Former ASQA Auditor with 15 years in compliance. She knows where the bodies are buried.", icon: Search },
                  { name: "David Chen", role: "Lead Data Engineer", bio: "Builds the scrapers that monitor RTO pricing and curriculum changes in real-time.", icon: BarChart },
                  { name: "Marcus Thorne", role: "Senior Educator", bio: "Project Management specialist (CPPD) ensuring our curriculum mapping is accurate.", icon: BookOpen },
                ].map((member, i) => (
                  <div key={i} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all">
                     <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-6 mx-auto text-slate-400">
                        <member.icon size={32} />
                     </div>
                     <h3 className="font-black text-lg text-slate-900 text-center">{member.name}</h3>
                     <div className="text-xs font-bold text-blue-600 text-center uppercase tracking-widest mb-4">{member.role}</div>
                     <p className="text-sm text-slate-600 text-center leading-relaxed">"{member.bio}"</p>
                  </div>
                ))}
             </div>
          </div>
        );

      case 'founder':
        return (
          <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className="bg-white p-8 md:p-12 rounded-[32px] border border-gray-200 shadow-xl relative">
                <div className="flex items-center gap-4 mb-8">
                   <div className="w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center text-white">
                      <Fingerprint size={40} />
                   </div>
                   <div>
                      <h2 className="text-2xl font-black text-slate-900">James "The Audit" Sterling</h2>
                      <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">Founder & Editor-in-Chief</div>
                   </div>
                </div>
                
                <div className="prose prose-slate text-slate-600 leading-relaxed font-medium">
                  <p className="mb-4">
                    In 2018, I sat in a boardroom and watched a private equity firm buy a college. They didn't ask about the students. They didn't ask about the curriculum. They asked one question:
                  </p>
                  <blockquote className="border-l-4 border-blue-600 pl-4 italic text-slate-800 my-6 bg-blue-50 p-4 rounded-r-xl">
                    "How quickly can we issue the certificates to trigger the government funding?"
                  </blockquote>
                  <p className="mb-4">
                    That was the moment BSB Intelligence was born.
                  </p>
                  <p className="mb-4">
                    I realized the VET sector had become a "Cloning Crisis"—hundreds of providers selling identical PDF-based courses, competing only on who could be the cheapest and fastest.
                  </p>
                  <p>
                    I built this platform to be the antidote. We highlight the good providers (yes, they exist) and we mercilessly flag the bad ones. My loyalty is to the student, not the shareholder.
                  </p>
                </div>
                
                <div className="mt-8 pt-8 border-t border-gray-100 flex items-center justify-between">
                   <div className="font-handwriting text-2xl text-slate-800 rotate-[-5deg]">James Sterling</div>
                   <div className="flex items-center gap-2 text-xs font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full">
                      <CheckCircle size={12} /> Identity Verified
                   </div>
                </div>
             </div>
          </div>
        );

      case 'about':
      default:
        return (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid md:grid-cols-2 gap-12 items-center">
               <div className="space-y-6">
                 <h2 className="text-3xl font-black text-slate-900 leading-tight">
                   Independent Intelligence for the <span className="text-blue-600">Information Age</span>.
                 </h2>
                 <p className="text-lg text-slate-600 leading-relaxed">
                   BSB Intelligence is Australia's only specialized comparison engine for Leadership (BSB40520) and Project Management (BSB50820) qualifications.
                 </p>
                 <p className="text-lg text-slate-600 leading-relaxed">
                   We aggregate data from government registers, pricing audits, and student feedback to provide a <strong className="text-slate-900">single source of truth</strong>.
                 </p>
                 <ul className="space-y-4 pt-4">
                   {[
                     "No 'Pay to Remove' Reviews",
                     "Algorithmic (Not Subjective) Rankings",
                     "Direct API links to Training.gov.au",
                     "100% Australian Owned & Operated"
                   ].map((item, i) => (
                     <li key={i} className="flex items-center gap-3 font-bold text-slate-800">
                       <CheckCircle className="text-blue-600" size={20} /> {item}
                     </li>
                   ))}
                 </ul>
               </div>
               <div className="bg-slate-900 text-white p-8 rounded-[32px] relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 rounded-full blur-[80px] -mr-16 -mt-16 opacity-30"></div>
                 <h3 className="text-xl font-bold mb-6 relative z-10">Live System Metrics</h3>
                 <div className="space-y-6 relative z-10">
                    <div>
                      <div className="text-4xl font-black text-white mb-1">42</div>
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">RTOs Monitored</div>
                    </div>
                    <div>
                      <div className="text-4xl font-black text-white mb-1">1,850+</div>
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Data Points Analyzed</div>
                    </div>
                    <div>
                      <div className="text-4xl font-black text-white mb-1">Daily</div>
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Update Frequency</div>
                    </div>
                 </div>
               </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 animate-in fade-in duration-500">
      <SEO 
        title={
          section === 'founder' ? "Founder's Memo | James Sterling" :
          section === 'team' ? "Our Team | BSB Intelligence" :
          section === 'mission' ? "Our Mission | Radical Transparency" :
          "About Us | BSB Intelligence"
        }
        description="We are the forensic audit layer for Australian vocational education. Learn about our mission, our team, and our founder's vision."
      />

      {/* Hero Header */}
      <div className="bg-white border-b border-gray-200 pt-16 pb-8 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">
            De-risking the VET Sector
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10">
             We are the forensic audit layer for Australian vocational education. No marketing fluff. Just data.
          </p>
          
          <div className="flex flex-wrap justify-center gap-3">
             <NavTab id="about" label="Overview" icon={Search} />
             <NavTab id="mission" label="Mission" icon={Target} />
             <NavTab id="team" label="The Team" icon={Users} />
             <NavTab id="founder" label="Founder" icon={User} />
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12">
        {renderContent()}
      </div>
    </div>
  );
};

export default AboutView;