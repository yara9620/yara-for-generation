
import React, { useState, useRef } from 'react';
import { ArrowRight, Image as ImageIcon, Sparkles, Download, Maximize2, X, Loader2 } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

interface GeneratorPageProps {
  onBack: () => void;
  playClickSound: () => void;
}

const GeneratorPage: React.FC<GeneratorPageProps> = ({ onBack, playClickSound }) => {
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('Realistic');
  const [lighting, setLighting] = useState('Cinematic');
  const [aspectRatio, setAspectRatio] = useState('1:1');
  const [referenceImage, setReferenceImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [showFullSize, setShowFullSize] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const styles = ['Realistic', 'Anime', '3D Render', 'Oil Painting', 'Digital Art', 'Cyberpunk'];
  const lightings = ['Cinematic', 'Soft', 'Neon', 'Golden Hour', 'Studio', 'Natural'];
  const ratios = ['1:1', '9:16', '16:9', '4:3'];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setReferenceImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const generateImage = async () => {
    if (!prompt.trim()) return;
    playClickSound();
    setIsGenerating(true);
    setGeneratedImage(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const fullPrompt = `${prompt}. Style: ${style}. Lighting: ${lighting}.`;
      
      const parts: any[] = [{ text: fullPrompt }];
      
      if (referenceImage) {
        const base64Data = referenceImage.split(',')[1];
        parts.unshift({
          inlineData: {
            data: base64Data,
            mimeType: 'image/png'
          }
        });
      }

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts },
        config: {
          imageConfig: {
            aspectRatio: aspectRatio as any
          }
        }
      });

      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          setGeneratedImage(`data:image/png;base64,${part.inlineData.data}`);
          break;
        }
      }
    } catch (error) {
      console.error("Generation failed", error);
      alert("حدث خطأ أثناء التوليد. يرجى المحاولة مرة أخرى.");
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadImage = () => {
    if (!generatedImage) return;
    playClickSound();
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = `ai-yarachat-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen flex flex-col p-6 pb-20 overflow-y-auto">
      <header className="flex items-center justify-between mb-8">
        <button onClick={onBack} className="p-2 glass rounded-full text-white hover:bg-white/20">
          <ArrowRight size={24} />
        </button>
        <h2 className="text-xl font-black text-white uppercase">ai yarachat</h2>
        <div className="w-10"></div>
      </header>

      <div className="flex flex-col gap-6">
        <div className="space-y-2">
          <label className="text-white/80 font-bold mr-2">وصف الصورة</label>
          <textarea 
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="اكتب ماذا تريد أن ترى..."
            className="w-full glass text-white p-4 rounded-2xl min-h-[120px] focus:outline-none focus:ring-2 focus:ring-white/30 resize-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="text-white/80 font-bold mb-2 block mr-2">الأسلوب</label>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {styles.map(s => (
                <button 
                  key={s} 
                  onClick={() => setStyle(s)}
                  className={`px-4 py-2 rounded-xl whitespace-nowrap transition-all ${style === s ? 'bg-white text-purple-900 font-bold' : 'glass text-white'}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-white/80 font-bold mb-2 block mr-2">الإضاءة</label>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {lightings.map(l => (
                <button 
                  key={l} 
                  onClick={() => setLighting(l)}
                  className={`px-4 py-2 rounded-xl whitespace-nowrap transition-all ${lighting === l ? 'bg-white text-purple-900 font-bold' : 'glass text-white'}`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-white/80 font-bold mb-2 block mr-2">المقاس</label>
            <div className="flex gap-2">
              {ratios.map(r => (
                <button 
                  key={r} 
                  onClick={() => setAspectRatio(r)}
                  className={`px-4 py-2 rounded-xl transition-all ${aspectRatio === r ? 'bg-white text-purple-900 font-bold' : 'glass text-white'}`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
            accept="image/*" 
          />
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="w-full glass text-white py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-white/20 transition-all"
          >
            {referenceImage ? (
              <img src={referenceImage} alt="Ref" className="w-8 h-8 rounded-lg object-cover" />
            ) : (
              <ImageIcon size={20} />
            )}
            صورة مرجعية
          </button>

          <button 
            disabled={isGenerating || !prompt}
            onClick={generateImage}
            className="w-full bg-white text-purple-900 font-black text-xl py-5 rounded-2xl shadow-[0_10px_0_0_#ccc] active:shadow-none hover:translate-y-1 active:translate-y-2 transition-all disabled:opacity-50 disabled:shadow-none flex items-center justify-center gap-3"
          >
            {isGenerating ? <Loader2 className="animate-spin" /> : <Sparkles />}
            {isGenerating ? 'جاري التوليد...' : 'إرسال المطالبة'}
          </button>
        </div>

        {generatedImage && (
          <div className="mt-8 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="relative group overflow-hidden rounded-3xl shadow-2xl glass p-2">
              <img src={generatedImage} alt="Generated" className="w-full h-auto rounded-2xl" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                <button 
                  onClick={() => setShowFullSize(true)}
                  className="bg-white/20 backdrop-blur-md p-4 rounded-full text-white hover:scale-110 transition-transform"
                >
                  <Maximize2 size={32} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={downloadImage}
                className="flex items-center justify-center gap-2 bg-green-500 text-white py-4 rounded-2xl font-bold shadow-lg hover:bg-green-600 transition-colors"
              >
                <Download size={20} />
                تحميل
              </button>
              <button 
                onClick={() => setShowFullSize(true)}
                className="flex items-center justify-center gap-2 glass text-white py-4 rounded-2xl font-bold hover:bg-white/20 transition-all"
              >
                <Maximize2 size={20} />
                عرض كامل
              </button>
            </div>
          </div>
        )}
      </div>

      {showFullSize && generatedImage && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4">
          <button 
            onClick={() => setShowFullSize(false)}
            className="absolute top-10 right-10 p-4 text-white hover:text-red-500 transition-colors"
          >
            <X size={40} />
          </button>
          <img src={generatedImage} className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl" />
        </div>
      )}
    </div>
  );
};

export default GeneratorPage;
