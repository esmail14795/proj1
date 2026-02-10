
import React, { useState } from 'react';
import { ImageIcon, Wand2, Download, Loader2, Maximize, Layout } from 'lucide-react';
import { generateImage } from '../services/geminiService';

const ImageSuite: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [size, setSize] = useState<'1K' | '2K' | '4K'>('1K');
  const [aspectRatio, setAspectRatio] = useState('1:1');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt) return;
    setLoading(true);
    try {
      const url = await generateImage(prompt, size, aspectRatio);
      setResult(url);
    } catch (e) {
      console.error(e);
      alert("Image generation failed. Try a different prompt or resolution.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl space-y-8">
      <header className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Pro Image Suite</h1>
        <p className="text-gray-400 text-lg">High-resolution synthesis using Gemini 3 Pro with up to 4K fidelity.</p>
      </header>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Controls */}
        <div className="w-full lg:w-80 shrink-0 space-y-6">
          <div className="glass p-6 rounded-3xl space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Prompt</label>
              <textarea 
                rows={5}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe your vision in detail..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1">
                <Maximize size={12} />
                Resolution
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['1K', '2K', '4K'] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`py-2 rounded-lg border text-sm font-bold transition-all ${
                      size === s ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-white/5 border-white/10 text-gray-500'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1">
                <Layout size={12} />
                Aspect Ratio
              </label>
              <div className="grid grid-cols-2 gap-2">
                {['1:1', '16:9', '9:16', '4:3', '3:4'].map((ar) => (
                  <button
                    key={ar}
                    onClick={() => setAspectRatio(ar)}
                    className={`py-2 rounded-lg border text-xs font-medium transition-all ${
                      aspectRatio === ar ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-white/5 border-white/10 text-gray-500'
                    }`}
                  >
                    {ar}
                  </button>
                ))}
              </div>
            </div>

            <button
              disabled={loading || !prompt}
              onClick={handleGenerate}
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-500/20"
            >
              {loading ? <Loader2 className="animate-spin" /> : <Wand2 size={20} />}
              {loading ? 'Synthesizing...' : 'Generate Image'}
            </button>
          </div>
        </div>

        {/* Preview Area */}
        <div className="flex-1 min-h-[500px] glass rounded-3xl flex flex-col overflow-hidden relative border-white/5">
           <div className="p-4 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2 text-indigo-400 font-semibold uppercase tracking-wider text-xs">
                <ImageIcon size={14} />
                {size} Output
              </div>
              {result && (
                <a href={result} download="ai-generation.png" className="text-gray-400 hover:text-white transition-colors">
                  <Download size={20} />
                </a>
              )}
           </div>
           
           <div className="flex-1 flex items-center justify-center p-8 bg-black/20">
              {result ? (
                <div className="max-w-full max-h-full overflow-auto flex items-center justify-center">
                  <img src={result} alt="AI Generation" className="max-w-full max-h-full object-contain shadow-2xl rounded-lg" />
                </div>
              ) : (
                <div className="text-center space-y-4">
                  {loading ? (
                    <div className="space-y-4">
                       <Loader2 className="w-12 h-12 text-indigo-500 animate-spin mx-auto" />
                       <p className="text-indigo-400 font-medium animate-pulse">Running Neural Rendering...</p>
                    </div>
                  ) : (
                    <>
                      <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto text-gray-700">
                        <ImageIcon size={32} />
                      </div>
                      <p className="text-gray-600 max-w-xs mx-auto">Generate hyper-realistic assets at professional resolutions.</p>
                    </>
                  )}
                </div>
              )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default ImageSuite;
