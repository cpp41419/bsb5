import React from 'react';
import { Provider } from '../types';
import { Award, DollarSign, ThumbsUp, AlertTriangle, Tag, ArrowRight } from 'lucide-react';

interface SummaryTilesProps {
  bestMatch: Provider | null;
  lowestPrice: Provider | null;
  highestRated: Provider | null;
  lowestRated: Provider | null;
  bestDeal: Provider | null;
}

const SummaryTiles: React.FC<SummaryTilesProps> = ({
  bestMatch,
  lowestPrice,
  highestRated,
  lowestRated,
  bestDeal
}) => {
  const Tile = ({ 
    icon: Icon, 
    title, 
    provider, 
    highlight, 
    subtext, 
    colorClass, // e.g. bg-blue-600
    bgClass, // e.g. bg-blue-50
    actionLabel = "View details"
  }: any) => {
    if (!provider) return null;
    
    // Derive text color for icon from the solid color class (bg-blue-600 -> text-blue-600)
    const iconColorClass = colorClass.replace('bg-', 'text-');
    
    return (
      <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all flex flex-col h-full relative overflow-hidden group">
        {/* Top accent border */}
        <div className={`absolute top-0 left-0 w-full h-1 ${colorClass}`}></div>
        
        <div className="flex items-start justify-between mb-4">
          <div className={`p-2 rounded-lg ${bgClass}`}>
            <Icon size={20} className={iconColorClass} />
          </div>
          {/* Solid Colored Identifier Badge - High Contrast */}
          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-white shadow-sm ${colorClass}`}>
            {title}
          </span>
        </div>
        
        <div className="flex-1">
          <h3 className="font-bold text-gray-900 text-lg leading-tight mb-1 line-clamp-1">
            {provider.name}
          </h3>
          <p className="text-sm text-gray-500 mb-3">{provider.course_name}</p>
          
          <div className="mb-3">
            <p className="text-2xl font-bold text-gray-900 tracking-tight">{highlight}</p>
            <p className="text-xs text-gray-600 mt-1 font-medium">{subtext}</p>
          </div>
        </div>

        <button className={`mt-auto w-full py-2.5 rounded-lg text-sm font-bold border transition-all flex items-center justify-center gap-1 group-hover:gap-2 shadow-sm
          ${title === 'Lowest Rated' 
            ? 'bg-white border-red-100 text-red-600 hover:bg-red-50' 
            : 'bg-white border-blue-100 text-[#1a56db] hover:bg-[#1a56db] hover:text-white hover:border-[#1a56db]'}`}>
          {actionLabel} <ArrowRight size={14} />
        </button>
      </div>
    );
  };

  const bestDealDiscount = bestDeal 
    ? Math.round(((bestDeal.price_standard - bestDeal.price_current) / bestDeal.price_standard) * 100)
    : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
      <Tile
        icon={Award}
        title="Best Overall"
        provider={bestMatch}
        highlight={`$${bestMatch?.price_current.toLocaleString()}`}
        subtext="Top Score: Price + Reviews"
        colorClass="bg-blue-600"
        bgClass="bg-blue-50"
      />
      
      <Tile
        icon={DollarSign}
        title="Lowest Price"
        provider={lowestPrice}
        highlight={`$${lowestPrice?.price_current.toLocaleString()}`}
        subtext="Online Domestic Standard"
        colorClass="bg-emerald-600"
        bgClass="bg-emerald-50"
      />
      
      <Tile
        icon={ThumbsUp}
        title="Highest Rated"
        provider={highestRated}
        highlight={`${highestRated?.review_avg}/5.0`}
        subtext={`${highestRated?.review_count} verified students`}
        colorClass="bg-violet-600"
        bgClass="bg-violet-50"
        actionLabel="Read reviews"
      />
      
      {lowestRated && (
        <Tile
          icon={AlertTriangle}
          title="Lowest Rated"
          provider={lowestRated}
          highlight={`${lowestRated?.review_avg}/5.0`}
          subtext={`Avoid (based on ${lowestRated?.review_count} reviews)`}
          colorClass="bg-red-500"
          bgClass="bg-red-50"
          actionLabel="Why so low?"
        />
      )}
      
      {bestDeal && (
        <Tile
          icon={Tag}
          title="Best Deal"
          provider={bestDeal}
          highlight={`Save ${bestDealDiscount}%`}
          subtext={`Ends ${bestDeal?.discount_valid_until}`}
          colorClass="bg-orange-500"
          bgClass="bg-orange-50"
          actionLabel="Claim offer"
        />
      )}
    </div>
  );
};

export default SummaryTiles;