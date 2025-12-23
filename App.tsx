import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import CompareView from './components/CompareView';
import MethodologyView from './components/MethodologyView';
import StatesView from './components/StatesView';
import ReviewsView from './components/ReviewsView';
import FeedbackModule from './components/FeedbackModule';
import ProviderDetailView from './components/ProviderDetailView';
import CareerHubView from './components/CareerHubView';
import UnitBreakdownView from './components/UnitBreakdownView';
import GeminiAdvisor from './components/GeminiAdvisor';
import PrivacyView from './components/PrivacyView';
import TermsView from './components/TermsView';
import DisclaimerView from './components/DisclaimerView';
import LicensingView from './components/LicensingView';
import AboutView from './components/AboutView';
import TribuneView from './components/TribuneView';
import { PROVIDERS, QUALIFICATIONS } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState('home');
  const [activeCourseCode, setActiveCourseCode] = useState('BSB50820'); // Default to high-signal Diploma
  const [selectedProviderId, setSelectedProviderId] = useState<string | null>(null);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  // Auto-scroll on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView, activeCourseCode]);

  const handleNavigate = (view: string, providerId?: string) => {
    setCurrentView(view);
    if (providerId) {
      setSelectedProviderId(providerId);
    }
  };

  const handleCourseSwitch = (code: string) => {
    setActiveCourseCode(code);
    setCurrentView('home');
  };

  const activeQualification = QUALIFICATIONS.find(q => q.code === activeCourseCode) || QUALIFICATIONS[0];

  const renderView = () => {
    if (currentView === 'provider' && selectedProviderId) {
      const provider = PROVIDERS.find(p => p.provider_id === selectedProviderId);
      if (provider) {
        return <ProviderDetailView provider={provider} onBack={() => handleNavigate('compare')} />;
      }
    }

    switch(currentView) {
      case 'compare':
        return (
          <CompareView 
            courseCode={activeCourseCode} 
            onOpenFeedback={() => setIsFeedbackOpen(true)} 
            onViewProvider={(id) => handleNavigate('provider', id)} 
          />
        );
      case 'states':
        return <StatesView />;
      case 'reviews':
        return <ReviewsView />;
      case 'career':
        return <CareerHubView courseCode={activeCourseCode} />;
      case 'units':
        return <UnitBreakdownView courseCode={activeCourseCode} />;
      case 'methodology':
        return <MethodologyView />;
      case 'privacy':
        return <PrivacyView />;
      case 'terms':
        return <TermsView />;
      case 'disclaimer':
        return <DisclaimerView />;
      case 'licensing':
        return <LicensingView />;
      case 'tribune':
        return <TribuneView />;
      case 'about':
      case 'mission':
      case 'team':
      case 'founder':
        return <AboutView section={currentView as any} onNavigate={handleNavigate} />;
      case 'home':
      default:
        return (
          <HomeView 
            courseCode={activeCourseCode} 
            qualification={activeQualification}
            onNavigate={handleNavigate} 
            onOpenFeedback={() => setIsFeedbackOpen(true)} 
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-slate-900 flex flex-col">
      <Navbar 
        onNavigate={(view) => handleNavigate(view)} 
        currentView={currentView} 
        activeCourseCode={activeCourseCode}
        onCourseSwitch={handleCourseSwitch}
      />
      
      <main className="flex-grow">
        {/* Intelligence Overlay Header */}
        {currentView === 'home' && (
          <div className="bg-slate-950 text-white py-2 px-6 border-b border-slate-800 text-[10px] uppercase tracking-[0.2em] font-bold flex justify-center gap-6">
            <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div> System Status: Analysis Active</span>
            <span className="opacity-50">Qualification Target: {activeCourseCode}</span>
            <span className="opacity-50">Intelligence Node: V2.5.0-Flash</span>
          </div>
        )}

        {renderView()}
      </main>

      <GeminiAdvisor activeCourse={activeQualification} />

      <FeedbackModule 
        isOpen={isFeedbackOpen} 
        onClose={() => setIsFeedbackOpen(false)}
        source={currentView.charAt(0).toUpperCase() + currentView.slice(1)} 
      />

      <Footer 
        onNavigate={handleNavigate}
        onOpenFeedback={() => setIsFeedbackOpen(true)}
      />
    </div>
  );
};

export default App;