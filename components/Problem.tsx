import React from 'react';
import { Section, FadeIn } from './UI';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { year: '2020', co2: 420 },
  { year: '2021', co2: 425 },
  { year: '2022', co2: 430 },
  { year: '2023', co2: 422 },
  { year: '2024', co2: 415 },
  { year: '2025', co2: 405 },
  { year: '2026', co2: 390 },
];

export const Problem: React.FC = () => {
  return (
    <Section className="bg-stone-50 dark:bg-forest-950 transition-colors duration-300">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        
        {/* Left: Content */}
        <FadeIn direction="right">
          <h2 className="text-sm font-bold tracking-widest text-nature-600 uppercase mb-3">The Challenge</h2>
          <h3 className="font-serif text-4xl md:text-5xl text-stone-900 dark:text-white mb-6 leading-tight">
            The climate isn't waiting. <br />
            <span className="italic text-nature-700 dark:text-nature-400">Neither are we.</span>
          </h3>
          <p className="text-lg text-stone-600 dark:text-stone-300 mb-6 leading-relaxed">
            Industrial extraction has pushed our ecosystems to the brink. 
            Traditional sustainability aims to do "less harm," but that's no longer enough.
            We need to actively remove carbon, restore biodiversity, and heal the soil.
          </p>
          <div className="flex gap-8 border-t border-stone-200 dark:border-forest-850 pt-6">
            <div>
              <span className="block text-3xl font-serif text-nature-700 dark:text-nature-400">50%</span>
              <span className="text-sm text-stone-500 dark:text-stone-400">Less Emissions Needed</span>
            </div>
            <div>
              <span className="block text-3xl font-serif text-nature-700 dark:text-nature-400">1.5°C</span>
              <span className="text-sm text-stone-500 dark:text-stone-400">Critical Threshold</span>
            </div>
          </div>
        </FadeIn>

        {/* Right: Chart */}
        <FadeIn direction="left" className="h-[400px] w-full bg-white dark:bg-forest-850 rounded-3xl p-6 shadow-xl shadow-stone-200/50 dark:shadow-black/20 border border-stone-100 dark:border-forest-750 relative overflow-hidden transition-colors duration-300">
           <div className="absolute top-6 left-6 z-10">
             <h4 className="font-bold text-stone-800 dark:text-stone-150">Projected Impact</h4>
             <p className="text-xs text-stone-500 dark:text-stone-400">Global CO2 Reduction with Regenerative Tech</p>
           </div>
           <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 80, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorCo2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#39a463" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#39a463" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
              <YAxis hide />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.15)', backgroundColor: '#1c1917', color: '#fff' }}
                itemStyle={{ color: '#39a463' }}
              />
              <Area 
                type="monotone" 
                dataKey="co2" 
                stroke="#39a463" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorCo2)" 
                animationDuration={2000}
              />
            </AreaChart>
          </ResponsiveContainer>
        </FadeIn>

      </div>
    </Section>
  );
};
