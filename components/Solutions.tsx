import React from 'react';
import { Section, FadeIn } from './UI';
import { Sun, Leaf, Droplets, Recycle } from 'lucide-react';
import { motion } from 'framer-motion';

const SolutionCard: React.FC<{ title: string; desc: string; icon: React.ReactNode; index: number }> = ({ title, desc, icon, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    whileHover={{ y: -5 }}
    viewport={{ once: true }}
    className="bg-nature-50 dark:bg-forest-950 p-8 rounded-3xl border border-nature-100 dark:border-forest-800 hover:border-nature-300 dark:hover:border-nature-500 hover:shadow-lg hover:shadow-nature-200/50 dark:hover:shadow-black/20 transition-all duration-300 group cursor-default"
  >
    <div className="w-12 h-12 bg-white dark:bg-forest-850 rounded-2xl flex items-center justify-center text-nature-600 mb-6 group-hover:bg-nature-600 group-hover:text-white transition-colors duration-300">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-stone-800 dark:text-stone-100 mb-3">{title}</h3>
    <p className="text-stone-600 dark:text-stone-300 leading-relaxed text-sm">{desc}</p>
  </motion.div>
);

export const Solutions: React.FC = () => {
  return (
    <Section className="bg-white dark:bg-forest-900 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <FadeIn>
            <h2 className="font-serif text-4xl text-stone-900 dark:text-white mb-4">Nature + Technology</h2>
            <p className="text-stone-600 dark:text-stone-300 text-lg">We merge biomimicry with advanced engineering to create systems that function like living organisms.</p>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <SolutionCard 
            index={0}
            title="Clean Energy"
            desc="Solar and wind solutions that integrate seamlessly into landscapes, maximizing output while preserving habitat."
            icon={<Sun size={24} />}
          />
          <SolutionCard 
            index={1}
            title="Carbon Capture"
            desc="Bio-based filtration systems that turn atmospheric carbon into solid building materials."
            icon={<Leaf size={24} />}
          />
          <SolutionCard 
            index={2}
            title="Water Restoration"
            desc="Smart filtration networks that purify waterways and monitor aquatic health in real-time."
            icon={<Droplets size={24} />}
          />
          <SolutionCard 
            index={3}
            title="Circular Economy"
            desc="Software platforms that track material lifecycles to ensure zero waste production chains."
            icon={<Recycle size={24} />}
          />
        </div>
      </div>
    </Section>
  );
};
