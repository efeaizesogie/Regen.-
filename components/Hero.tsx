import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { Play, ArrowRight, Cpu, Leaf } from 'lucide-react';

/* --- LIVING GRID SYSTEM --- */
const LivingGridCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    let time = 0;

    const gridSize = 50; // Distance between points
    const points: { x: number; y: number; originX: number; originY: number }[] = [];

    // Initialize Grid
    const initGrid = () => {
        points.length = 0;
        for (let x = 0; x <= width; x += gridSize) {
            for (let y = 0; y <= height; y += gridSize) {
                points.push({ x, y, originX: x, originY: y });
            }
        }
    };
    initGrid();

    const animate = () => {
      time += 0.015;
      ctx.clearRect(0, 0, width, height);
      
      ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = 1;

      points.forEach(p => {
        // 1. Organic Wave Motion
        const noiseX = Math.sin(p.originY * 0.01 + time) * 3;
        const noiseY = Math.cos(p.originX * 0.01 + time) * 3;

        // 2. Mouse Repulsion
        const dx = mouseRef.current.x - p.originX;
        const dy = mouseRef.current.y - p.originY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 200;
        
        let pushX = 0;
        let pushY = 0;

        if (dist < maxDist) {
            const force = (maxDist - dist) / maxDist;
            const angle = Math.atan2(dy, dx);
            pushX = -Math.cos(angle) * force * 40;
            pushY = -Math.sin(angle) * force * 40;
        }

        // Apply positions
        p.x = p.originX + noiseX + pushX;
        p.y = p.originY + noiseY + pushY;

        // Draw Cross
        const size = 2;
        ctx.beginPath();
        ctx.moveTo(p.x - size, p.y);
        ctx.lineTo(p.x + size, p.y);
        ctx.moveTo(p.x, p.y - size);
        ctx.lineTo(p.x, p.y + size);
        ctx.stroke();

        // Optional: Draw connecting lines if close to mouse (Tech feel)
        if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            // Connect to mouse for visual effect? Or just brighten
            ctx.fillStyle = `rgba(130, 255, 180, ${1 - dist/100})`;
            ctx.fillRect(p.x - 1, p.y - 1, 2, 2);
        }
      });

      requestAnimationFrame(animate);
    };

    const animId = requestAnimationFrame(animate);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initGrid();
    };

    const handleMouseMove = (e: MouseEvent) => {
        const rect = canvas.getBoundingClientRect();
        mouseRef.current = {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        };
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('mousemove', handleMouseMove);
        cancelAnimationFrame(animId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-10 pointer-events-none mix-blend-overlay" />;
};

/* --- SCRAMBLE TEXT COMPONENT --- */
const ScrambleText: React.FC<{ children: string; className?: string; hoverTrigger?: boolean }> = ({ children, className = "", hoverTrigger = false }) => {
  const [displayText, setDisplayText] = useState(children);
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*";
  
  const scramble = () => {
    let iterations = 0;
    const interval = setInterval(() => {
      setDisplayText(prev => 
        children.split("")
          .map((char, index) => {
            if (index < iterations) return children[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );

      if (iterations >= children.length) {
        clearInterval(interval);
      }
      iterations += 1/3; // Speed
    }, 30);
  };

  return (
    <span 
        className={className} 
        onMouseEnter={hoverTrigger ? scramble : undefined}
    >
      {displayText}
    </span>
  );
};

export const Hero: React.FC<{ onGetStarted?: () => void }> = ({ onGetStarted }) => {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const scale = useTransform(scrollY, [0, 1000], [1, 1.2]);
  
  // Mouse parallax for text
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 50, damping: 20 });
  const springY = useSpring(y, { stiffness: 50, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    x.set((clientX / innerWidth - 0.5) * -15);
    y.set((clientY / innerHeight - 0.5) * -15);
  };

  return (
    <section 
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-stone-900 text-white"
      onMouseMove={handleMouseMove}
    >
      {/* 1. Dynamic Video Background */}
      <motion.div style={{ scale }} className="absolute inset-0 z-0">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          poster="https://images.pexels.com/photos/167699/pexels-photo-167699.jpeg"
          className="w-full h-full object-cover opacity-60"
        >
          <source src="https://videos.pexels.com/video-files/2887463/2887463-uhd_2560_1440_24fps.mp4" type="video/mp4" />
        </video>
        {/* Cinematic Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/20 to-stone-900/60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
      </motion.div>

      {/* 2. Interactive Living Grid Overlay */}
      <LivingGridCanvas />

      <div className="relative z-20 container mx-auto px-6 text-center">
        <motion.div style={{ x: springX, y: springY }}>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mb-8 flex justify-center"
          >
            <div className="py-2 px-6 rounded-full border border-white/10 bg-white/5 backdrop-blur-md flex items-center gap-3 shadow-[0_0_20px_rgba(57,164,99,0.2)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-nature-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-nature-500"></span>
              </span>
              <span className="text-xs font-medium tracking-[0.2em] uppercase text-nature-100/80">
                System Status: Regenerating
              </span>
            </div>
          </motion.div>

          {/* 3. Unique Text Interaction */}
          <h1 className="font-serif text-6xl md:text-8xl lg:text-[11rem] leading-[0.85] mb-10 tracking-tight drop-shadow-2xl text-white select-none">
            <div className="block hover:text-nature-400 transition-colors duration-500 cursor-default group">
                <span className="inline-block group-hover:-translate-y-2 transition-transform duration-500 ease-out">Nature</span>
                <Leaf className="inline-block w-8 h-8 md:w-16 md:h-16 ml-2 text-nature-500 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-500" />
            </div>
            <div className="flex items-center justify-center gap-4">
                <span className="italic font-light text-nature-300 font-serif text-4xl md:text-7xl">&</span>
                <div className="relative group cursor-default">
                    <span className="group-hover:opacity-0 transition-opacity duration-0">Tech</span>
                    <span className="absolute left-0 top-0 opacity-0 group-hover:opacity-100 font-mono text-nature-200 tracking-tighter transition-opacity duration-0">
                        <ScrambleText hoverTrigger>Tech</ScrambleText>
                    </span>
                    <Cpu className="absolute -right-12 md:-right-20 top-1/2 -translate-y-1/2 w-6 h-6 md:w-12 md:h-12 text-nature-200 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-300" />
                </div>
            </div>
          </h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
            className="text-lg md:text-2xl text-stone-300 max-w-2xl mx-auto mb-14 font-light leading-relaxed mix-blend-screen"
          >
            We engineer regenerative systems that breathe life back into the planet, 
            merging <span className="text-white font-normal">ancient wisdom</span> with <span className="text-white font-normal">future-tech</span>.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <button onClick={onGetStarted} className="group relative h-14 px-8 rounded-full bg-nature-600/90 hover:bg-nature-600 text-white overflow-hidden shadow-[0_0_40px_-10px_rgba(57,164,99,0.5)] transition-all hover:scale-105 backdrop-blur-sm" id="hero-join-btn">
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
              <span className="relative z-10 flex items-center gap-2 font-medium text-lg">
                Join the Movement <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            
            <button className="group flex items-center gap-3 px-8 h-14 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white font-medium text-lg hover:bg-white/10 transition-all hover:scale-105 hover:border-white/20">
              <div className="w-8 h-8 rounded-full bg-white text-stone-900 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play size={12} fill="currentColor" />
              </div>
              Watch Manifesto
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        style={{ opacity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-20"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-white/30 to-transparent relative overflow-hidden">
            <motion.div 
                animate={{ y: ["-100%", "100%"] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="absolute top-0 left-0 w-full h-1/2 bg-nature-400 blur-[1px]"
            />
        </div>
      </motion.div>
    </section>
  );
};