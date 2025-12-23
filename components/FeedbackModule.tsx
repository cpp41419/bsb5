import React, { useState } from 'react';
import { Star, MessageSquare, Send, X } from 'lucide-react';

interface FeedbackModuleProps {
  isOpen: boolean;
  onClose: () => void;
  source: string;
}

const FeedbackModule: React.FC<FeedbackModuleProps> = ({ isOpen, onClose, source }) => {
  const [rating, setRating] = useState<number>(0);
  const [hoveredRating, setHoveredRating] = useState<number>(0);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct payload with source context and timestamp
    const payload = { 
      rating, 
      comment, 
      source,
      timestamp: new Date().toISOString(),
    };
    
    // Simulate POST to endpoint (e.g., /api/feedback)
    console.log("Feedback submitted:", payload);
    
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setRating(0);
      setComment('');
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden relative transform transition-all">
        
        {/* Header */}
        <div className="bg-[#1a56db] p-4 flex justify-between items-center text-white">
          <div className="flex items-center gap-2">
            <MessageSquare size={20} />
            <h3 className="font-semibold">Help us improve</h3>
          </div>
          <button onClick={onClose} className="hover:bg-white/20 p-1 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-3 animate-in zoom-in duration-300">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
              <Send size={32} />
            </div>
            <h4 className="text-xl font-bold text-gray-900">Thank You!</h4>
            <p className="text-gray-600">Your feedback helps improve the BSB40520 guide for everyone.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                How useful are these {source} results?
              </label>
              <div className="flex gap-2 justify-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoveredRating(star)}
                    onMouseLeave={() => setHoveredRating(0)}
                    className="p-1 focus:outline-none transition-transform hover:scale-110"
                  >
                    <Star
                      size={32}
                      className={`${
                        star <= (hoveredRating || rating)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      } transition-colors`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-2">
                Any missing features or inaccurate info?
              </label>
              <textarea
                id="comment"
                rows={3}
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#1a56db] focus:border-[#1a56db] outline-none resize-none text-sm"
                placeholder="I was looking for..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={rating === 0}
              className="w-full bg-[#1a56db] text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              Submit Feedback
            </button>
            
            <p className="text-xs text-gray-400 text-center">
              Context: {source} View
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default FeedbackModule;