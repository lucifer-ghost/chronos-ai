import React, { useEffect, useRef } from 'react';

export const MatrixBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    
    const setSize = () => {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    };
    setSize();

    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()';
    const katakana = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン';
    const chars = (letters + katakana).split('');
    
    const fontSize = 16;
    let columns = width / fontSize;
    
    let drops: number[] = [];
    
    const initDrops = () => {
        columns = width / fontSize;
        drops = [];
        for(let x = 0; x < columns; x++) {
            drops[x] = Math.random() * -100; // Start at random positions above screen
        }
    };
    initDrops();

    const draw = () => {
      // Trail effect - low opacity black fill
      ctx.fillStyle = 'rgba(15, 23, 42, 0.05)'; // slate-900 base
      ctx.fillRect(0, 0, width, height);
      
      ctx.font = fontSize + 'px monospace';
      
      for(let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        
        // Random colors: Mix of matrix green and cyber cyan
        const isCyan = Math.random() > 0.6;
        ctx.fillStyle = isCyan ? 'rgba(34, 211, 238, 0.8)' : 'rgba(34, 197, 94, 0.8)';
        
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        
        // Reset drop to top randomly
        if(drops[i] * fontSize > height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const intervalId = setInterval(draw, 33);

    const handleResize = () => {
        setSize();
        initDrops();
    };

    window.addEventListener('resize', handleResize);

    return () => {
        clearInterval(intervalId);
        window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0 opacity-15" />;
};