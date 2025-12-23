import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Sparkles, Send, X, BrainCircuit, Target, Briefcase, ChevronRight, FileText, Lock } from 'lucide-react';
import { Qualification } from '../types';

interface GeminiAdvisorProps {
  activeCourse: Qualification;
}

const GeminiAdvisor: React.FC<GeminiAdvisorProps> = ({ activeCourse }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentRole, setCurrentRole] = useState('');
  const [targetGoal, setTargetGoal] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [thinkingStep, setThinkingStep] = useState(0);
  const [response, setResponse] = useState('');

  const thinkingMessages = [
    `Analyzing ${activeCourse.code} Competency Framework...`,
    "Scanning 2025 Industry Salary Benchmarks...",
    "Calculating Skill Gap vs. AQF Standards...",
    "Mapping Transferable Senior-Level Assets...",
    "Formulating Strategic Wedge Strategy..."
  ];

  useEffect(() => {
    let interval: any;
    if (isLoading) {
      setThinkingStep(0);
      interval = setInterval(() => {
        setThinkingStep(prev => (prev + 1) % thinkingMessages.length);
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [isLoading, activeCourse]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentRole.trim() || !targetGoal.trim()) return;

    setIsLoading(true);
    setResponse('');

    const prompt = `
      STRATEGY TARGET: BSB Intelligence Mission Control.
      USER_CONTEXT: Current: "${currentRole}" -> Target: "${targetGoal}".
      QUALIFICATION: ${activeCourse.name} (${activeCourse.code} - ${activeCourse.level}).
      
      TASK: Generate a high-fidelity "Career Intelligence Dossier".
      
      CORE STRATEGY (The Wedge):
      - Emphasize that AQF-accredited status is a non-negotiable requirement for high-value procurement/corporate roles.
      - Contrast this against "quick-fix" micro-credentials or unaccredited bootcamps.
      - Reveal the reality of salary bands for this level (${activeCourse.salary_range.low} - ${activeCourse.salary_range.high}).
      - Provide a "Gap Map" of 3 units that are critical for this specific transition.
      
      TONE: Analytical, blunt, high-value, professional. No fluff.
      FORMAT: Clean Markdown.
    `;

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const result = await ai.models.generateContent({
        model: "gemini-3-pro-preview",
        contents: prompt,
        config: {
          thinkingConfig: { thinkingBudget: 32768 }
        }
      });
      setResponse(result.text || "Intelligence feed interrupted.");
    } catch (error) {
      console.error(error);
      setResponse("System Error: Unable to establish intelligence link. Verify API Key configuration.");
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setResponse('');
    setCurrentRole('');
    setTargetGoal('');
  };

  return (
    <>
      {/* Trigger Pill */}
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="fixed bottom-8 right-8 z-50 group flex items-center gap-4 bg-slate-950 text-white pl-5 pr-8 py-4 rounded-3xl shadow-[0_25px_50px_rgba(0,0,0,0.5)] border border-slate-800 hover:border-blue-500 transition-all duration-500 hover:scale-110 active:scale-95 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-transparent to-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="bg-blue-600 p-2.5 rounded-2xl relative shadow-lg shadow-blue-900/40">
            <BrainCircuit size={24} className="text-white" />
            <span className="absolute -top-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-blue-500"></span>
            </span>
          </div>
          <div className="text-left">
            <div className="text-[10px] uppercase tracking-[0.3em] text-slate-500 font-black mb-0.5">VET Intelligence</div>
            <div className="font-black text-sm leading-none tracking-tight">Generate Strategy</div>
          </div>
        </button>
      )}

      {/* Console Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-2xl" onClick={() => setIsOpen(false)} />

          <div className="relative w-full max-w-2xl bg-slate-900 rounded-[40px] shadow-2xl border border-white/5 overflow-hidden flex flex-col max-h-[85vh] animate-in zoom-in-95 duration-500">
            
            {/* Header */}
            <div className="bg-slate-950 p-6 border-b border-white/5 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-600/10 rounded-2xl border border-blue-500/20">
                  <BrainCircuit size={24} className="text-blue-400" />
                </div>
                <div>
                  <h3 className="font-black text-white text-xl tracking-tight">Career Intelligence Console</h3>
                  <div className="flex items-center gap-2 text-[10px] font-black text-blue-400 uppercase tracking-[0.2em]">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    Targeting: {activeCourse.code}
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-slate-500 hover:text-white hover:bg-white/5 p-3 rounded-2xl transition-all">
                <X size={24} />
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto custom-scrollbar relative p-8">
              
              {!response && !isLoading && (
                <div className="animate-in slide-in-from-bottom-4 duration-500">
                  <div className="text-center mb-10">
                    <h4 className="text-3xl font-black text-white mb-4 tracking-tight">Define Mission Parameters</h4>
                    <p className="text-slate-400 font-medium">Input your current position and target destination to generate a strategic AQF Level {activeCourse.level.slice(-1)} roadmap.</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="space-y-6">
                      <div className="relative">
                        <label className="flex items-center gap-2 text-[10px] font-black text-blue-400 mb-3 uppercase tracking-[0.3em]">
                          <Briefcase size={14} /> Origin Point (Current Role)
                        </label>
                        <input
                          type="text"
                          value={currentRole}
                          onChange={(e) => setCurrentRole(e.target.value)}
                          placeholder="e.g. Project Admin / Team Leader"
                          className="w-full bg-slate-950 border border-white/10 rounded-2xl p-5 text-white placeholder-slate-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all font-bold"
                          autoFocus
                        />
                      </div>

                      <div className="relative">
                        <label className="flex items-center gap-2 text-[10px] font-black text-emerald-400 mb-3 uppercase tracking-[0.3em]">
                          <Target size={14} /> Objective (Target Role)
                        </label>
                        <input
                          type="text"
                          value={targetGoal}
                          onChange={(e) => setTargetGoal(e.target.value)}
                          placeholder="e.g. Program Manager / Head of Projects"
                          className="w-full bg-slate-950 border border-white/10 rounded-2xl p-5 text-white placeholder-slate-600 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all font-bold"
                        />
                      </div>
                    </div>

                    <button 
                      type="submit"
                      disabled={!currentRole.trim() || !targetGoal.trim()}
                      className="w-full bg-white text-slate-950 font-black py-5 rounded-3xl shadow-2xl hover:bg-blue-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3 text-lg"
                    >
                      <Sparkles size={24} className="text-blue-600" /> Initialize Dossier
                    </button>
                  </form>
                </div>
              )}

              {isLoading && (
                <div className="absolute inset-0 bg-slate-900 z-20 flex flex-col items-center justify-center p-8 text-center animate-pulse">
                  <div className="relative mb-10">
                    <div className="absolute inset-0 bg-blue-500 blur-3xl opacity-20 animate-pulse"></div>
                    <BrainCircuit size={80} className="text-blue-400 relative z-10" />
                  </div>
                  <h4 className="text-2xl font-black text-white mb-4 tracking-tight">Decrypting Market Data...</h4>
                  <div className="h-10 overflow-hidden relative w-full">
                    {thinkingMessages.map((msg, idx) => (
                      <p 
                        key={idx}
                        className={`text-slate-500 font-bold text-sm transition-all duration-700 absolute w-full left-0 ${
                          idx === thinkingStep ? 'top-0 opacity-100' : 'top-10 opacity-0'
                        }`}
                      >
                        {msg}
                      </p>
                    ))}
                  </div>
                  <div className="mt-12 w-64 h-1.5 bg-slate-950 rounded-full overflow-hidden border border-white/5">
                    <div className="h-full bg-blue-500 animate-[loading_2s_ease-in-out_infinite] w-1/3 rounded-full"></div>
                  </div>
                </div>
              )}

              {response && (
                <div className="animate-in slide-in-from-bottom-8 duration-700">
                  <div className="flex items-center justify-between mb-8">
                    <h4 className="text-2xl font-black text-white flex items-center gap-3 tracking-tight">
                      <FileText className="text-blue-400" /> Strategic Dossier
                    </h4>
                    <span className="text-[10px] font-black text-emerald-400 border border-emerald-400/30 bg-emerald-400/5 px-3 py-1.5 rounded-full uppercase tracking-widest">
                      Final Report
                    </span>
                  </div>

                  <div className="prose prose-invert prose-blue max-w-none text-slate-300 font-medium leading-relaxed">
                    <div className="bg-slate-950/50 p-8 rounded-[32px] border border-white/5 whitespace-pre-wrap">
                      {response}
                    </div>
                  </div>

                  <div className="mt-10 pt-8 border-t border-white/5 flex justify-end">
                    <button onClick={reset} className="bg-white/5 hover:bg-white/10 text-white px-8 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all border border-white/5 flex items-center gap-2">
                      New Session <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              )}

            </div>
            
            <div className="bg-slate-950 p-4 border-t border-white/5 text-center">
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.4em] flex items-center justify-center gap-3">
                <Lock size={12} /> Privacy Secure • Gemini 3 Pro Node
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default GeminiAdvisor;