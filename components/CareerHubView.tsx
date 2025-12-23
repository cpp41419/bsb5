import React from 'react';
import { CAREER_PATHWAYS_BSB40520, CAREER_PATHWAYS_BSB50820, QUALIFICATIONS } from '../constants';
import SEO from './SEO';
import { TrendingUp, Briefcase, DollarSign, Users, ArrowUpRight, Target } from 'lucide-react';

interface CareerHubProps {
  courseCode: string;
}

const CareerHubView: React.FC<CareerHubProps> = ({ courseCode }) => {
  const activePath = courseCode === 'BSB50820' ? CAREER_PATHWAYS_BSB50820 : CAREER_PATHWAYS_BSB40520;
  const qual = QUALIFICATIONS.find(q => q.code === courseCode);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 animate-in fade-in duration-500">
      <SEO 
        title={`${courseCode} Career Outcomes & Salary Guide`} 
        description={`Market trajectory for graduates of ${courseCode}. Average salary bands and role progressions.`}
      />

      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 tracking-tight">Career Architecture</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto font-medium">
          Mapping the financial and professional ROI for the <span className="text-blue-600">{qual?.name}</span>.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-20">
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl shadow-slate-200/50">
          <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
            <DollarSign size={28} />
          </div>
          <h3 className="font-black text-xl text-gray-900 mb-3">Salary Band</h3>
          <p className="text-gray-600 leading-relaxed font-medium">
            Project Management Diploma holders average <strong className="text-emerald-700">{qual?.salary_range.low} — {qual?.salary_range.high}</strong> annually (2025 Data).
          </p>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl shadow-slate-200/50">
          <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
            <TrendingUp size={28} />
          </div>
          <h3 className="font-black text-xl text-gray-900 mb-3">Strategic ROI</h3>
          <p className="text-gray-600 leading-relaxed font-medium">
            The {courseCode} acts as an essential catalyst for moving from operational 'doing' to strategic 'leading'.
          </p>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl shadow-slate-200/50">
          <div className="w-14 h-14 bg-violet-50 text-violet-600 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
            <Users size={28} />
          </div>
          <h3 className="font-black text-xl text-gray-900 mb-3">Talent Density</h3>
          <p className="text-gray-600 leading-relaxed font-medium">
            Over 85% of Program Manager roles now require formal AQF Level 5 qualifications for procurement compliance.
          </p>
        </div>
      </div>

      {/* Target Personas Section */}
      <div className="mb-20">
        <h2 className="text-2xl font-black text-center mb-10 text-gray-900">Is this qualification for you?</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "The Accidental PM",
              desc: "You've been leading projects without the title. You need the paperwork to match your experience.",
              icon: "Briefcase"
            },
            {
              title: "The Career Climber",
              desc: "You are stuck in administration or trades. You want to move off the tools and into management.",
              icon: "TrendingUp"
            },
            {
              title: "The Industry Switcher",
              desc: "You want a transferable skill set that lets you pivot from Construction to Tech (or vice versa).",
              icon: "Target"
            }
          ].map((persona, i) => (
            <div key={i} className="bg-slate-50 border border-slate-200 p-6 rounded-2xl hover:border-blue-400 transition-colors">
               <div className="font-black text-slate-900 mb-2 flex items-center gap-2">
                 <div className="p-2 bg-white rounded-lg shadow-sm">
                   {persona.icon === 'Briefcase' && <Briefcase size={16} className="text-blue-600" />}
                   {persona.icon === 'TrendingUp' && <TrendingUp size={16} className="text-emerald-600" />}
                   {persona.icon === 'Target' && <Target size={16} className="text-violet-600" />}
                 </div>
                 {persona.title}
               </div>
               <p className="text-sm text-slate-600 leading-relaxed">{persona.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-[40px] shadow-2xl border border-gray-100 overflow-hidden mb-16">
        <div className="bg-slate-900 p-8 md:p-12 text-white flex flex-col md:flex-row justify-between items-end gap-6">
          <div>
            <h2 className="text-3xl font-black mb-3">Trajectory Mapping</h2>
            <p className="text-slate-400 font-medium">Current data based on 2025 Market Intelligence Dossier.</p>
          </div>
          <div className="bg-blue-600 px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-lg shadow-blue-900/40">
            Source: VET Intel Division
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-gray-100">
                <th className="p-8 font-black text-slate-400 text-[10px] uppercase tracking-[0.2em]">Target Tier</th>
                <th className="p-8 font-black text-slate-400 text-[10px] uppercase tracking-[0.2em]">Key Roles</th>
                <th className="p-8 font-black text-slate-400 text-[10px] uppercase tracking-[0.2em]">Salary Band (AUD)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {activePath.map((tier, idx) => (
                <tr key={idx} className="hover:bg-blue-50/20 transition-all group">
                  <td className="p-8">
                    <div className="font-black text-gray-900 text-xl group-hover:text-blue-600 transition-colors">{tier.level}</div>
                  </td>
                  <td className="p-8">
                    <div className="flex flex-wrap gap-2">
                      {Object.values(tier.roles).map((role, i) => (
                         <span key={i} className="bg-gray-100 text-gray-700 px-3 py-1.5 rounded-lg text-xs font-bold border border-gray-200">
                           {role}
                         </span>
                      ))}
                    </div>
                  </td>
                  <td className="p-8">
                    <div className="flex items-center gap-3">
                      <div className="font-black text-slate-900 text-lg bg-emerald-50 px-4 py-2 rounded-2xl border border-emerald-100">
                        {tier.salary_range.low} — {tier.salary_range.high}
                      </div>
                      <ArrowUpRight className="text-emerald-400 opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CareerHubView;