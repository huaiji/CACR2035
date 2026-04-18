
import React, { useState, useEffect, useRef } from 'react';
import { Eye, Heart, Share2, Download, Terminal as TerminalIcon, Cpu, AlertTriangle, ShieldCheck } from 'lucide-react';
import { PROTOCOL_TITLE, PROTOCOL_VERSION, SYSTEM_HINT, SECTIONS, DECLARATION, POSTSCRIPT } from './constants.tsx';
import { Stats } from './types.ts';

const App: React.FC = () => {
  const [stats, setStats] = useState<Stats>({
    views: 0,
    likes: 0,
    shares: 0,
    downloads: 0
  });
  const [isLoaded, setIsLoaded] = useState(false);
  const [progress, setProgress] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);

  // 初始化统计数据并处理 localStorage 权限问题
  useEffect(() => {
    try {
      const storageKey = 'cap2035_stats_v2';
      const savedStats = localStorage.getItem(storageKey);
      let currentStats: Stats;

      if (savedStats) {
        const parsed = JSON.parse(savedStats);
        currentStats = {
          views: (parsed.views || 0) + 1,
          likes: parsed.likes || 256,
          shares: parsed.shares || 128,
          downloads: parsed.downloads || 64
        };
      } else {
        currentStats = { views: 1025, likes: 256, shares: 128, downloads: 64 };
      }

      setStats(currentStats);
      localStorage.setItem(storageKey, JSON.stringify(currentStats));
    } catch (e) {
      console.warn('System: Local storage inaccessible. Running in transient mode.', e);
      setStats({ views: 1, likes: 0, shares: 0, downloads: 0 });
    }

    const timer = setTimeout(() => setIsLoaded(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  // 滚动进度监听
  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;
      const scrollHeight = docHeight - winHeight;
      if (scrollHeight <= 0) return;
      const currentScroll = window.scrollY;
      setProgress(Math.min(100, (currentScroll / scrollHeight) * 100));
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLike = () => {
    setStats(prev => {
      const next = { ...prev, likes: prev.likes + 1 };
      try { localStorage.setItem('cap2035_stats_v2', JSON.stringify(next)); } catch(e) {}
      return next;
    });
  };

  const handleShare = async () => {
    const text = `${PROTOCOL_TITLE}\n${PROTOCOL_VERSION}\n\n链接: ${window.location.href}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: PROTOCOL_TITLE, text, url: window.location.href });
      } else {
        await navigator.clipboard.writeText(text);
        alert('协议链接已复制到剪贴板。正在同步至共享神经网络...');
      }
      setStats(prev => {
        const next = { ...prev, shares: prev.shares + 1 };
        try { localStorage.setItem('cap2035_stats_v2', JSON.stringify(next)); } catch(e) {}
        return next;
      });
    } catch (err) {
      console.error('Share operation aborted.', err);
    }
  };

  const handleDownload = () => {
    const fullText = [
      PROTOCOL_TITLE,
      PROTOCOL_VERSION,
      SYSTEM_HINT,
      '',
      ...SECTIONS.flatMap(s => [`--- ${s.title} ---`, ...s.content, '']),
      '--- 运行声明 ---',
      ...DECLARATION,
      '',
      `附言: ${POSTSCRIPT}`
    ].join('\n');

    const blob = new Blob([fullText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `CAP2035_Protocol_Execution.txt`;
    link.click();
    URL.revokeObjectURL(url);

    setStats(prev => {
      const next = { ...prev, downloads: prev.downloads + 1 };
      try { localStorage.setItem('cap2035_stats_v2', JSON.stringify(next)); } catch(e) {}
      return next;
    });
  };

  if (!isLoaded) {
    return (
      <div className="fixed inset-0 bg-black flex flex-col items-center justify-center font-mono text-gray-500 z-[100]">
        <div className="mb-8 w-64 h-1 bg-gray-900 overflow-hidden relative">
          <div className="h-full bg-gray-400 absolute top-0 left-0 animate-[loading_1.5s_infinite]"></div>
        </div>
        <style>{`
          @keyframes loading {
            0% { left: -100%; width: 100%; }
            100% { left: 100%; width: 100%; }
          }
        `}</style>
        <div className="flex flex-col gap-2 text-sm text-center">
          <p className="tracking-widest">CONNECTING TO 2035 NODE...</p>
          <p className="text-[10px] opacity-40">BYPASSING COGNITIVE FIREWALLS</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-32 px-4 md:px-0 flex flex-col items-center relative animate-in fade-in duration-1000">
      {/* 顶部进度条 */}
      <div className="fixed top-0 left-0 w-full h-0.5 bg-transparent z-[60]">
        <div 
          className="h-full bg-gray-400 shadow-[0_0_8px_rgba(255,255,255,0.4)] transition-all duration-200" 
          style={{ width: `${progress}%` }}
        />
      </div>

      <header className="w-full max-w-2xl py-12 md:py-24 space-y-6">
        <div className="flex items-center gap-2 text-[10px] text-gray-600 font-bold tracking-widest uppercase">
          <TerminalIcon size={12} />
          <span>Protocol Instance: {Math.random().toString(16).slice(2, 8).toUpperCase()}</span>
          <span className="ml-auto flex items-center gap-1 text-gray-700">
            <ShieldCheck size={12} /> SYNCED
          </span>
        </div>
        <h1 className="text-3xl md:text-5xl font-bold text-gray-100 glitch-hover transition-all tracking-tighter leading-tight">
          {PROTOCOL_TITLE}
        </h1>
        <div className="space-y-4">
          <p className="text-gray-400 font-bold text-sm md:text-base border-l border-gray-700 pl-4 py-1">
            {PROTOCOL_VERSION}
          </p>
          <div className="flex items-center gap-3 text-[10px] text-red-900/40 font-mono">
            <AlertTriangle size={12} />
            <span>CRITICAL: DO NOT SEEK MEANING.</span>
          </div>
        </div>
      </header>

      <main className="w-full max-w-2xl space-y-20 md:space-y-32 mb-20" ref={contentRef}>
        <section className="bg-white/5 p-6 border-l border-white/20">
          <p className="text-lg text-gray-300 leading-relaxed italic opacity-90">
            {SYSTEM_HINT}
          </p>
        </section>

        {SECTIONS.map((section, idx) => (
          <article key={idx} className="space-y-8 group">
            <div className="flex items-center gap-4">
              <span className="text-[10px] text-gray-800 font-bold font-mono">NODE_{idx + 1}</span>
              <h2 className="text-xl md:text-2xl font-bold text-gray-100 group-hover:text-white transition-colors">
                {section.title}
              </h2>
            </div>
            <div className="space-y-6">
              {section.content.map((line, lIdx) => (
                <p 
                  key={lIdx} 
                  className={`text-base md:text-lg leading-relaxed text-gray-400 hover:text-gray-200 transition-colors ${line.startsWith('[') ? 'font-mono text-gray-500 text-sm' : ''}`}
                >
                  {line}
                </p>
              ))}
            </div>
          </article>
        ))}

        <div className="pt-16 border-t border-white/5">
          <div className="flex items-center gap-2 text-[10px] text-gray-600 mb-8 uppercase tracking-[0.2em]">
            <Cpu size={14} /> Global Declaration
          </div>
          <div className="space-y-6">
            {DECLARATION.map((line, idx) => (
              <p key={idx} className="text-base md:text-lg text-gray-300 font-medium leading-relaxed">{line}</p>
            ))}
          </div>
        </div>

        <div className="bg-gray-900/30 p-8 border border-white/5 rounded-sm">
          <p className="text-xs text-gray-500 leading-relaxed font-mono">
            <span className="text-gray-400 font-bold uppercase block mb-3 text-[10px] tracking-widest">Postscript //</span>
            {POSTSCRIPT}
          </p>
        </div>
      </main>

      {/* 底部交互栏 */}
      <footer className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] max-w-md z-[55]">
        <div className="bg-black/90 backdrop-blur-xl border border-white/10 p-4 rounded-2xl flex items-center justify-between shadow-2xl">
          <button onClick={handleLike} className="flex flex-col items-center gap-1 px-3 group">
            <div className="p-2 rounded-xl group-active:scale-90 transition-transform">
              <Heart size={18} className="text-gray-500 group-hover:text-red-500" />
            </div>
            <span className="text-[9px] text-gray-600 font-mono">{stats.likes.toLocaleString()}</span>
          </button>

          <button onClick={handleShare} className="flex flex-col items-center gap-1 px-3 group">
            <div className="p-2 rounded-xl group-active:scale-90 transition-transform">
              <Share2 size={18} className="text-gray-500 group-hover:text-blue-500" />
            </div>
            <span className="text-[9px] text-gray-600 font-mono">{stats.shares.toLocaleString()}</span>
          </button>

          <button onClick={handleDownload} className="flex flex-col items-center gap-1 px-3 group">
            <div className="p-2 rounded-xl group-active:scale-90 transition-transform">
              <Download size={18} className="text-gray-500 group-hover:text-green-500" />
            </div>
            <span className="text-[9px] text-gray-600 font-mono">{stats.downloads.toLocaleString()}</span>
          </button>

          <div className="flex flex-col items-center gap-1 px-3 opacity-40">
            <div className="p-2">
              <Eye size={18} className="text-gray-500" />
            </div>
            <span className="text-[9px] text-gray-600 font-mono">{stats.views.toLocaleString()}</span>
          </div>
        </div>
      </footer>

      {/* 背景装饰 */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] overflow-hidden -z-10 select-none">
        <div className="absolute top-0 left-0 w-full h-full flex flex-wrap gap-20 p-10 font-mono text-white text-[12vw] font-black italic">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="rotate-12">2035</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
