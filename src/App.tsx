import { useState } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Zap, Github, ExternalLink } from 'lucide-react';

export default function App() {
  const [currentScore, setCurrentScore] = useState(0);

  return (
    <div className="min-h-screen bg-[#050505] relative overflow-hidden font-sans">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-fuchsia-500/10 blur-[120px] rounded-full pointer-events-none"></div>
      
      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

      <header className="relative z-10 pt-12 pb-8 px-6 flex flex-col items-center">
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex items-center gap-3 mb-2"
        >
          <div className="p-2 bg-cyan-500/20 rounded-lg border border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
            <Zap className="text-cyan-400" size={24} fill="currentColor" />
          </div>
          <h1 className="text-5xl font-black tracking-tighter italic uppercase text-white">
            Neon <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">Pulse</span>
          </h1>
        </motion.div>
        <p className="text-slate-500 font-mono text-xs uppercase tracking-[0.3em]">Snake & Synthwave Experience</p>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-6 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Info & Stats */}
        <div className="lg:col-span-3 space-y-8 order-2 lg:order-1">
          <motion.div 
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="p-6 bg-slate-900/40 rounded-2xl border border-slate-800 backdrop-blur-md"
          >
            <h2 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-500"></div> System Status
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <span className="text-xs text-slate-500 uppercase">Core Temp</span>
                <span className="text-sm font-mono text-cyan-400">42°C</span>
              </div>
              <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                <div className="w-[42%] h-full bg-cyan-500 shadow-[0_0_8px_cyan]"></div>
              </div>
              
              <div className="flex justify-between items-end">
                <span className="text-xs text-slate-500 uppercase">Neural Link</span>
                <span className="text-sm font-mono text-fuchsia-400">Stable</span>
              </div>
              <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                <div className="w-[88%] h-full bg-fuchsia-500 shadow-[0_0_8px_fuchsia]"></div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="p-6 bg-slate-900/40 rounded-2xl border border-slate-800 backdrop-blur-md"
          >
            <h2 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-4">Instructions</h2>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex gap-3">
                <span className="text-cyan-500 font-bold">01</span>
                <span>Use arrow keys to navigate the data stream.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-cyan-500 font-bold">02</span>
                <span>Collect magenta nodes to expand your buffer.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-cyan-500 font-bold">03</span>
                <span>Avoid boundary collisions at all costs.</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Center Column: Game */}
        <div className="lg:col-span-6 flex justify-center order-1 lg:order-2">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", damping: 20 }}
          >
            <SnakeGame onScoreChange={setCurrentScore} />
          </motion.div>
        </div>

        {/* Right Column: Music Player */}
        <div className="lg:col-span-3 space-y-8 order-3">
          <motion.div
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <MusicPlayer />
          </motion.div>

          <motion.div 
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="p-6 bg-slate-900/40 rounded-2xl border border-slate-800 backdrop-blur-md"
          >
            <h2 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-4">Live Feed</h2>
            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <div className="w-1 h-10 bg-cyan-500 rounded-full"></div>
                <div>
                  <p className="text-xs text-white font-bold">New High Score Potential</p>
                  <p className="text-[10px] text-slate-500 font-mono">Current session showing 98% efficiency.</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <div className="w-1 h-10 bg-fuchsia-500 rounded-full"></div>
                <div>
                  <p className="text-xs text-white font-bold">Audio Sync Active</p>
                  <p className="text-[10px] text-slate-500 font-mono">BPM matched to game speed vector.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      <footer className="relative z-10 py-8 px-6 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-slate-500 hover:text-cyan-400 transition-colors cursor-pointer">
            <Github size={18} />
            <span className="text-xs font-mono uppercase tracking-widest">Source</span>
          </div>
          <div className="flex items-center gap-2 text-slate-500 hover:text-fuchsia-400 transition-colors cursor-pointer">
            <ExternalLink size={18} />
            <span className="text-xs font-mono uppercase tracking-widest">Docs</span>
          </div>
        </div>
        <p className="text-[10px] text-slate-600 font-mono uppercase tracking-[0.2em]">
          © 2024 NEON PULSE PROTOCOL // ALL RIGHTS RESERVED
        </p>
      </footer>
    </div>
  );
}
