import React, { useRef, useEffect } from 'react';

export const ParticleBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];

    // Colors matching the cyan/purple theme
    const colors = [
      'rgba(34, 211, 238,', // cyan-400
      'rgba(192, 132, 252,', // purple-400
      'rgba(255, 255, 255,'  // white
    ];

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;

      constructor() {
        this.x = Math.random() * canvas!.width;
        this.y = Math.random() * canvas!.height;
        this.size = Math.random() * 1.5 + 0.5; // Slightly smaller size range (0.5 to 2.0)
        this.speedX = (Math.random() - 0.5) * 0.2; // Slower horizontal drift
        this.speedY = -Math.random() * 0.4 - 0.1; // Slower upward float
        const colorBase = colors[Math.floor(Math.random() * colors.length)];
        const alpha = Math.random() * 0.5 + 0.1; // More transparent
        this.color = `${colorBase}${alpha})`;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Reset if off screen (bottom to top loop, or rather top boundary check)
        // Since speedY is negative (upwards), check if y < 0
        if (this.y < -10) {
            this.y = canvas!.height + 10;
            this.x = Math.random() * canvas!.width;
        }

        // Horizontal wrap
        if (this.x > canvas!.width + 10) this.x = -10;
        else if (this.x < -10) this.x = canvas!.width + 10;
      }

      draw() {
        if (!ctx) return;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const init = () => {
      particles = [];
      // Lower density: approx 1 particle per 8000 pixels
      const numberOfParticles = Math.min(80, Math.floor((canvas.width * canvas.height) / 8000));
      for (let i = 0; i < numberOfParticles; i++) {
        particles.push(new Particle());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      // Use parent dimensions
      const parent = canvas.parentElement;
      if (parent) {
          canvas.width = parent.clientWidth;
          canvas.height = parent.clientHeight;
      }
      init();
    };

    // Initial setup
    handleResize();
    animate();

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0 mix-blend-screen" />;
};