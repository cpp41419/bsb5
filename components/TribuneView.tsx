import React, { useState } from 'react';
import SEO from './SEO';
import { BLOG_POSTS } from '../constants';
import { BlogPost } from '../types';
import { ArrowLeft, Clock, Calendar, User, Newspaper, ChevronRight, Hash, Bookmark } from 'lucide-react';

const TribuneView: React.FC = () => {
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);

  const selectedPost = BLOG_POSTS.find(p => p.id === selectedPostId);

  if (selectedPost) {
    return (
      <div className="min-h-screen bg-white animate-in slide-in-from-right duration-500">
        <SEO 
          title={`${selectedPost.title} | The Tribune`}
          description={selectedPost.excerpt}
          type="article"
        />
        
        {/* Article Header */}
        <div className="max-w-3xl mx-auto px-6 py-12">
           <button 
             onClick={() => setSelectedPostId(null)}
             className="group flex items-center gap-2 text-slate-500 hover:text-slate-900 font-bold text-sm mb-8 transition-colors"
           >
             <div className="bg-slate-100 p-2 rounded-full group-hover:bg-slate-200 transition-colors">
               <ArrowLeft size={16} />
             </div>
             Back to Intelligence Feed
           </button>

           <div className="mb-8">
             <div className="flex items-center gap-3 mb-6">
                <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm">
                  {selectedPost.category}
                </span>
                <span className="text-slate-400 text-xs font-bold flex items-center gap-1">
                  <Clock size={12} /> {selectedPost.readTime}
                </span>
             </div>
             
             <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight mb-6">
               {selectedPost.title}
             </h1>
             
             <p className="text-xl text-slate-500 leading-relaxed font-medium border-l-4 border-blue-500 pl-6 py-2">
               {selectedPost.excerpt}
             </p>
           </div>

           <div className="flex items-center gap-4 border-y border-gray-100 py-6 mb-10">
              <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center text-slate-500">
                 <User size={24} />
              </div>
              <div>
                 <div className="font-black text-slate-900 text-sm">{selectedPost.author}</div>
                 <div className="text-slate-500 text-xs font-bold uppercase tracking-wide">{selectedPost.role}</div>
              </div>
              <div className="ml-auto text-slate-400 text-xs font-bold flex items-center gap-2">
                 <Calendar size={14} /> {selectedPost.date}
              </div>
           </div>

           {/* Article Content */}
           <div className="prose prose-slate prose-lg max-w-none text-slate-700 leading-relaxed">
             {selectedPost.content.map((paragraph, index) => (
               <p key={index} className="mb-6 first:drop-cap">
                 {paragraph.startsWith('**') ? (
                   <span className="font-bold text-slate-900 block mt-8 mb-4 text-xl">{paragraph.replace(/\*\*/g, '')}</span>
                 ) : (
                    paragraph
                 )}
               </p>
             ))}
           </div>

           {/* Footer of Article */}
           <div className="mt-16 p-8 bg-slate-50 rounded-3xl border border-gray-200">
              <h3 className="font-black text-slate-900 mb-2">About The Tribune</h3>
              <p className="text-sm text-slate-600">
                The Tribune is the investigative arm of BSB Intelligence. We don't reprint press releases; we analyze the data regulators and providers would prefer stayed hidden.
              </p>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20 animate-in fade-in duration-500">
      <SEO 
        title="The Tribune | VET Sector Intelligence"
        description="Unfiltered analysis of the Australian vocational education sector. Regulation updates, salary trends, and industry warnings."
      />

      {/* Hero Section */}
      <div className="bg-slate-950 text-white pt-20 pb-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600 rounded-full blur-[150px] opacity-20 -mr-20 -mt-20"></div>
        <div className="max-w-6xl mx-auto relative z-10">
           <div className="flex items-center gap-3 mb-6 opacity-80">
              <Newspaper size={20} className="text-blue-400" />
              <span className="text-xs font-black uppercase tracking-[0.3em] text-blue-200">BSB Intelligence Division</span>
           </div>
           <h1 className="text-5xl md:text-7xl font-black mb-8 tracking-tight">The Tribune</h1>
           <p className="text-xl md:text-2xl text-slate-400 max-w-2xl leading-relaxed">
             Field notes from the front lines of Australian vocational education. <span className="text-white font-bold">No press releases. Just intel.</span>
           </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 -mt-16 relative z-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
           {BLOG_POSTS.map((post) => (
             <article 
               key={post.id}
               onClick={() => setSelectedPostId(post.id)}
               className="bg-white rounded-[2rem] p-8 shadow-xl shadow-slate-200/50 border border-gray-100 hover:border-blue-300 hover:shadow-2xl transition-all cursor-pointer group flex flex-col h-full"
             >
               <div className="mb-6 flex justify-between items-start">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                    post.category === 'Regulation' ? 'bg-red-50 text-red-600 border-red-100' :
                    post.category === 'Career' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                    'bg-blue-50 text-blue-600 border-blue-100'
                  }`}>
                    {post.category}
                  </span>
                  <span className="text-slate-300 group-hover:text-blue-500 transition-colors">
                    <Bookmark size={20} />
                  </span>
               </div>
               
               <h2 className="text-2xl font-black text-slate-900 mb-4 leading-tight group-hover:text-blue-600 transition-colors">
                 {post.title}
               </h2>
               
               <p className="text-slate-600 mb-8 line-clamp-3 text-sm leading-relaxed flex-grow font-medium">
                 {post.excerpt}
               </p>

               <div className="flex items-center justify-between border-t border-gray-100 pt-6 mt-auto">
                  <div className="flex items-center gap-3">
                     <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                        <User size={14} />
                     </div>
                     <div className="text-xs">
                        <div className="font-bold text-slate-900">{post.author}</div>
                        <div className="text-slate-400">{post.date}</div>
                     </div>
                  </div>
                  <div className="bg-slate-50 p-2 rounded-full text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <ChevronRight size={16} />
                  </div>
               </div>
             </article>
           ))}
        </div>

        {/* Newsletter / Alert Box */}
        <div className="mt-20 bg-slate-900 rounded-[2rem] p-8 md:p-12 text-center relative overflow-hidden">
           <div className="relative z-10">
              <Hash className="text-blue-500 mx-auto mb-6" size={40} />
              <h3 className="text-3xl font-black text-white mb-4">Don't miss the next regulatory shift.</h3>
              <p className="text-slate-400 max-w-xl mx-auto mb-8">
                When ASQA changes the rules, we read the fine print so you don't have to. Join 2,500+ industry leaders receiving our briefing.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto">
                 <input type="email" placeholder="Work email address" className="bg-white/10 border border-white/10 text-white placeholder-slate-500 px-6 py-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 w-full font-bold" />
                 <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-500 transition-colors whitespace-nowrap">
                   Get Briefing
                 </button>
              </div>
           </div>
           {/* Background Decoration */}
           <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
              <div className="absolute top-10 left-10 w-32 h-32 bg-blue-500 rounded-full blur-[60px]"></div>
              <div className="absolute bottom-10 right-10 w-48 h-48 bg-emerald-500 rounded-full blur-[80px]"></div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default TribuneView;