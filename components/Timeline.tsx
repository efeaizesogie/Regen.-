import React, { useRef } from 'react';
import { Section } from './UI';
import { motion, useScroll, useTransform } from 'framer-motion';

const Step: React.FC<{ number: string; title: string; desc: string; align: 'left' | 'right' }> = ({ number, title, desc, align }) => {
  return (
    <div className={`flex items-center justify-between w-full mb-24 relative z-10 ${align === 'right' ? 'flex-row-reverse' : ''}`}>
      <div className="w-5/12"></div>
      
      {/* Center Node */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-nature-600 rounded-full border-4 border-white dark:border-forest-950 shadow-lg flex items-center justify-center z-20">
         <div className="w-2 h-2 bg-white rounded-full" />
      </div>

      <motion.div 
        initial={{ opacity: 0, x: align === 'left' ? -50 : 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: "-100px" }}
        className={`w-5/12 bg-white dark:bg-forest-850 p-8 rounded-2xl shadow-xl shadow-stone-200/40 dark:shadow-black/20 border-l-4 border-nature-500 ${align === 'right' ? 'text-right' : 'text-left'}`}
      >
        <span className="text-6xl font-serif text-nature-100 dark:text-forest-800/40 absolute top-2 opacity-50 select-none -z-10 font-bold transform -translate-y-4">{number}</span>
        <h3 className="text-2xl font-bold text-stone-800 dark:text-stone-100 mb-2">{title}</h3>
        <p className="text-stone-600 dark:text-stone-300">{desc}</p>
      </motion.div>
    </div>
  );
};

export const Timeline: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress specifically for the steps container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <Section className="bg-nature-50/50 dark:bg-forest-950/40 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20 relative z-20">
          <h2 className="font-serif text-4xl md:text-5xl text-stone-900 dark:text-white mb-4">How It Works</h2>
          <p className="text-stone-600 dark:text-stone-300 max-w-xl mx-auto">A systematic approach to regenerating ecosystems while maintaining industrial efficiency.</p>
        </div>

        {/* Steps Container - Added mt-12 to strictly separate it from header */}
        <div ref={containerRef} className="relative hidden md:block max-w-5xl mx-auto mt-16">
          
          {/* Vertical Line - Absolute relative to Steps Container */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-stone-200 dark:bg-forest-800 -translate-x-1/2 z-0">
             <motion.div style={{ height }} className="w-full bg-nature-500 origin-top" />
          </div>

          <div className="py-12 relative z-10">
            <Step 
              number="01" 
              title="Audit & Analyze" 
              desc="We deploy IoT sensors to measure your current environmental footprint with pinpoint accuracy." 
              align="left" 
            />
            <Step 
              number="02" 
              title="Reduction Strategy" 
              desc="AI-driven algorithms suggest immediate operational changes to drastically cut waste and energy." 
              align="right" 
            />
            <Step 
              number="03" 
              title="Active Restoration" 
              desc="We implement on-site regenerative projects, from carbon-sinking landscaping to water recycling." 
              align="left" 
            />
            <Step 
              number="04" 
              title="Real-time Tracking" 
              desc="Monitor ecosystem recovery through our dashboard, verifying your impact transparently." 
              align="right" 
            />
          </div>
        </div>

        {/* Mobile Fallback (Simple List) */}
        <div className="md:hidden space-y-8 mt-12">
           {[1, 2, 3, 4].map((i) => (
             <div key={i} className="bg-white dark:bg-forest-850 p-6 rounded-xl shadow-md border-l-4 border-nature-500">
                <span className="text-nature-600 dark:text-nature-400 font-bold block mb-2">Step 0{i}</span>
                <p className="text-stone-600 dark:text-stone-300">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
             </div>
           ))}
        </div>

      </div>
    </Section>
  );
};