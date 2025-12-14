import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-400 py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16 border-b border-stone-800 pb-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-serif text-white mb-4">Regen.</h3>
            <p className="max-w-xs leading-relaxed">
              Engineering a future where humanity and nature thrive in symbiosis. 
              Based in San Francisco, acting globally.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-nature-300 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-nature-300 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-nature-300 transition-colors">Press</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Connect</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-nature-300 transition-colors">Twitter</a></li>
              <li><a href="#" className="hover:text-nature-300 transition-colors">LinkedIn</a></li>
              <li><a href="#" className="hover:text-nature-300 transition-colors">Instagram</a></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; 2024 Regen Technologies Inc.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
             <span className="inline-block w-2 h-2 rounded-full bg-green-500"></span>
             <span>Carbon Neutral Since 2021</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
