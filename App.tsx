
import React, { useState, useRef, useEffect } from 'react';
import { NAV_DATA } from './data';
import { 
  BrainCircuit, 
  Cloud, 
  Video, 
  Briefcase, 
  Bot, 
  Palette, 
  Film, 
  Wrench, 
  Eraser,
  UserSquare,
  Music,
  MapPin,
  FileVideo,
  Leaf,
  Sun,
  Tag,
  Scale,
  Send,
  Sparkles,
  RotateCcw,
  Trophy
} from 'lucide-react';

// Icon mapping helper
const getIcon = (name: string, className: string) => {
  const icons: Record<string, React.ReactNode> = {
    BrainCircuit: <BrainCircuit className={className} />,
    Cloud: <Cloud className={className} />,
    Video: <Video className={className} />,
    Briefcase: <Briefcase className={className} />,
    Bot: <Bot className={className} />,
    Palette: <Palette className={className} />,
    Film: <Film className={className} />,
    Wrench: <Wrench className={className} />,
    Eraser: <Eraser className={className} />,
    UserSquare: <UserSquare className={className} />,
    Music: <Music className={className} />,
    MapPin: <MapPin className={className} />,
    FileVideo: <FileVideo className={className} />,
    Scale: <Scale className={className} />,
  };
  return icons[name] || <Leaf className={className} />;
};

// Mock models for comparison
const MOCK_MODELS = [
  { id: 'deepseek', name: 'DeepSeek V3', color: 'text-blue-600', bg: 'bg-blue-50' },
  { id: 'gpt4', name: 'GPT-4o', color: 'text-green-600', bg: 'bg-green-50' },
  { id: 'gemini', name: 'Gemini 1.5 Pro', color: 'text-purple-600', bg: 'bg-purple-50' }
];

interface ComparisonState {
  [key: string]: {
    text: string;
    loading: boolean;
    score: number;
  }
}

