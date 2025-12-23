import React from 'react';
import { GraduationCap, Mail, ShieldCheck, MapPin, ArrowRight } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string) => void;
  onOpenFeedback: () => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenFeedback }) => {
  const currentYear = new Date().getFullYear();

  const LinkButton = ({ label, view }: { label: string, view: string }) => (
    <li>
      <button 
        onClick={() => onNavigate(view)} 
        className="hover:text-blue-400 transition-colors text-left flex items-center gap-1 group"
      >
        <span className="w-0 group-hover:w-2 transition-all overflow-hidden opacity-0 group-hover:opacity-100"><ArrowRight size={10} /></span>
        {label}
      </button>
    </li>
  );

  return (
    <footer className="bg-slate-950 text-white py-16 border-t border-slate-800 font-sans">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-5 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
             <div className="flex items-center gap-2 mb-6 text-white cursor-pointer" onClick={() => onNavigate('home')}>
                <GraduationCap className="text-blue-600" size={32} />
                <span className="font-bold text-xl tracking-tight">BSB Intelligence</span>
             </div>
             <p className="text-slate-400 text-sm leading-relaxed mb-6">
               The independent authority on Australian vocational leadership qualifications. We prioritize student outcomes over RTO marketing budgets.
             </p>
             <div className="flex flex-wrap gap-2">
               <span className="bg-slate-900 border border-slate-800 text-[10px] font-bold text-slate-500 px-2 py-1 rounded">V2.5.0-Stable</span>
               <span className="bg-slate-900 border border-slate-800 text-[10px] font-bold text-emerald-500 px-2 py-1 rounded flex items-center gap-1">
                 <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div> Live
               </span>
             </div>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-slate-500 mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-slate-300 font-medium">
              <LinkButton view="about" label="Overview" />
              <LinkButton view="mission" label="Our Mission" />
              <LinkButton view="team" label="The Team" />
              <LinkButton view="founder" label="Founder's Memo" />
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-slate-500 mb-6">Intelligence</h4>
            <ul className="space-y-4 text-sm text-slate-300 font-medium">
              <LinkButton view="home" label="Dashboard" />
              <LinkButton view="tribune" label="The Tribune (Blog)" />
              <LinkButton view="compare" label="Provider Matrix" />
              <LinkButton view="units" label="Curriculum Analysis" />
              <LinkButton view="career" label="Career Trajectory" />
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-slate-500 mb-6">Resources</h4>
            <ul className="space-y-4 text-sm text-slate-300 font-medium">
              <LinkButton view="states" label="State Funding Rules" />
              <LinkButton view="reviews" label="Unfiltered Reviews" />
              <LinkButton view="methodology" label="Scoring Algorithm" />
              <li>
                <button onClick={onOpenFeedback} className="hover:text-blue-400 transition-colors flex items-center gap-2">
                  Report Data Error <Mail size={12}/>
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-slate-500 mb-6">Legal Disclaimer</h4>
            <ul className="space-y-4 text-sm text-slate-300 font-medium mb-6">
              <LinkButton view="privacy" label="Privacy Policy" />
              <LinkButton view="terms" label="Terms of Service" />
              <LinkButton view="disclaimer" label="Disclaimer" />
              <LinkButton view="licensing" label="Licensing" />
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-600 font-medium">
          <p>&copy; {currentYear} BSB Intelligence. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5"><MapPin size={12} /> Sydney, Australia</span>
            <span className="flex items-center gap-1.5"><ShieldCheck size={12} /> SSL Secure Encrypted</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;