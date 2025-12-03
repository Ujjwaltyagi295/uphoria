
import React from 'react';
import { Instagram, Twitter, Facebook, Youtube, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white py-12 md:py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        
        <div className="mb-6 md:mb-8">
          <Heart className="w-8 h-8 md:w-10 md:h-10 text-uphoria fill-current animate-pulse" />
        </div>
        
        <h2 className="text-4xl md:text-9xl font-serif font-bold tracking-tighter text-white/10 hover:text-white/30 transition-colors cursor-default select-none mb-8 md:mb-12">
          UPHORIA
        </h2>
        
        <div className="flex space-x-6 md:space-x-8 mb-8 md:mb-12">
          <a href="#" className="p-3 rounded-full bg-white/5 hover:bg-uphoria hover:text-white transition-all duration-300">
            <Instagram size={20} />
          </a>
          <a href="#" className="p-3 rounded-full bg-white/5 hover:bg-uphoria hover:text-white transition-all duration-300">
            <Twitter size={20} />
          </a>
          <a href="#" className="p-3 rounded-full bg-white/5 hover:bg-uphoria hover:text-white transition-all duration-300">
            <Facebook size={20} />
          </a>
          <a href="#" className="p-3 rounded-full bg-white/5 hover:bg-uphoria hover:text-white transition-all duration-300">
            <Youtube size={20} />
          </a>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between w-full border-t border-white/10 pt-8 text-xs md:text-sm text-gray-500 text-center md:text-left gap-4 md:gap-0">
          <p>© 2024 Uphoria Fest. All rights reserved.</p>
          <div className="flex justify-center space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};