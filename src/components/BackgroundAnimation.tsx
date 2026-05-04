export default function BackgroundAnimation() {
  return (
    <div className="fixed inset-0 min-h-screen w-full pointer-events-none overflow-hidden" style={{ zIndex: -1 }}>
      {/* Ambient Gradient Glows (SaaS / Professional Aesthetic) */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px] animate-[pulse_8s_ease-in-out_infinite_alternate]"></div>
      <div className="absolute right-[-5%] bottom-[-5%] w-[60%] h-[60%] bg-secondary/15 rounded-full blur-[120px] animate-[pulse_12s_ease-in-out_infinite_alternate_reverse]"></div>
      <div className="absolute top-[40%] left-[30%] w-[40%] h-[40%] bg-emerald-500/10 rounded-full blur-[120px] animate-[pulse_10s_ease-in-out_infinite_alternate]"></div>

      {/* Subtle, Professional Floating Developer Symbols */}
      <div className="absolute top-[20%] left-[15%] text-slate-300/50 text-4xl font-mono font-medium animate-[floatUp_25s_infinite_linear]">{'< />'}</div>
      <div className="absolute top-[70%] right-[15%] text-slate-300/50 text-5xl font-mono font-medium animate-[floatUp_30s_infinite_linear]">{'{}'}</div>
      <div className="absolute bottom-[20%] left-[25%] text-slate-300/50 text-3xl font-mono font-medium animate-[floatUp_20s_infinite_linear]">{'()'}</div>
      <div className="absolute top-[40%] right-[30%] text-slate-300/40 text-6xl font-mono font-medium animate-[floatUp_35s_infinite_linear]">{'/'}</div>
      <div className="absolute top-[80%] left-[40%] text-slate-300/40 text-4xl font-mono font-medium animate-[floatUp_28s_infinite_linear]">{'*'}</div>
    </div>
  );
}
