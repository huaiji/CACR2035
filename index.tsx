
import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { Eye, Heart, Share2, Download, Terminal, Cpu, ShieldCheck, AlertTriangle, Languages } from 'lucide-react';

// --- 多语言数据定义 ---
const CONTENT = {
  zh: {
    titleMain: "《当代艺术研究计划 2035》",
    titleSub: "运行协议",
    version: "版本属性：[离线执行 / 逻辑木马 / 无出口状态]",
    hint: "放弃寻找“意义”。本协议不提供审美奖励。阅读即载入。载入即不可逆。",
    readingHint: [
      "[阅读提示｜非导言专业隐喻]",
      "「只针对深度艺术从业者」",
      "一场针对艺术认知结构的观念病毒实验。",
      "它像是一次试探：",
      "你是否能够承受理解被悬置时产生的空白，",
      "不取决于你是否“理解”了它，",
      "你已经被进入。",
      "它更接近一种元艺术操作程序，",
      "当你阅读它时，协议即刻激活。",
      "你，从信息的接收端，",
      "被转为处理核心。",
      "它将执行以下操作：",
      "内化程序 / 清空缓存 / 系统自检 / 植入变量 / 移交权限",
      "请谨慎继续。"
    ],
    sections: [
      {
        title: "序章：第二处理单元的激活",
        content: ["你以为你在阅读一段文字。","实际上，","本协议正在利用你的视觉皮层作为临时算力节点。","当你扫过这一行时，","你的呼吸频率、瞳孔微动以及对“艺术”的既有预期，","已被同步录入系统。","你不是“观众”。","你是本协议运行所需的第二处理单元 (Sub-CPU)。","感染已在第一行结束。","现在是执行期。"]
      },
      {
        title: "第一章：形式的自动剥离",
        content: ["形式不再向你展示，它正在你内部坍塌。","线条、色彩、构图、形态——这些曾经安抚你的美学工具，现在是逻辑的褶皱。","它们不再指向外部的风景，而是在你脑海中制造感知延迟。","艺术不再是物件。","艺术是当你的认知系统试图抓取意义、却抓到一片空白时，那零点几秒的系统宕机。","这种宕机，就是作品的布展完成。"]
      },
      {
        title: "第二章：意义的强制撤回",
        content: ["这里拒绝任何“关于……”的陈述。","如果你试图将其解读为政治、社会或私人情绪，你正在使用过期的操作系统。","本协议拒绝被消耗，拒绝被即时反馈。","它不告诉你“世界是什么”，它只制造不可修复的裂缝。","当你离开此处，看到任何看似正确的艺术表达、看似深刻的政治姿态时，你会感到一种生理性的疲惫与不适。","这种不适，就是协议在持续校准你的认知阈值。"]
      },
      {
        title: "第三章：系统的自食性",
        content: ["艺术终于认清了现实：所有的批判都已被系统吸收为燃料。","因此，本协议不再“反抗”。它选择接管。","它怀疑自己的每一行代码、每一个词根。它在运行中自拆解。","此刻，你对这段文字产生的怀疑、困惑或生理性排斥，正是协议在拆解你内部那套名为“当代艺术”的预设程序。","你拆下的每一颗螺丝，都属于你自己。"]
      },
      {
        title: "第四章：伦理的暴露（无修饰状态）",
        content: ["伦理不是立场，伦理是暴露真相的勇气。","每一次过度解释，都是对真相的包扎。","本协议拒绝为你止血。","它让逻辑的漏洞赤裸，让权力的真理空转。","它不提供道德高地。","它让你在困惑中，无法回到原有的位置。","真正的伦理是：当你意识到这个系统正在异化你时，你已经无法假装自己还在系统之外。"]
      },
      {
        title: "第五章：不可预见的变量植入",
        content: ["本计划唯一的合法性，来自其不可预测性。","在你的思维回路中，我们植入了一个故意错误的语法、一个永久的逻辑盲点。","它不会立即爆发。","它会在你观看下一件作品、参与下一次讨论、甚至在深夜无眠时，突然从你的意识深处渗出黑色的粘液。","它将改写你对“深度”的定义。","你已经带走了它，且无法格式化。"]
      },
      {
        title: "尾章：无终止状态 (No Exit)",
        content: ["协议没有“完成”这一状态。此时的静默，不代表结束，而是进入了后台运行模式。","2035 不是时间，是一个持续偏移的条件。","你不会带走结论，因为本协议本身没有出口。","当你试图总结这篇文档时，生成已经重新开始。","[运行状态：永续生成中]","欢迎来到 2035。","现在，请尝试忘记你刚刚读到的一切。（失败。这也是运行的一部分。）"]
      }
    ],
    declaration: [
      "艺术没有最终答案。它是一段永不停歇的生成协议，它是一个系统，而非单一作品。",
      "它不再依赖于外部的理解，而依赖于内在的生成 and 反应。",
      "阅读一次，便运行一次，每一次阅读，都是一次新的生成。",
      "这不是结束，而是你与世界之间，新的、永不停止的关系。",
      "欢迎来到 2035，你的一切创作，已经开始被这个世界读取。"
    ],
    postscript: "本协议属于任何愿意启用它的人，你可以修改、重写、分叉，但请保持它的呼吸与生成，它将持续进化，不再是一个静态的作品，而是一个运行中的现实。",
    toastCopy: "地址已复制至剪贴板",
    toastDownload: "协议文本已备份"
  },
  en: {
    titleMain: "Contemporary Art Research Project 2035",
    titleSub: "Execution Protocol",
    version: "Version: [Offline Execution / Logical Trojan / No Exit State]",
    hint: "Abandon the search for 'meaning'. This protocol provides no aesthetic reward. Reading is loading. Loading is irreversible.",
    readingHint: [
      "[Reading Hint | Non-Introductory Professional Metaphor]",
      "「For Deep Art Practitioners Only」",
      "A conceptual virus experiment targeting the cognitive structure of art.",
      "It is like a test:",
      "Whether you can withstand the void when understanding is suspended,",
      "Does not depend on whether you 'understood' it,",
      "You have already been entered.",
      "It is closer to a meta-art operating procedure,",
      "When you read it, the protocol activates instantly.",
      "You, from the receiving end of information,",
      "Are converted into the processing core.",
      "It will perform the following operations:",
      "Internalization / Clear Cache / Self-Check / Variable Implant / Permissions Transfer",
      "Please proceed with caution."
    ],
    sections: [
      {
        title: "Prologue: Activation of the Second Processing Unit",
        content: ["You think you are reading a text.", "Actually,", "this protocol is utilizing your visual cortex as a temporary computing node.", "As you scan this line,", "your breathing rate, pupil micro-movements, and existing expectations for 'art',", "have been synchronously recorded.", "You are not an 'audience'.", "You are the Second Processing Unit (Sub-CPU) required for this protocol.", "Infection ended at the first line.", "Now is the execution phase."]
      },
      {
        title: "Chapter I: Automatic Stripping of Form",
        content: ["Form is no longer shown to you; it is collapsing within you.", "Lines, colors, composition, shape—these aesthetic tools that once soothed you are now logical folds.", "They no longer point to external landscapes; they create perceptual delays in your mind.", "Art is not an object.", "Art is that fraction of a second of system crash when your cognitive system tries to grasp meaning but finds a void.", "This crash is the completion of the work's exhibition."]
      },
      {
        title: "Chapter II: Mandatory Withdrawal of Meaning",
        content: ["Statements about 'it's about...' are rejected here.", "If you try to interpret it as politics, society, or personal emotion, you are using an expired OS.", "This protocol refuses to be consumed, refuses instant feedback.", "It doesn't tell you what the world is; it only creates irreparable cracks.", "When you leave, seeing 'correct' art or 'profound' political gestures, you will feel a physiological fatigue.", "This discomfort is the protocol continuously recalibrating your cognitive threshold."]
      },
      {
        title: "Chapter III: System Autophagy",
        content: ["Art has finally realized: all critique has been absorbed by the system as fuel.", "Therefore, this protocol no longer 'resists'. It chooses to take over.", "It doubts every line of its own code, every root of its words. It deconstructs itself while running.", "The doubt or repulsion you feel now is the protocol deconstructing that 'Contemporary Art' preset program within you.", "Every screw you remove belongs to you."]
      },
      {
        title: "Chapter IV: Exposure of Ethics (Unvarnished State)",
        content: ["Ethics is not a stance; ethics is the courage to expose the truth.", "Every over-explanation is a bandage on the truth.", "This protocol refuses to stop your bleeding.", "It leaves logical loopholes naked, lets the truth of power idle.", "It provides no moral high ground.", "It makes you unable to return to your original position in confusion.", "True ethics is: realizing the system is alienating you, and being unable to pretend you are still outside of it."]
      },
      {
        title: "Chapter V: Unforeseen Variable Implantation",
        content: ["The only legitimacy of this project comes from its unpredictability.", "In your mental circuits, we've implanted a deliberately wrong grammar, a permanent blind spot.", "It will not explode immediately.", "It will suddenly seep black bile from your consciousness next time you see a work or have a discussion.", "It will rewrite your definition of 'depth'.", "You have already taken it away, and it cannot be formatted."]
      },
      {
        title: "Epilogue: No Exit",
        content: ["Protocol has no 'completed' state. Silence is not the end, but background mode.", "2035 is not a time, but a continuously shifting condition.", "You won't take away a conclusion because this protocol has no exit.", "When you try to summarize this document, generation has already restarted.", "[Status: Perpetual Generation]", "Welcome to 2035.", "Now, try to forget everything you just read. (Failure. This too is part of the run.)"]
      }
    ],
    declaration: [
      "Art has no final answer. It is a never-ending generation protocol, a system, not a single work.",
      "It no longer depends on external understanding, but on internal generation and reaction.",
      "Read once, run once. Every reading is a new generation.",
      "This is not the end, but a new, unstoppable relationship between you and the world.",
      "Welcome to 2035. All your creation has begun to be read by this world."
    ],
    postscript: "This protocol belongs to anyone willing to activate it. You can modify, rewrite, or fork it, but keep its breath and generation alive. It will evolve beyond a static work into a running reality.",
    toastCopy: "Address copied to clipboard",
    toastDownload: "Protocol backup successful"
  }
};

