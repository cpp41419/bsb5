import React from 'react';
import { MOCK_REVIEWS } from '../constants';
import SEO from './SEO';
import { MessageSquare, Star, User, Calendar, Tag } from 'lucide-react';

const ReviewsView: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 animate-in fade-in duration-500">
      <SEO 
        title="Unfiltered BSB40520 Student Reviews | 2025" 
        description="Read anonymous, verified reviews from real students. We don't delete negative feedback."
        canonical="https://bsb40520compare.com.au/reviews"
      />

      <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6 border-b border-gray-200 pb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Unfiltered Student Reviews</h1>
          <p className="text-gray-600 max-w-xl">
            Real feedback from verified students. We prioritize honesty over marketing. 
            If a provider has slow marking or bad support, you'll read about it here.
          </p>
        </div>
        <div className="bg-blue-50 px-6 py-4 rounded-xl border border-blue-100 text-center">
           <div className="text-3xl font-black text-blue-600">{MOCK_REVIEWS.length}</div>
           <div className="text-xs font-bold text-blue-400 uppercase tracking-wider">Verified Reviews</div>
        </div>
      </div>

      <div className="grid gap-6">
        {MOCK_REVIEWS.map((review) => (
          <div key={review.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 hover:border-blue-300 transition-all">
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-lg text-gray-900">{review.provider_name}</h3>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill={i < review.rating ? "currentColor" : "none"} />
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <User size={14} />
                  <span>{review.author}</span>
                  <span className="text-gray-300">•</span>
                  <span className="bg-gray-100 px-2 py-0.5 rounded text-xs text-gray-600">{review.role}</span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-gray-400">
                <Calendar size={14} />
                {review.date}
              </div>
            </div>

            <p className="text-gray-700 leading-relaxed mb-4">
              "{review.text}"
            </p>

            <div className="flex gap-2">
              {review.tags.map(tag => (
                <span key={tag} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-50 text-slate-600 text-xs font-medium border border-slate-100">
                  <Tag size={10} /> {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-12 p-8 bg-gray-50 rounded-2xl text-center border border-gray-200 border-dashed">
        <MessageSquare className="mx-auto text-gray-400 mb-4" size={32} />
        <h3 className="font-bold text-gray-900 mb-2">Have you studied BSB40520?</h3>
        <p className="text-gray-500 text-sm mb-6 max-w-md mx-auto">
          Help future leaders avoid bad courses. Submit your anonymous review today.
        </p>
        <button className="bg-slate-900 text-white px-6 py-3 rounded-lg font-bold text-sm hover:bg-slate-800 transition-colors">
          Write a Review
        </button>
      </div>
    </div>
  );
};

export default ReviewsView;