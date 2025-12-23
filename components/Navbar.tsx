import React, { useState } from 'react';
import { GraduationCap, Menu, X, ChevronDown, Check } from 'lucide-react';
import { QUALIFICATIONS } from '../constants';

interface NavbarProps {
  onNavigate: (view: string) => void;
  currentView: string;
  activeCourseCode: string;
  onCourseSwitch: (code: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentView, activeCourseCode, onCourseSwitch }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [courseMenuOpen, setCourseMenuOpen] = useState(false);

  const activeQual = QUALIFICATIONS.find(q => q.code === activeCourseCode);

  const NavLink = ({ view, label }: { view: string, label: string }) => (
    <button 
      onClick={() => {
        onNavigate(view);
        setMobileMenuOpen(false);
      }}
      className={`hover:text-blue-200 transition-colors text-left py-2 md:py-0 ${currentView === view ? 'text-blue-200 font-bold underline underline-offset-8 decoration-2' : ''}`}
    >
      {label}
    </button>
  );

  return (
    <nav className="bg-[#1a56db] text-white py-4 px-6 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 cursor-pointer z-50" onClick={() => onNavigate('home')}>
            <GraduationCap size={32} strokeWidth={2} />
            <span className="text-xl font-bold tracking-tight hidden lg:inline">BSB Intelligence</span>
            <span className="text-xl font-bold tracking-tight lg:hidden">BSB Intel</span>
          </div>

          {/* Qualification Switcher Pill */}
          <div className="relative">
            <button 
              onClick={() => setCourseMenuOpen(!courseMenuOpen)}
              className="bg-blue-800/50 hover:bg-blue-700/50 px-4 py-2 rounded-full border border-blue-400/30 flex items-center gap-2 text-xs font-bold transition-all"
            >
              <span className="bg-white text-blue-600 px-1.5 py-0.5 rounded text-[10px]">{activeCourseCode}</span>
              <span className="hidden sm:inline">{activeQual?.level}</span>
              <ChevronDown size={14} className={`transition-transform duration-300 ${courseMenuOpen ? 'rotate-180' : ''}`} />
            </button>

            {courseMenuOpen && (
              <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-xl shadow-2xl border border-gray-200 text-slate-900 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="p-3 bg-slate-50 border-b border-gray-100 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Select Intelligence Target</div>
                {QUALIFICATIONS.map(q => (
                  <button
                    key={q.code}
                    onClick={() => {
                      onCourseSwitch(q.code);
                      setCourseMenuOpen(false);
                    }}
                    className={`w-full p-4 text-left hover:bg-blue-50 transition-colors flex items-start gap-3 border-b last:border-0 border-gray-100 ${activeCourseCode === q.code ? 'bg-blue-50/50' : ''}`}
                  >
                    <div className={`mt-1 rounded-full p-1 ${activeCourseCode === q.code ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-300'}`}>
                      <Check size={12} />
                    </div>
                    <div>
                      <div className="font-bold text-sm">{q.code}</div>
                      <div className="text-xs text-gray-500 font-medium">{q.name}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <NavLink view="compare" label="Comparison Table" />
          <NavLink view="units" label="Curriculum" />
          <NavLink view="career" label="Career Path" />
          <NavLink view="tribune" label="The Tribune" />
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden z-50">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 hover:bg-white/10 rounded-lg">
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 bg-[#1a56db] z-40 flex flex-col pt-24 px-6 gap-4 text-lg font-medium md:hidden animate-in slide-in-from-right duration-200">
            <NavLink view="home" label="Intelligence Overview" />
            <NavLink view="compare" label="Comparison Table" />
            <NavLink view="units" label="Unit Breakdown" />
            <NavLink view="career" label="Career Trajectory" />
            <NavLink view="states" label="State Funding" />
            <NavLink view="tribune" label="The Tribune (Blog)" />
            <NavLink view="methodology" label="Our Methodology" />
            <div className="mt-auto pb-12 opacity-50 text-xs font-mono">
              SYSTEM_AUTH: STABLE<br/>
              SESSION_TOKEN: 0x82...20
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;