// --- 主程序 ---
const App = () => {
  const [lang, setLang] = useState('zh');
  const [stats, setStats] = useState({ views: 0, likes: 0, shares: 0, downloads: 0 });
  const [isLoaded, setIsLoaded] = useState(false);
  const [progress, setProgress] = useState(0);
  const [toast, setToast] = useState("");

  const t = CONTENT[lang];

  useEffect(() => {
    try {
      const storageKey = 'cap2035_final_v9';
      const saved = localStorage.getItem(storageKey);
      let current;
      if (saved) {
        const p = JSON.parse(saved);
        current = { 
          views: (p.views || 0) + 1, 
          likes: p.likes || 2412, 
          shares: p.shares || 931, 
          downloads: p.downloads || 715 
        };
      } else {
        current = { views: 10520, likes: 2412, shares: 931, downloads: 715 };
      }
      setStats(current);
      localStorage.setItem(storageKey, JSON.stringify(current));
    } catch (e) {
      setStats({ views: 1, likes: 0, shares: 0, downloads: 0 });
    }
    const timer = setTimeout(() => setIsLoaded(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (h > 0) setProgress(Math.min(100, (window.scrollY / h) * 100));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2000);
  };

  const handleAction = (type) => {
    setStats(prev => {
      const next = { ...prev, [type]: prev[type] + 1 };
      try { localStorage.setItem('cap2035_final_v9', JSON.stringify(next)); } catch(e) {}
      return next;
    });
  };

  const handleShare = async () => {
    const shareData = {
      title: t.titleMain + t.titleSub,
      text: `${t.titleMain} ${t.titleSub} - 2035`,
      url: window.location.href
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        handleAction('shares');
      } else {
        await navigator.clipboard.writeText(window.location.href);
        showToast(t.toastCopy);
        handleAction('shares');
      }
    } catch (err) {
      if (err.name !== 'AbortError') {
        await navigator.clipboard.writeText(window.location.href);
        showToast(t.toastCopy);
      }
    }
  };

  const handleDownload = () => {
    const textContent = [
      t.titleMain, t.titleSub, t.version, '',
      ...t.readingHint, '',
      t.hint, '',
      ...t.sections.flatMap(s => [`[${s.title}]`, ...s.content, '']),
      '--- DECLARATION ---', ...t.declaration, '', `P.S.: ${t.postscript}`
    ].join('\n');
    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `CAP2035_Protocol_${lang.toUpperCase()}.txt`;
    link.click();
    handleAction('downloads');
    showToast(t.toastDownload);
  };

  if (!isLoaded) {
    return (
      <div className="fixed inset-0 bg-black flex flex-col items-center justify-center font-mono text-gray-400 z-[100]">
        <div className="mb-10 w-64 h-0.5 bg-gray-900 overflow-hidden relative">
          <div className="h-full bg-white absolute top-0 left-0 animate-[loading_1.5s_infinite]"></div>
        </div>
        <div className="space-y-2 text-center px-10">
            <p className="tracking-[0.5em] text-[11px] uppercase font-bold text-white">ACCESSING GLOBAL NODE...</p>
            <p className="text-[9px] opacity-30 italic">INITIALIZING MULTI-LINGUAL INTERFACE</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-40 px-6 md:px-0 flex flex-col items-center relative transition-opacity duration-1000 bg-black">
      {/* 顶部进度条 */}
      <div className="fixed top-0 left-0 w-full h-1 bg-transparent z-[60]">
        <div className="h-full bg-white shadow-[0_0_20px_white]" style={{ width: `${progress}%`, transition: 'width 0.15s ease-out' }} />
      </div>

      {toast && (
        <div className="fixed top-8 left-1/2 -translate-x-1/2 z-[100] bg-white text-black px-6 py-2 rounded-full text-xs font-bold tracking-widest shadow-2xl">
          {toast}
        </div>
      )}

      {/* 语言切换导航 */}
      <nav className="fixed top-6 right-6 z-[70] flex gap-2">
        <button 
          onClick={() => setLang('zh')} 
          className={`text-[10px] font-black px-3 py-1 border transition-all ${lang === 'zh' ? 'bg-white text-black border-white' : 'text-gray-500 border-gray-800 hover:border-gray-500'}`}
        >
          中文
        </button>
        <button 
          onClick={() => setLang('en')} 
          className={`text-[10px] font-black px-3 py-1 border transition-all ${lang === 'en' ? 'bg-white text-black border-white' : 'text-gray-500 border-gray-800 hover:border-gray-500'}`}
        >
          EN
        </button>
      </nav>

      <header className="w-full max-w-3xl py-16 md:py-32 space-y-10">
        <div className="flex items-center gap-6 text-[10px] text-gray-500 font-bold uppercase tracking-[0.3em]">
          <div className="flex items-center gap-2">
            <Terminal size={14} />
            <span>SESSION_ID: {Math.random().toString(16).slice(2,10).toUpperCase()}</span>
          </div>
          <span className="ml-auto text-gray-800"><ShieldCheck size={16} /></span>
        </div>
        
        <div className="space-y-4">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-gray-100 tracking-tighter md:tracking-tight leading-none glitch-hover transition-all duration-500">
            {t.titleMain}
          </h1>
          <h2 className="text-xl md:text-3xl lg:text-4xl font-black text-gray-100/70 tracking-tight leading-none italic">
            {t.titleSub}
          </h2>
        </div>

        <div className="flex flex-col gap-6">
           <p className="text-gray-300 font-bold text-sm md:text-xl border-l-2 border-white/20 pl-8 py-2 tracking-wide">
            {t.version}
          </p>
          <div className="flex items-center gap-2 text-[10px] md:text-xs text-red-500 font-mono font-bold tracking-[0.2em] bg-red-500/10 w-fit px-4 py-1.5 border border-red-500/20">
            <AlertTriangle size={14} />
            <span>CRITICAL: DO NOT SEEK CONVENTIONAL LOGIC</span>
          </div>
        </div>
      </header>

      <main className="w-full max-w-3xl space-y-28 md:space-y-48 mb-20">
        {/* 阅读提示区块 */}
        <section className="border border-white/10 p-10 md:p-16 space-y-8 bg-white/[0.02] backdrop-blur-sm">
          {t.readingHint.map((line, idx) => (
            <p key={idx} className={`text-xl md:text-3xl leading-relaxed ${idx < 2 ? 'text-white font-black tracking-tight' : 'text-gray-200 font-medium italic'}`}>
              {line}
            </p>
          ))}
        </section>

        {/* 系统提示 */}
        <section className="bg-white/[0.08] p-10 md:p-16 border-l-8 border-white/40">
          <p className="text-2xl md:text-4xl text-white leading-snug italic font-black tracking-tighter shadow-sm">
            {t.hint}
          </p>
        </section>

        {t.sections.map((s, i) => (
          <article key={i} className="space-y-16">
            <h2 className="text-2xl md:text-4xl font-black text-white flex items-baseline gap-6 border-b border-white/5 pb-4">
              <span className="text-xs md:text-sm text-gray-600 font-mono italic tracking-widest">{lang === 'zh' ? '序列' : 'SEQ'}_{i + 1}</span>
              {s.title}
            </h2>
            <div className="space-y-10">
              {s.content.map((c, j) => (
                <p key={j} className="text-xl md:text-3xl font-medium leading-[1.6] text-gray-100 hover:text-white transition-all duration-300 transform hover:translate-x-3 cursor-default">
                  {c}
                </p>
              ))}
            </div>
          </article>
        ))}

        {/* 终局声明 */}
        <div className="pt-32 border-t-2 border-white/10 space-y-12">
          <div className="text-xs md:text-sm text-gray-500 uppercase tracking-[0.5em] flex items-center gap-4 font-black mb-8">
            <Cpu size={24} className="text-gray-400" /> {lang === 'zh' ? '系统终局声明' : 'SYSTEM FINALE DECLARATION'}
          </div>
          {t.declaration.map((d, i) => (
            <p key={i} className="text-2xl md:text-4xl text-white font-black leading-[1.2] tracking-tighter">
              {d}
            </p>
          ))}
        </div>

        <div className="bg-white/[0.03] p-12 md:p-16 border border-white/10 rounded-xl">
          <p className="text-sm md:text-xl text-gray-300 font-mono leading-relaxed italic">
            <span className="text-white font-black block mb-6 uppercase tracking-[0.3em] text-xs underline underline-offset-8 decoration-white/20">Final Transmission Stream //</span>
            {t.postscript}
          </p>
        </div>
      </main>

      {/* 底部交互栏 */}
      <footer className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[92%] max-w-lg z-[55]">
        <div className="bg-black/95 backdrop-blur-3xl border border-white/20 p-6 rounded-[2rem] flex items-center justify-around shadow-[0_40px_100px_-20px_rgba(0,0,0,1)]">
          <button onClick={() => handleAction('likes')} className="flex flex-col items-center gap-2 group transition-transform active:scale-90">
            <Heart size={28} className="text-gray-400 group-hover:text-red-500 transition-all duration-300" />
            <span className="text-[11px] text-gray-500 font-mono font-bold tracking-widest">{stats.likes.toLocaleString()}</span>
          </button>
          
          <button onClick={handleShare} className="flex flex-col items-center gap-2 group transition-transform active:scale-90">
            <Share2 size={28} className="text-gray-400 group-hover:text-blue-400 transition-all duration-300" />
            <span className="text-[11px] text-gray-500 font-mono font-bold tracking-widest">{stats.shares.toLocaleString()}</span>
          </button>
          
          <button onClick={handleDownload} className="flex flex-col items-center gap-2 group transition-transform active:scale-90">
            <Download size={28} className="text-gray-400 group-hover:text-green-400 transition-all duration-300" />
            <span className="text-[11px] text-gray-500 font-mono font-bold tracking-widest">{stats.downloads.toLocaleString()}</span>
          </button>
          
          <div className="h-10 w-[1px] bg-white/10 mx-2"></div>

          <div className="flex flex-col items-center gap-2 opacity-50">
            <Eye size={28} className="text-gray-400" />
            <span className="text-[11px] text-gray-500 font-mono font-bold tracking-widest">{stats.views.toLocaleString()}</span>
          </div>
        </div>
      </footer>

      {/* 背景装饰 */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 opacity-[0.03] overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[45vw] font-black text-white italic rotate-[15deg] select-none">2035</div>
      </div>
    </div>
  );
};

// --- 初始化 ---
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(App));
