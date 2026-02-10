
import React, { useState } from 'react';
// Replaced 'Movie' with 'Film' which is the correct export in lucide-react
import { Wand2, Play, Download, Loader2, RefreshCw, Sparkles, Film, CheckCircle } from 'lucide-react';
import { generateLogo, animateImage } from '../services/geminiService';

const LogoDesigner: React.FC = () => {
  const [step, setStep] = useState<'input' | 'preview'>('input');
  const [loading, setLoading] = useState(false);
  const [animating, setAnimating] = useState(false);
  const [status, setStatus] = useState('');
  
  const [config, setConfig] = useState({
    name: '',
    description: '',
    style: 'Modern Minimalist',
    industry: 'Tech',
  });

  const [generatedLogo, setGeneratedLogo] = useState<string | null>(null);
  const [animatedLogo, setAnimatedLogo] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!config.name || !config.description) return;
    setLoading(true);
    setGeneratedLogo(null);
    setAnimatedLogo(null);
    try {
      const prompt = `A logo for a company named "${config.name}". Business description: ${config.description}. Industry: ${config.industry}. Style: ${config.style}. Clean, vector style, white background.`;
      const url = await generateLogo(prompt);
      setGeneratedLogo(url);
      setStep('preview');
    } catch (e) {
      console.error(e);
      alert("Logo generation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleAnimate = async () => {
    if (!generatedLogo) return;
    setAnimating(true);
    setStatus('Initializing Veo...');
    try {
      const base64 = generatedLogo.split(',')[1];
      const animationPrompt = `Animate this logo professionally. The shapes should fluidly transition and rotate. Dramatic lighting shifts. Cinematic 4k quality. Professional brand reveal.`;
      const videoUrl = await animateImage(base64, animationPrompt, '16:9', setStatus);
      setAnimatedLogo(videoUrl);
    } catch (e) {
      console.error(e);
      alert("Animation failed. Veo might be busy.");
    } finally {
      setAnimating(false);
      setStatus('');
    }
  };

  if (step === 'input') {
    return (
      <div className="space-y-8 max-w-2xl">
        <header className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">Design your Identity</h1>
          <p className="text-gray-400 text-lg">Tell us about your brand and we'll craft a unique visual identity powered by AI.</p>
        </header>

        <div className="glass p-8 rounded-3xl space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Company Name</label>
              <input 
                type="text" 
                value={config.name}
                onChange={(e) => setConfig({...config, name: e.target.value})}
                placeholder="e.g. Lumina Robotics"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Brand Description</label>
              <textarea 
                rows={3}
                value={config.description}
                onChange={(e) => setConfig({...config, description: e.target.value})}
                placeholder="What makes your company special? What do you do?"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">Industry</label>
                <select 
                  value={config.industry}
                  onChange={(e) => setConfig({...config, industry: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option className="bg-[#111]">Tech</option>
                  <option className="bg-[#111]">Fashion</option>
                  <option className="bg-[#111]">Food & Drink</option>
                  <option className="bg-[#111]">Real Estate</option>
                  <option className="bg-[#111]">Creative Services</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">Style Preference</label>
                <select 
                  value={config.style}
                  onChange={(e) => setConfig({...config, style: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option className="bg-[#111]">Modern Minimalist</option>
                  <option className="bg-[#111]">Bold & Gritty</option>
                  <option className="bg-[#111]">Elegant Luxury</option>
                  <option className="bg-[#111]">Playful & Vibrant</option>
                  <option className="bg-[#111]">Vintage Heritage</option>
                </select>
              </div>
            </div>
          </div>

          <button 
            disabled={loading || !config.name || !config.description}
            onClick={handleGenerate}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl font-bold text-lg flex items-center justify-center gap-3 shadow-lg shadow-indigo-500/20 transition-all"
          >
            {loading ? <Loader2 className="animate-spin" /> : <Wand2 size={20} />}
            {loading ? 'Crafting Identity...' : 'Generate Brand Identity'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <header className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <CheckCircle className="text-green-400" />
            Brand Assets Created
          </h1>
          <p className="text-gray-400">Review your generated assets and explore motion enhancements.</p>
        </div>
        <button 
          onClick={() => setStep('input')}
          className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl transition-colors text-sm font-medium"
        >
          <RefreshCw size={16} />
          Start Over
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Static Logo Card */}
        <div className="glass rounded-3xl overflow-hidden flex flex-col">
          <div className="p-6 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2 text-indigo-400 font-semibold uppercase tracking-wider text-xs">
              <Sparkles size={14} />
              Primary Logo
            </div>
            <a href={generatedLogo!} download={`${config.name}-logo.png`} className="text-gray-400 hover:text-white transition-colors">
              <Download size={20} />
            </a>
          </div>
          <div className="aspect-square bg-white flex items-center justify-center p-12">
            <img src={generatedLogo!} alt="Generated Logo" className="max-w-full max-h-full object-contain shadow-2xl rounded-lg" />
          </div>
          <div className="p-6 mt-auto">
            <button 
              disabled={animating}
              onClick={handleAnimate}
              className="w-full py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-bold flex items-center justify-center gap-2 transition-all group"
            >
              {animating ? <Loader2 className="animate-spin" /> : <Play size={20} className="group-hover:text-indigo-400" />}
              {animating ? 'Synthesizing Motion...' : 'Animate this Brand'}
            </button>
          </div>
        </div>

        {/* Animated Video Card */}
        <div className="glass rounded-3xl overflow-hidden flex flex-col min-h-[400px]">
          <div className="p-6 border-b border-white/5">
            <div className="flex items-center gap-2 text-purple-400 font-semibold uppercase tracking-wider text-xs">
              <Film size={14} />
              Brand Motion Reveal
            </div>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center p-8 bg-black/40 relative">
            {animatedLogo ? (
              <div className="w-full aspect-video rounded-xl overflow-hidden shadow-2xl border border-white/10">
                <video src={animatedLogo} controls autoPlay loop className="w-full h-full object-cover" />
              </div>
            ) : (
              <div className="text-center space-y-4 max-w-xs">
                {animating ? (
                  <div className="space-y-6">
                    <div className="flex justify-center">
                      <div className="relative w-24 h-24">
                         <div className="absolute inset-0 border-4 border-indigo-500/20 rounded-full"></div>
                         <div className="absolute inset-0 border-4 border-indigo-500 rounded-full border-t-transparent animate-spin"></div>
                         <div className="absolute inset-0 flex items-center justify-center">
                            <Film className="w-8 h-8 text-indigo-400" />
                         </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-lg font-medium text-white">{status}</p>
                      <p className="text-sm text-gray-500">Veo is generating a high-quality 720p cinematic motion sequence. This usually takes 1-2 minutes.</p>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto">
                      <Play className="text-gray-600" size={32} />
                    </div>
                    <p className="text-gray-500">Generate an animated version of your logo to bring your brand to life.</p>
                  </>
                )}
              </div>
            )}
          </div>
          {animatedLogo && (
            <div className="p-6 border-t border-white/5">
               <a 
                href={animatedLogo} 
                download={`${config.name}-animation.mp4`}
                className="w-full py-4 bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 rounded-xl font-bold flex items-center justify-center gap-2 transition-all"
               >
                <Download size={20} />
                Download Brand Reveal
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LogoDesigner;
