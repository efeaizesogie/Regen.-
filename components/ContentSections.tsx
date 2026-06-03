import React, { useState } from 'react';
import { Section, FadeIn, Button } from './UI';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Star, Heart, BookOpen, ChevronDown } from 'lucide-react';

/* --- VALUES --- */
export const Values: React.FC = () => {
  const principles = [
    { title: "Regeneration over Extraction", text: "We assume responsibility for what we take, ensuring we give back more." },
    { title: "Radical Transparency", text: "Data should be open. Impact should be verifiable, not just marketed." },
    { title: "Community Driven", text: "Solutions work best when the people living with them help design them." },
    { title: "Long-term Thinking", text: "We build for the next century, not the next quarter." }
  ];

  return (
    <Section className="bg-nature-50 dark:bg-forest-900 transition-colors duration-300">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-8 lg:gap-16">
        {/* Adjusted mobile spacing and sticky positioning */}
        <div className="font-serif text-4xl md:text-6xl text-stone-900 dark:text-white leading-tight lg:sticky lg:top-32 self-start mb-12 lg:mb-0">
          Principles that <br/> <span className="text-nature-600 dark:text-nature-400 italic">guide us.</span>
        </div>
        <div className="space-y-12">
          {principles.map((p, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="group">
                <h3 className="text-2xl font-bold text-stone-800 dark:text-stone-100 mb-3 group-hover:text-nature-600 dark:group-hover:text-nature-400 transition-colors">{p.title}</h3>
                <p className="text-lg text-stone-600 dark:text-stone-300 leading-relaxed">{p.text}</p>
                <div className="h-px w-full bg-stone-300 dark:bg-forest-800 mt-8 group-hover:bg-nature-400 transition-colors" />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </Section>
  );
};

/* --- COMMUNITY --- */
export const Community: React.FC = () => {
  return (
    <Section className="bg-white dark:bg-forest-950 overflow-hidden py-16 transition-colors duration-300">
      <div className="mb-12 text-center">
        <h2 className="text-sm font-bold tracking-widest text-stone-400 dark:text-forest-400 uppercase">Trusted by Partners</h2>
      </div>
      {/* Infinite Scroll Marquee */}
      <div className="flex w-full overflow-hidden">
        <motion.div 
          className="flex gap-16 items-center whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, ease: "linear", repeat: Infinity }}
        >
          {[...Array(2)].map((_, i) => (
             <React.Fragment key={i}>
                <span className="text-3xl font-serif font-bold text-stone-300 dark:text-forest-800">EcoLabs</span>
                <span className="text-3xl font-serif font-bold text-stone-300 dark:text-forest-800">GreenFuture</span>
                <span className="text-3xl font-serif font-bold text-stone-300 dark:text-forest-800">BioTech</span>
                <span className="text-3xl font-serif font-bold text-stone-300 dark:text-forest-800">PlanetFirst</span>
                <span className="text-3xl font-serif font-bold text-stone-300 dark:text-forest-800">RegenSys</span>
                <span className="text-3xl font-serif font-bold text-stone-300 dark:text-forest-800">NatureCapital</span>
             </React.Fragment>
          ))}
        </motion.div>
      </div>
      
      <div className="container mx-auto px-6 mt-20 text-center max-w-4xl">
         <FadeIn>
            <Star className="w-8 h-8 text-nature-400 mx-auto mb-6" fill="currentColor" />
            <blockquote className="font-serif text-2xl md:text-4xl text-stone-800 dark:text-stone-100 italic leading-snug">
              "Regen isn't just a service provider; they are the architects of a breathable future for our city."
            </blockquote>
            <cite className="block mt-6 text-sm font-bold text-stone-500 dark:text-stone-400 not-italic">- Sarah Jenkins, City Planner</cite>
         </FadeIn>
      </div>
    </Section>
  );
};

/* --- EDUCATION --- */
const AccordionItem: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-stone-200 dark:border-forest-800">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left dark:text-stone-100 hover:text-nature-700 dark:hover:text-nature-400 transition-colors focus:outline-none"
      >
        <span className="text-xl font-medium">{title}</span>
        <ChevronDown className={`transform transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pb-6 text-stone-600 dark:text-stone-300 leading-relaxed">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export const Education: React.FC = () => {
  return (
    <Section className="bg-nature-50 dark:bg-forest-900 transition-colors duration-300">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12">
        <div>
           <h2 className="font-serif text-4xl text-stone-900 dark:text-white mb-6">Knowledge is <br/>Sustainable Power.</h2>
           <p className="text-stone-600 dark:text-stone-300 mb-8">Understand the science behind regeneration and how you can apply it.</p>
           <div className="h-64 w-full bg-stone-200 dark:bg-forest-950 rounded-2xl overflow-hidden relative">
              <img src="https://picsum.photos/600/400" alt="Nature education" className="object-cover w-full h-full opacity-80 hover:scale-105 transition-transform duration-700" />
           </div>
        </div>
        <div className="bg-white dark:bg-forest-850 p-8 rounded-3xl shadow-xl shadow-stone-200/50 dark:shadow-black/20 border border-stone-100/10 dark:border-forest-800/40 transition-colors duration-300">
           <AccordionItem title="How does carbon sequestration work?">
              We use specific plant species and microbial soil inoculants to trap CO2 in the ground, converting it into stable organic matter that enriches the earth rather than warming the atmosphere.
           </AccordionItem>
           <AccordionItem title="What is circular economy?">
              A model of production and consumption which involves sharing, leasing, reusing, repairing, refurbishing and recycling existing materials and products as long as possible.
           </AccordionItem>
           <AccordionItem title="Can technology truly be green?">
              Yes. By optimizing efficiency, using renewable energy for data centers, and focusing on problem-solving rather than consumption, tech becomes a tool for nature.
           </AccordionItem>
        </div>
      </div>
    </Section>
  );
};

/* --- CTA --- */
export const FinalCTA: React.FC<{ onGetStarted?: () => void }> = ({ onGetStarted }) => {
  return (
    <Section className="bg-gradient-to-b from-stone-100 to-amber-50 dark:from-forest-900 dark:to-forest-950 min-h-[60vh] flex items-center justify-center text-center transition-colors duration-300">
      <div className="container mx-auto px-6">
        <FadeIn direction="up">
          <h2 className="font-serif text-5xl md:text-7xl text-stone-900 dark:text-white mb-8">
            Small Actions. <br/>
            <span className="text-nature-600 dark:text-nature-400 italic">Real Change.</span>
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
             <Button onClick={onGetStarted}>Start Your Journey</Button>
             <button className="flex items-center gap-2 text-stone-600 dark:text-stone-300 hover:text-nature-700 dark:hover:text-nature-400 font-medium px-6 py-3 transition-all">
               Read the Manifesto <ArrowRight size={18} />
             </button>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}