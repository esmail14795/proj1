
import React, { useState, useRef } from 'react';
import { Upload, Video, Loader2, Download, AlertCircle, Sparkles } from 'lucide-react';
import { fileToBase64, animateImage } from '../services/geminiService';

const VideoLab: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [animating, setAnimating] = useState(false);
  const [status, setStatus] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreviewUrl(URL.createObjectURL(selectedFile));
      setVideoUrl(null);
    }
  };

  const handleAnimate = async () => {
    if (!file || !prompt) return;
    setAnimating(true);
    setStatus('Preparing image asset...');
    try {
      const base64 = await fileToBase64(file);
      const result = await animateImage(base64, prompt, aspectRatio, setStatus);
      setVideoUrl(result);
    } catch (e) {
      console.error(e);
      alert("Animation failed. Please check your image format or prompt.");
    } finally {
      setAnimating(false);
      setStatus('');
    }
  };

  return (
    <div className="max-w-4xl space-y-8">
      <header className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Cinematic Video Lab</h1>
        <p className="text-gray-400 text-lg">Upload an image and use Veo to create stunning cinematic motion.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="glass p-6 rounded-3xl space-y-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Upload size={20} className="text-indigo-400" />
              1. Upload Image
            </h2>
            <div 
              onClick={() => fileInputRef.current?.click()}
              className={`aspect-video border-2 border-dashed rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all ${
                previewUrl ? 'border-indigo-500/50' : 'border-white/10 hover:border-white/20'
              } bg-white/5 relative overflow-hidden`}
            >
              {previewUrl ? (
                <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
              ) : (
                <>
                  <Upload className="w-10 h-10 text-gray-500 mb-2" />
                  <p className="text-sm text-gray-400">Click to upload JPG, PNG</p>
                </>
              )}
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                onChange={handleFileChange}
                accept="image/*"
              />
            </div>
          </div>

          <div className="glass p-6 rounded-3xl space-y-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Sparkles size={20} className="text-purple-400" />
              2. Animation Prompt
            </h2>
            <div className="space-y-4">
              <textarea 
                rows={3}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe how the scene should move. e.g. 'Dramatic slow zoom into the character's eyes, cinematic lighting shifts, hair blowing in the wind.'"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
              />
              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Aspect Ratio</label>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setAspectRatio('16:9')}
                    className={`flex-1 py-2 rounded-lg border transition-all text-sm font-medium ${
                      aspectRatio === '16:9' ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-white/5 border-white/10 text-gray-400'
                    }`}
                  >
                    16:9 Landscape
                  </button>
                  <button 
                    onClick={() => setAspectRatio('9:16')}
                    className={`flex-1 py-2 rounded-lg border transition-all text-sm font-medium ${
                      aspectRatio === '9:16' ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-white/5 border-white/10 text-gray-400'
                    }`}
                  >
                    9:16 Portrait
                  </button>
                </div>
              </div>
              <button 
                disabled={!file || !prompt || animating}
                onClick={handleAnimate}
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-500/20"
              >
                {animating ? <Loader2 className="animate-spin" /> : <Video size={20} />}
                {animating ? 'Veo is working...' : 'Generate Video'}
              </button>
            </div>
          </div>
        </div>

        <div className="glass p-6 rounded-3xl flex flex-col min-h-[400px]">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <Video size={20} className="text-green-400" />
            Result
          </h2>
          <div className="flex-1 flex flex-col items-center justify-center bg-black/40 rounded-2xl relative border border-white/5 overflow-hidden">
            {videoUrl ? (
              <video src={videoUrl} controls autoPlay loop className="w-full h-full object-contain" />
            ) : (
              <div className="text-center p-8">
                {animating ? (
                  <div className="space-y-6">
                    <Loader2 className="w-12 h-12 text-indigo-500 animate-spin mx-auto" />
                    <div className="space-y-2">
                      <p className="font-semibold text-lg">{status}</p>
                      <p className="text-sm text-gray-500">Processing high-quality video frames. This can take up to 2 minutes.</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto text-gray-600">
                      <Video size={32} />
                    </div>
                    <p className="text-gray-500">Your generated video will appear here.</p>
                  </div>
                )}
              </div>
            )}
          </div>
          {videoUrl && (
            <a 
              href={videoUrl} 
              download="veo-animation.mp4"
              className="mt-6 w-full py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-bold flex items-center justify-center gap-2 transition-all"
            >
              <Download size={20} />
              Download MP4
            </a>
          )}
        </div>
      </div>

      <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-2xl flex gap-3 text-blue-200">
        <AlertCircle className="shrink-0" />
        <p className="text-sm">
          Veo 3.1 Fast Preview generates high-fidelity motion from your static images. Ensure your prompt describes movements relative to the camera or objects in the scene.
        </p>
      </div>
    </div>
  );
};

export default VideoLab;
