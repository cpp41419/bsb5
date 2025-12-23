import React from 'react';
import { Provider } from '../types';
import SEO from './SEO';
import { ArrowLeft, Star, Clock, Globe, Check, X, ShieldAlert, Award, ExternalLink, HelpCircle } from 'lucide-react';

interface ProviderDetailViewProps {
  provider: Provider;
  onBack: () => void;
}

const ProviderDetailView: React.FC<ProviderDetailViewProps> = ({ provider, onBack }) => {
  const discountPercent = provider.price_standard > provider.price_current 
    ? Math.round(((provider.price_standard - provider.price_current) / provider.price_standard) * 100) 
    : 0;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": `${provider.name} - ${provider.course_name}`,
    "courseCode": provider.course_code,
    "description": provider.description || `BSB40520 Certificate IV delivered by ${provider.name}.`,
    "provider": {
      "@type": "Organization",
      "name": provider.name,
      "sameAs": provider.website_url
    },
    "offers": {
      "@type": "Offer",
      "category": "Education",
      "priceCurrency": "AUD",
      "price": provider.price_current,
      "validThrough": provider.discount_valid_until,
      "availability": "https://schema.org/InStock"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": provider.review_avg,
      "reviewCount": provider.review_count,
      "bestRating": "5",
      "worstRating": "1"
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SEO 
        title={`${provider.name} Reviews & Price`}
        description={`Review of ${provider.name}'s BSB40520 course. Price: $${provider.price_current}. Rating: ${provider.review_avg}/5.`}
        canonical={`https://bsb40520compare.com.au/provider/${provider.provider_id}`}
        schema={schema}
        type="product"
      />

      <div className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-2">
          <button 
            onClick={onBack}
            className="flex items-center gap-1 text-gray-500 hover:text-[#1a56db] font-medium transition-colors"
          >
            <ArrowLeft size={18} /> Back to Comparison
          </button>
          <span className="text-gray-300">|</span>
          <span className="text-gray-900 font-semibold truncate">{provider.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-200">
              <div className="flex flex-col md:flex-row gap-6 items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h1 className="text-3xl font-bold text-gray-900">{provider.name}</h1>
                    {provider.red_flag_count === 0 && (
                      <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded flex items-center gap-1">
                        <Award size={12} /> Verified RTO
                      </span>
                    )}
                  </div>
                  <p className="text-lg text-gray-600 font-medium mb-1">{provider.course_name}</p>
                  <p className="text-sm text-gray-400 font-mono">{provider.course_code}</p>
                </div>
                <div className="flex items-center gap-4 bg-gray-50 px-4 py-3 rounded-xl border border-gray-100">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gray-900 leading-none">{provider.review_avg}</div>
                    <div className="flex text-yellow-400 text-sm justify-center mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={12} fill={i < Math.floor(provider.review_avg) ? "currentColor" : "none"} />
                      ))}
                    </div>
                  </div>
                  <div className="w-px h-10 bg-gray-300"></div>
                  <div className="text-sm text-gray-500 leading-tight">
                    <strong className="block text-gray-900">{provider.review_count}</strong> Verified<br/>Reviews
                  </div>
                </div>
              </div>
              {provider.description && (
                <div className="mt-6 text-gray-700 leading-relaxed border-t border-gray-100 pt-6">
                  {provider.description}
                </div>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-green-100">
                <h3 className="font-bold text-green-700 flex items-center gap-2 mb-4">
                  <Check size={20} className="bg-green-100 p-0.5 rounded-full" /> The Good
                </h3>
                <ul className="space-y-3">
                  {provider.pros?.map((pro, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                      <Check size={16} className="text-green-500 mt-0.5 shrink-0" />
                      {pro}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-red-100">
                <h3 className="font-bold text-red-700 flex items-center gap-2 mb-4">
                   <X size={20} className="bg-red-100 p-0.5 rounded-full" /> The Bad
                </h3>
                <ul className="space-y-3">
                  {provider.cons?.map((con, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                      <X size={16} className="text-red-500 mt-0.5 shrink-0" />
                      {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {provider.red_flag_count && provider.red_flag_count > 0 ? (
               <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <ShieldAlert className="text-red-600" />
                    <h3 className="font-bold text-lg text-red-800">Risk Analysis: High Caution</h3>
                  </div>
                  <p className="text-red-700 mb-4">
                    This provider has triggered <strong>{provider.red_flag_count}</strong> flags. Ask about assessment methods before enrolling.
                  </p>
               </div>
            ) : null}
          </div>

          <div className="lg:col-span-1">
             <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 sticky top-24">
                <div className="mb-6">
                   <p className="text-sm text-gray-500 font-medium mb-1">Total Course Fee</p>
                   <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-black text-gray-900">${provider.price_current.toLocaleString()}</span>
                      {provider.price_standard > provider.price_current && (
                        <span className="text-lg text-gray-400 line-through">${provider.price_standard.toLocaleString()}</span>
                      )}
                   </div>
                   {discountPercent > 0 && (
                      <div className="mt-2 inline-flex items-center text-xs font-bold text-green-700 bg-green-100 px-2 py-1 rounded">
                         Save {discountPercent}% • Ends {provider.discount_valid_until}
                      </div>
                   )}
                </div>

                <a 
                  href={provider.website_url || "#"} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block w-full bg-[#1a56db] hover:bg-blue-700 text-white font-bold text-center py-4 rounded-xl transition-all shadow-lg hover:shadow-blue-900/20 mb-4 flex items-center justify-center gap-2"
                >
                  Visit Provider Website <ExternalLink size={18} />
                </a>
                
                <div className="space-y-4 border-t border-gray-100 pt-6">
                   <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2 text-gray-600 text-sm"><Clock size={16} /> Duration</div>
                      <span className="font-bold text-gray-900">{provider.duration_months} Months</span>
                   </div>
                   <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2 text-gray-600 text-sm"><Globe size={16} /> Mode</div>
                      <span className="font-bold text-gray-900">{provider.delivery_mode}</span>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProviderDetailView;