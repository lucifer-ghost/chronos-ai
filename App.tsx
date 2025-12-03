import React, { useState, useEffect, useRef, useMemo } from 'react';
import { DAYS, DayOfWeek } from './types';
import { Button } from './components/Button';
import { Loader } from './components/Loader';
import { ParticleBackground } from './components/ParticleBackground';
import { MatrixBackground } from './components/MatrixBackground';
import { TypingText } from './components/TypingText';
import { StatusIndicator } from './components/StatusIndicator';
import { generateTemporalExplanation } from './services/geminiService';

// Fake loading tasks to display
const TASKS = [
  "Initializing Chrono-Engine v9.2...",
  "Calibrating Flux Capacitor...",
  "Fetching Weather Data from Mars...",
  "Consulting the Ancient Calendars...",
  "Parsing 4D Vector Space...",
  "Aligning Chakras with Server Time...",
  "Downloading 'Tomorrow' asset pack...",
  "Verifying with ISO-8601 Council...",
  "Simulating Universe Outcomes (1/14,000,605)...",
  "Buffering Temporal Causality...",
  "Applying Leap Year Heuristics...",
  "Generating Quantum Explanation...",
  "Finalizing Prediction..."
];

const App: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState<DayOfWeek | null>(null);
  const [isPredicting, setIsPredicting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTask, setCurrentTask] = useState(TASKS[0]);
  const [result, setResult] = useState<DayOfWeek | null>(null);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [isFetched, setIsFetched] = useState(false);

  // Sound effects refs
  const audioContextRef = useRef<AudioContext | null>(null);

  // Memoize System ID to prevent flickering during re-renders
  const systemId = useMemo(() => Math.random().toString(36).substring(7).toUpperCase(), []);

  const getNextDay = (day: DayOfWeek): DayOfWeek => {
    const currentIndex = DAYS.indexOf(day);
    const nextIndex = (currentIndex + 1) % DAYS.length;
    return DAYS[nextIndex];
  };

  const initializeAudio = () => {
    if (!audioContextRef.current) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        audioContextRef.current = new AudioContextClass();
      }
    }
    // Resume if suspended
    if (audioContextRef.current?.state === 'suspended') {
      audioContextRef.current.resume().catch(e => console.error("Audio resume failed", e));
    }
  };

  const playSelectionSound = () => {
    initializeAudio();
    const ctx = audioContextRef.current;
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      // Futuristic "Blip" sound
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.1);

      // Quick envelope
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.1);
    } catch (e) {
      console.error("Error playing selection sound", e);
    }
  };

  const handleDaySelect = (day: DayOfWeek) => {
    playSelectionSound();
    setSelectedDay(day);
    setResult(null);
    setExplanation(null);
    setIsPredicting(false);
    setProgress(0);
    setIsFetched(false);
  };

  const startPrediction = () => {
    if (!selectedDay) return;
    
    initializeAudio();

    setIsPredicting(true);
    setProgress(0);
    setResult(null);
    
    // Trigger Gemini API call in background immediately
    const nextDay = getNextDay(selectedDay);
    generateTemporalExplanation(selectedDay, nextDay).then((text) => {
      setExplanation(text);
      setIsFetched(true);
    });
  };

  const playSuccessSound = () => {
    const ctx = audioContextRef.current;
    if (!ctx) return;

    try {
      // Master gain for this event
      const masterGain = ctx.createGain();
      masterGain.gain.value = 0.15; // Moderate volume
      masterGain.connect(ctx.destination);

      // Retro Arpeggio Notes (C Major 9ish: C5, E5, G5, B5, D6)
      const frequencies = [523.25, 659.25, 783.99, 987.77, 1174.66];
      
      frequencies.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const noteGain = ctx.createGain();
        
        // Alternate waveforms for texture
        osc.type = index % 2 === 0 ? 'square' : 'sawtooth';
        
        // Staggered start times for arpeggio effect
        const startTime = ctx.currentTime + (index * 0.08);
        const duration = 0.6;

        osc.frequency.setValueAtTime(freq, startTime);
        
        // Envelope: Fast attack, exponential decay
        noteGain.gain.setValueAtTime(0, startTime);
        noteGain.gain.linearRampToValueAtTime(0.4, startTime + 0.05);
        noteGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

        osc.connect(noteGain);
        noteGain.connect(masterGain);

        osc.start(startTime);
        osc.stop(startTime + duration);
      });

      // Bass "Thud" / Impact
      const bassOsc = ctx.createOscillator();
      const bassGain = ctx.createGain();
      bassOsc.type = 'triangle';
      bassOsc.frequency.setValueAtTime(150, ctx.currentTime);
      bassOsc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.4);
      
      bassGain.gain.setValueAtTime(0.6, ctx.currentTime);
      bassGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);

      bassOsc.connect(bassGain);
      bassGain.connect(masterGain);
      bassOsc.start(ctx.currentTime);
      bassOsc.stop(ctx.currentTime + 0.4);

    } catch (e) {
      console.error("Error playing sound", e);
    }
  };

  // Effect to play sound when result appears
  useEffect(() => {
    if (!isPredicting && result) {
      playSuccessSound();
    }
  }, [isPredicting, result]);

  useEffect(() => {
    if (isPredicting) {
      // Total parody duration: 12 seconds (12000ms)
      const TOTAL_DURATION = 12000; 
      const INTERVAL = 100; // Update every 100ms
      const steps = TOTAL_DURATION / INTERVAL;
      let currentStep = 0;

      const timer = setInterval(() => {
        currentStep++;
        const newProgress = Math.min((currentStep / steps) * 100, 100);
        setProgress(newProgress);

        // Update tasks based on progress thresholds
        const taskIndex = Math.floor((newProgress / 100) * (TASKS.length - 1));
        setCurrentTask(TASKS[taskIndex]);

        // Finish condition
        if (currentStep >= steps) {
          // Only finish if we also have the API result (likely yes after 12s)
          if (isFetched) {
            clearInterval(timer);
            setIsPredicting(false);
            setResult(getNextDay(selectedDay!));
          } else {
            // If API is still slow (unlikely), keep at 99%
            setProgress(99);
            setCurrentTask("Waiting for Neural Network Convergence...");
          }
        }
      }, INTERVAL);
      
      return () => clearInterval(timer);
    }
  }, [isPredicting, isFetched, selectedDay]);

  // Fallback to ensure it finishes if API takes forever (or fails handled in service)
  useEffect(() => {
     if (isPredicting && progress >= 99 && isFetched) {
         setResult(getNextDay(selectedDay!));
         setIsPredicting(false);
     }
  }, [isFetched, progress, isPredicting, selectedDay]);


  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 scanline relative overflow-x-hidden">
      
      {/* Background Layer: Matrix Rain */}
      <MatrixBackground />

      {/* Overlay Effects from index.html (CRT) */}
      <div className="crt-scanlines pointer-events-none fixed inset-0 z-50 opacity-20"></div>
      <div className="crt-vignette pointer-events-none fixed inset-0 z-50"></div>
      
      {/* Header */}
      <header className="p-6 border-b border-slate-800 bg-slate-950/50 backdrop-blur sticky top-0 z-50">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-cyan-500 rounded-full animate-pulse shadow-[0_0_20px_rgba(6,182,212,0.6)]"></div>
            <h1 className="text-2xl font-bold tracking-tighter uppercase font-mono crt-rgb-split">
              Chronos<span className="text-cyan-400">.ai</span>
            </h1>
          </div>
          <div className="text-xs font-mono text-slate-500 hidden sm:flex items-center gap-4">
            <span>V 6.9.69 - beta</span>
            
            <StatusIndicator 
              label="NET_UPLINK" 
              color="orange" 
              tooltipText="Network Uplink: ACTIVE"
            />

            <span className="text-slate-700">//</span>

            <StatusIndicator 
              label="QUANTUM CORE ONLINE" 
              color="green" 
              tooltipText="Quantum Core System: ONLINE"
            />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 pb-24 flex flex-col items-center min-h-[80vh] justify-center crt-flicker relative z-10">
        
        {/* State: IDLE - Selection */}
        {!isPredicting && !result && (
          <div className="w-full max-w-4xl space-y-12 animate-[fadeIn_0.5s_ease-out]">
            <div className="text-center space-y-4">
              <h2 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 animate-[gradient_6s_linear_infinite] bg-[length:200%_auto]">
                PREDICT THE FUTURE
              </h2>
              
              <div className="max-w-2xl mx-auto text-lg min-h-[3.5rem] flex items-center justify-center">
                <TypingText 
                  text="Select a temporal point of origin (Today). Our supercomputer will calculate the subsequent solar cycle using advanced heuristics and Gemini AI."
                  speed={20}
                  className="text-slate-400"
                />
              </div>

            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {DAYS.map((day) => (
                <button
                  key={day}
                  onClick={() => handleDaySelect(day)}
                  className={`
                    p-4 rounded-xl border transition-all duration-500 ease-out font-mono font-bold text-sm tracking-widest uppercase
                    ${selectedDay === day 
                      ? 'bg-cyan-900/50 border-cyan-400 text-cyan-300 shadow-[0_0_30px_rgba(34,211,238,0.3)] scale-105' 
                      : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:scale-105 hover:border-cyan-400 hover:text-cyan-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:bg-slate-800'}
                  `}
                >
                  {day}
                </button>
              ))}
            </div>

            <div className="flex justify-center pt-8">
              <Button 
                onClick={startPrediction} 
                disabled={!selectedDay}
                className="text-xl px-12 py-6"
              >
                INITIATE PREDICTION PROTOCOL
              </Button>
            </div>
          </div>
        )}

        {/* State: PREDICTING - Loading Parody */}
        {isPredicting && (
          <Loader progress={progress} task={currentTask} />
        )}

        {/* State: RESULT - Success */}
        {!isPredicting && result && (
          <div className="w-full max-w-3xl space-y-8 animate-[zoomIn_0.5s_ease-out]">
            <div className="bg-slate-800/80 border border-cyan-500/50 rounded-2xl p-8 md:p-12 text-center shadow-[0_0_100px_rgba(6,182,212,0.15)] relative overflow-hidden">
               
               {/* Custom Canvas Particle Effect */}
               <ParticleBackground />

               {/* Static background pattern */}
               <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] z-0"></div>

              <div className="relative z-10 space-y-6">
                <div className="inline-block px-4 py-1 bg-green-900/50 text-green-400 rounded-full text-xs font-mono mb-4 border border-green-700">
                  CONFIDENCE SCORE: 99.9999%
                </div>
                
                <h3 className="text-xl text-slate-400 font-mono">
                  If today is <span className="text-white border-b border-white pb-1">{selectedDay}</span>, the next day is:
                </h3>
                
                <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-br from-cyan-300 via-white to-purple-300 drop-shadow-[0_0_25px_rgba(0,255,255,0.5)] animate-pop-in">
                  {result}
                </h1>

                <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-500 to-transparent my-8"></div>

                <div className="text-left bg-slate-900/50 p-6 rounded-lg border border-slate-700 backdrop-blur-sm">
                  <h4 className="text-xs font-mono text-purple-400 mb-2 uppercase tracking-widest">Scientific Explanation (Generated by AI)</h4>
                  <p className="font-serif italic text-slate-300 leading-relaxed text-lg">
                    "{explanation}"
                  </p>
                </div>

                <div className="pt-8 flex flex-col md:flex-row gap-4 justify-center">
                  <Button variant="primary" onClick={startPrediction} className="w-full md:w-auto">
                    Retry Prediction
                  </Button>
                  <Button variant="secondary" onClick={() => handleDaySelect(DAYS[0])} className="w-full md:w-auto">
                    Predict Another Day
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 w-full p-2 bg-slate-950 text-center text-[10px] text-slate-600 font-mono border-t border-slate-900 z-50 flex flex-wrap justify-center items-center gap-1">
        <span>SYSTEM ID: {systemId} // </span>
        <span className="text-red-500 animate-pulse font-bold tracking-wider">USE FOR ONLY CRITICAL SCHEDULING</span>
        <span> // </span>
        <span className="text-cyan-400 animate-pulse drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] font-bold">CREATED BY: GHOST</span>
        <span> // </span>
        <span className="text-purple-400 animate-pulse delay-75 drop-shadow-[0_0_8px_rgba(168,85,247,0.8)] font-bold">POWERED BY: AI</span>
      </footer>
    </div>
  );
};

export default App;