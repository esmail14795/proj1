
import React, { useState, useEffect } from 'react';
import { Palette, Play, Sparkles, Image as ImageIcon, Video, Layers, ChevronRight, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { checkApiKey, openApiKeySelector } from './services/geminiService';
import { AppTab } from './types';
import LogoDesigner from './components/LogoDesigner';
import VideoLab from './components/VideoLab';
import ImageSuite from './components/ImageSuite';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>('logo-designer');
  const [isKeySelected, setIsKeySelected] = useState<boolean>(false);
  const [checkingKey, setCheckingKey] = useState<boolean>(true);

  useEffect(() => {
    const verifyKey = async () => {
      try {
        const hasKey = await checkApiKey();
        setIsKeySelected(hasKey);
      } catch (e) {
        console.error("Error checking API key", e);
      } finally {
        setCheckingKey(false);
      }
    };
    verifyKey();
  }, []);

  const handleSelectKey = async () => {
    await openApiKeySelector();
    // Proceed immediately to avoid race condition
    setIsKeySelected(true);
  };

  if (checkingKey) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a]">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
      </div>
    );
  }

  if (!isKeySelected) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] p-4 text-center">
        <div className="max-w-md w-full glass p-8 rounded-3xl space-y-6">
          <div className="w-20 h-20 bg-indigo-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-10 h-10 text-indigo-400" />
          </div>
          <h1 className="text-3xl font-bold">BrandMotion AI</h1>
          <p className="text-gray-400">
            Welcome to the creative suite. To access Gemini 3 Pro Image and Veo Video models, please select your paid API key.
          </p>
          <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4 text-sm text-yellow-200 text-left">
            Note: These advanced models require a billing-enabled Google Cloud project. 
            <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" className="underline ml-1 text-indigo-400">Read more</a>.
          </div>
          <button
            onClick={handleSelectKey}
            className="w-full bg-indigo-600 hover:bg-indigo-700 transition-colors py-4 rounded-xl font-semibold flex items-center justify-center gap-2"
          >
            Select API Key
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
      <nav className="w-full md:w-64 glass border-b md:border-b-0 md:border-r border-white/5 flex flex-col p-6 fixed md:h-full z-50">
        <div className="flex items-center gap-2 mb-12">
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">BrandMotion</span>
        </div>

        <div className="flex-1 space-y-2">
          <NavItem 
            active={activeTab === 'logo-designer'} 
            onClick={() => setActiveTab('logo-designer')}
            icon={<Palette size={20} />}
            label="Logo Designer"
          />
          <NavItem 
            active={activeTab === 'video-lab'} 
            onClick={() => setActiveTab('video-lab')}
            icon={<Video size={20} />}
            label="Video Lab"
          />
          <NavItem 
            active={activeTab === 'image-suite'} 
            onClick={() => setActiveTab('image-suite')}
            icon={<ImageIcon size={20} />}
            label="Image Suite"
          />
        </div>

        <div className="mt-auto pt-6 border-t border-white/5 space-y-4">
          <div className="flex items-center gap-2 text-xs text-green-400">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
            API Connection Ready
          </div>
          <p className="text-[10px] text-gray-500 leading-relaxed uppercase tracking-wider font-semibold">
            Powered by Gemini 3 & Veo
          </p>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-64 pt-20 md:pt-0 min-h-screen">
        <div className="max-w-6xl mx-auto p-6 md:p-12">
          {activeTab === 'logo-designer' && <LogoDesigner />}
          {activeTab === 'video-lab' && <VideoLab />}
          {activeTab === 'image-suite' && <ImageSuite />}
        </div>
      </main>
    </div>
  );
};

const NavItem: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string }> = ({ active, onClick, icon, label }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
      active 
      ? 'bg-indigo-500/10 text-indigo-400 font-medium' 
      : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'
    }`}
  >
    <span className={`${active ? 'text-indigo-400' : 'text-gray-500 group-hover:text-gray-300'}`}>
      {icon}
    </span>
    {label}
  </button>
);

export default App;