const ModelComparison = () => {
  const [prompt, setPrompt] = useState('');
  const [selectedModels, setSelectedModels] = useState<string[]>(MOCK_MODELS.map(m => m.id));
  const [results, setResults] = useState<ComparisonState>({});
  const [hasSearched, setHasSearched] = useState(false);

  const handleSend = async () => {
    if (!prompt.trim()) return;
    
    setHasSearched(true);
    const newResults: ComparisonState = {};
    
    // Initialize loading states
    selectedModels.forEach(id => {
      newResults[id] = { 
        text: '', 
        loading: true, 
        score: results[id]?.score || 0 
      };
    });
    setResults(newResults);

    // Simulate API calls with different delays
    selectedModels.forEach(id => {
      setTimeout(() => {
        const mockResponse = `[模拟回答] 这是一个来自 ${MOCK_MODELS.find(m => m.id === id)?.name} 的示例回复。\n\n针对您的问题 "${prompt}"，我认为关键在于...\n\n1. 核心技术差异\n2. 应用场景分析\n3. 成本效益考量\n\n(此功能为演示界面，实际使用需接入对应API)`;
        
        setResults(prev => ({
          ...prev,
          [id]: { ...prev[id], text: mockResponse, loading: false }
        }));
      }, 1000 + Math.random() * 2000);
    });
  };

  const handleScoreChange = (id: string, score: number) => {
    setResults(prev => ({
      ...prev,
      [id]: { ...prev[id], score }
    }));
  };

  const toggleModel = (id: string) => {
    if (selectedModels.includes(id)) {
      if (selectedModels.length > 1) {
        setSelectedModels(prev => prev.filter(m => m !== id));
      }
    } else {
      setSelectedModels(prev => [...prev, id]);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto animate-in fade-in duration-500">
      {/* Control Panel */}
      <div className="bg-white/60 backdrop-blur-md rounded-3xl p-6 shadow-sm border border-emerald-100 mb-8">
        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between mb-6">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600">
               <Scale className="w-6 h-6" />
             </div>
             <h2 className="text-2xl font-bold text-emerald-900">模型竞技场</h2>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {MOCK_MODELS.map(model => (
              <button
                key={model.id}
                onClick={() => toggleModel(model.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                  selectedModels.includes(model.id)
                    ? `${model.bg} ${model.color} border-transparent shadow-sm`
                    : 'bg-gray-50 text-gray-400 border-gray-200 hover:bg-gray-100'
                }`}
              >
                {model.name}
              </button>
            ))}
          </div>
        </div>

        <div className="relative">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="输入您想对比的问题..."
            className="w-full min-h-[120px] p-4 pr-32 rounded-xl border border-emerald-100 bg-white/80 focus:ring-2 focus:ring-emerald-200 focus:border-emerald-300 outline-none resize-none text-gray-700 placeholder-gray-400 transition-all shadow-inner"
          />
          <div className="absolute bottom-4 right-4 flex gap-2">
             <button 
               onClick={() => { setPrompt(''); setResults({}); setHasSearched(false); }}
               className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
               title="清空"
             >
               <RotateCcw className="w-5 h-5" />
             </button>
             <button 
               onClick={handleSend}
               disabled={!prompt.trim()}
               className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg hover:shadow-lg hover:scale-105 disabled:opacity-50 disabled:hover:scale-100 transition-all font-medium"
             >
               <Sparkles className="w-4 h-4" />
               <span>开始对比</span>
             </button>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {hasSearched && (
        <div className={`grid grid-cols-1 md:grid-cols-${Math.min(selectedModels.length, 3)} gap-6`}>
          {selectedModels.map(id => {
            const model = MOCK_MODELS.find(m => m.id === id)!;
            const result = results[id];
            
            return (
              <div key={id} className="flex flex-col h-full">
                <div className="bg-white/70 backdrop-blur border border-white shadow-sm rounded-2xl overflow-hidden flex flex-col h-full transition-all hover:shadow-md">
                  {/* Card Header */}
                  <div className={`px-4 py-3 border-b border-gray-100 flex justify-between items-center ${model.bg}`}>
                    <span className={`font-bold ${model.color}`}>{model.name}</span>
                    {result?.loading && (
                      <div className="w-4 h-4 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                    )}
                  </div>
                  
                  {/* Card Content */}
                  <div className="p-5 flex-1 min-h-[200px] prose prose-sm max-w-none overflow-y-auto max-h-[400px]">
                    {result?.loading ? (
                      <div className="space-y-3 animate-pulse">
                        <div className="h-2 bg-gray-200 rounded w-3/4"></div>
                        <div className="h-2 bg-gray-200 rounded w-1/2"></div>
                        <div className="h-2 bg-gray-200 rounded w-5/6"></div>
                      </div>
                    ) : (
                      <div className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                        {result?.text || "等待生成..."}
                      </div>
                    )}
                  </div>

                  {/* Scoring Footer */}
                  {!result?.loading && result?.text && (
                    <div className="p-4 bg-gray-50/50 border-t border-gray-100">
                       <div className="flex items-center justify-between mb-2">
                         <div className="flex items-center gap-1.5 text-amber-500 text-xs font-bold uppercase tracking-wider">
                           <Trophy className="w-3 h-3" />
                           <span>评分</span>
                         </div>
                         <span className="text-sm font-bold text-emerald-700">{result.score} <span className="text-xs font-normal text-gray-400">/ 100</span></span>
                       </div>
                       <input 
                         type="range" 
                         min="0" 
                         max="100" 
                         value={result.score} 
                         onChange={(e) => handleScoreChange(id, parseInt(e.target.value))}
                         className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-500 hover:accent-emerald-400 transition-all"
                       />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState<string>(NAV_DATA.categories[0].id);
  
  const activeCategoryData = NAV_DATA.categories.find(c => c.id === activeCategory);
  const filteredItems = activeCategoryData?.items || [];

  const handleNavClick = (id: string) => {
    setActiveCategory(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col text-[#2c4f42]">
      {/* Header - Glassmorphism */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 border-b border-emerald-100 shadow-sm">
        <div className="max-w-[1600px] mx-auto px-4 md:px-8 py-4 flex items-center justify-between relative">
           {/* Logo Area */}
           <div className="flex items-center gap-3 mb-0 md:mb-0">
             <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-400 to-yellow-300 flex items-center justify-center text-white shadow-inner flex-shrink-0">
               <Sun className="w-6 h-6" />
             </div>
             <h1 className="text-xl md:text-2xl font-bold tracking-tight text-emerald-900 flex flex-col leading-none">
               <span>魔方视界</span>
               <span className="text-xs font-normal text-emerald-600 uppercase tracking-widest">Solarpunk Nav</span>
             </h1>
           </div>
        </div>

        {/* Wrapped Tabs */}
        <div className="w-full border-t border-emerald-50 bg-white/50">
          <div className="max-w-[1600px] mx-auto px-4 md:px-8 py-5">
            <nav className="flex flex-wrap justify-start gap-3">
              {NAV_DATA.categories.map((category) => {
                const isActive = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    onClick={() => handleNavClick(category.id)}
                    className={`
                      flex items-center gap-2.5 px-6 py-3 rounded-full font-medium text-base transition-all duration-300 border
                      ${isActive 
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-transparent shadow-md shadow-emerald-200 scale-105' 
                        : 'bg-white/60 text-emerald-700 border-emerald-100 hover:bg-white hover:border-emerald-300 hover:shadow-sm'}
                    `}
                  >
                    {getIcon(category.iconName, isActive ? "w-5 h-5 text-white" : "w-5 h-5 text-emerald-500/80")}
                    <span>{category.title}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-[1600px] mx-auto px-4 md:px-8 py-8">
         {/* Conditional Rendering: Comparison Tool or Grid */}
         {activeCategory === 'model-compare' ? (
           <ModelComparison />
         ) : (
           activeCategoryData && (
             <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                {/* Category Header */}
                <div className="mb-8 flex items-end gap-4">
                  <div className="relative">
                    <div className="absolute -inset-4 bg-yellow-200/30 rounded-full blur-xl"></div>
                    <h2 className="relative text-3xl md:text-4xl font-bold text-emerald-900 tracking-tight">
                      {activeCategoryData.title}
                    </h2>
                  </div>
                  <div className="h-[1px] flex-1 bg-gradient-to-r from-emerald-200 to-transparent mb-2"></div>
                  <span className="text-sm font-mono text-emerald-600/60 mb-1 flex-shrink-0">
                    {activeCategoryData.items.length} 个资源
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {filteredItems.map((item, index) => (
                    <a
                      key={index}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block h-full"
                    >
                      <div className="h-full bg-white/60 backdrop-blur-sm border border-white shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)] p-5 rounded-3xl transition-all duration-300 hover:shadow-[0_8px_20px_-4px_rgba(16,185,129,0.15)] hover:-translate-y-1 hover:bg-white relative overflow-hidden flex flex-col">
                         {/* Decorative gradient blob on hover */}
                         <div className="absolute -right-10 -top-10 w-24 h-24 bg-gradient-to-br from-emerald-100 to-yellow-100 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                         
                         <div className="flex justify-between items-start mb-3 relative z-10">
                            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#e6f7f0] to-[#fcfde9] border border-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300">
                              <span className="text-lg font-bold bg-gradient-to-br from-emerald-600 to-yellow-600 bg-clip-text text-transparent">
                                {item.text.charAt(0)}
                              </span>
                            </div>
                            <div className="text-emerald-300 group-hover:text-emerald-500 transition-colors">
                              <Leaf className="w-4 h-4 rotate-45" />
                            </div>
                         </div>
                         
                         <h3 className="text-base font-bold text-gray-800 mb-1 relative z-10 group-hover:text-emerald-800 transition-colors">
                           {item.text}
                         </h3>
                         <p className="text-xs text-gray-500 leading-relaxed line-clamp-2 relative z-10 mb-3 flex-1">
                           {item.description || "暂无描述"}
                         </p>

                         {/* Price Tag Line */}
                         <div className="relative z-10 border-t border-emerald-50 pt-2 mt-auto">
                            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50/50 text-emerald-700 text-[10px] font-medium border border-emerald-100/50 group-hover:bg-emerald-100/50 group-hover:border-emerald-200 transition-colors">
                              <Tag className="w-3 h-3" />
                              <span>{item.priceTag || "未知"}</span>
                            </div>
                         </div>
                      </div>
                    </a>
                  ))}
                </div>
             </div>
           )
         )}
      </main>
    </div>
  );
}
