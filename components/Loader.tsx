import React, { useEffect, useRef } from 'react';

interface LoaderProps {
  progress: number;
  task: string;
}

const LOGS = [
  { threshold: 0, color: 'text-green-500', text: 'System: Initializing temporal matrix...' },
  { threshold: 5, color: 'text-cyan-500', text: 'Kernel: Loading quantum dependencies...' },
  { threshold: 10, color: 'text-purple-500', text: 'Network: Connecting to global atomic clock...' },
  { threshold: 15, color: 'text-yellow-500', text: 'Warning: Flux capacitor running hot...' },
  { threshold: 20, color: 'text-blue-400', text: 'Legal: Reviewing causality violation waivers...' },
  { threshold: 25, color: 'text-emerald-500', text: 'Bureaucracy: Faxing request to Ministry of Chronology...' },
  { threshold: 30, color: 'text-orange-500', text: 'Physics: Converting mass to probability...' },
  { threshold: 35, color: 'text-red-400', text: 'Error: Grandfather paradox detected. Suppressing...' },
  { threshold: 42, color: 'text-pink-500', text: 'Assets: Downloading high-res texture for "Sunrise"...' },
  { threshold: 48, color: 'text-indigo-400', text: 'Database: SELECT * FROM future WHERE date = "tomorrow"...' },
  { threshold: 55, color: 'text-lime-500', text: 'Calibration: Adjusting planetary tilt by 0.00001 deg...' },
  { threshold: 62, color: 'text-teal-400', text: 'Networking: Bribing the Time Variance Authority...' },
  { threshold: 68, color: 'text-amber-500', text: 'Logic: Skipping leap seconds to save CPU cycles...' },
  { threshold: 75, color: 'text-fuchsia-400', text: 'Rendering: Polishing the concept of linear time...' },
  { threshold: 82, color: 'text-rose-500', text: 'Security: Encrypting spoilers...' },
  { threshold: 88, color: 'text-sky-300', text: 'Garbage Collection: Deleting "Yesterday"...' },
  { threshold: 94, color: 'text-white', text: 'Finalizing: Coalescing output pixels...' },
  { threshold: 98, color: 'text-green-400', text: 'Success: Future successfully pre-rendered.' },
];

export const Loader: React.FC<LoaderProps> = ({ progress, task }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when progress updates
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [progress]);

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-2xl mx-auto p-8 bg-slate-900/80 border border-cyan-500/30 backdrop-blur-md rounded-lg shadow-2xl relative overflow-hidden">
      
      {/* Background Grid Animation */}
      <div className="absolute inset-0 z-0 opacity-10" 
        style={{ backgroundImage: 'radial-gradient(circle, #06b6d4 1px, transparent 1px)', backgroundSize: '20px 20px' }}
      ></div>

      <div className="z-10 w-full text-center space-y-8">
        
        {/* Spinning Element */}
        <div className="relative w-32 h-32 mx-auto">
          <div className="absolute inset-0 border-4 border-t-cyan-500 border-r-transparent border-b-purple-500 border-l-transparent rounded-full animate-spin" style={{ animationDuration: '3s' }}></div>
          <div className="absolute inset-2 border-4 border-t-transparent border-r-cyan-400 border-b-transparent border-l-purple-400 rounded-full animate-spin" style={{ animationDuration: '2s', animationDirection: 'reverse' }}></div>
          <div className="absolute inset-4 border-2 border-cyan-300 rounded-full opacity-20 animate-pulse"></div>
          <div className="absolute inset-0 flex items-center justify-center font-mono text-xl text-cyan-400 font-bold">
            {Math.round(progress)}%
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white uppercase tracking-widest animate-pulse">
            Calculating Prediction
          </h2>
          <p className="font-mono text-cyan-400 h-6">
            &gt; {task}<span className="animate-blink">_</span>
          </p>
        </div>

        {/* Complex Progress Bars */}
        <div className="space-y-3 w-full">
          {/* Main Progress */}
          <div className="w-full h-4 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
            <div 
              className="h-full bg-gradient-to-r from-cyan-600 via-purple-500 to-cyan-600 transition-all duration-300 relative"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-white/20 animate-[shimmer_1s_infinite] w-full" style={{ backgroundImage: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)', transform: 'skewX(-20deg)' }}></div>
            </div>
          </div>
          
          <div className="flex gap-2">
            <div className="h-1 bg-slate-700 flex-1 rounded overflow-hidden">
               <div className="h-full bg-purple-500 animate-[loading_1.5s_ease-in-out_infinite] w-1/2"></div>
            </div>
            <div className="h-1 bg-slate-700 flex-1 rounded overflow-hidden">
               <div className="h-full bg-cyan-500 animate-[loading_2.3s_ease-in-out_infinite_reverse] w-2/3"></div>
            </div>
            <div className="h-1 bg-slate-700 flex-1 rounded overflow-hidden">
               <div className="h-full bg-green-500 animate-[loading_0.8s_ease-in-out_infinite] w-1/3"></div>
            </div>
          </div>
        </div>

        {/* Fake Console Logs */}
        <div 
          ref={scrollRef}
          className="w-full h-48 bg-black/80 rounded font-mono text-xs text-left p-3 overflow-y-auto border border-slate-700 shadow-inner scroll-smooth"
        >
          {LOGS.map((log, index) => (
             <div 
                key={index} 
                className={`${log.color} mb-1 transition-opacity duration-300`}
                style={{ 
                  display: progress >= log.threshold ? 'block' : 'none',
                  opacity: progress >= log.threshold ? 1 : 0 
                }}
             >
               <span className="opacity-50">[{new Date().toLocaleTimeString()}]</span> {log.text}
             </div>
          ))}
        </div>

      </div>
    </div>
  );
};