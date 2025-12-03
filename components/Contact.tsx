"use client"
import React from 'react';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 md:py-24 bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          
          <div>
            <span className="text-uphoria font-mono text-xs md:text-sm tracking-widest mb-2 block">// 04 CONTACT</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 md:mb-8">Join the Pulse</h2>
            <p className="text-gray-400 mb-8 md:mb-12 text-base md:text-lg font-light leading-relaxed">
              Ready to experience Uphoria? Whether you're an artist, sponsor, or student, we want to hear from you. The stage is set.
            </p>
            
            <div className="space-y-6 md:space-y-8">
              <div className="flex items-center group">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white/5 rounded-full flex items-center justify-center mr-4 md:mr-6 group-hover:bg-uphoria transition-colors duration-300">
                  <Mail className="text-white" size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-white uppercase tracking-wider text-xs mb-1">Email</h4>
                  <p className="text-gray-400 font-serif text-base md:text-lg">info@uphoriafest.com</p>
                </div>
              </div>
              
              <div className="flex items-center group">
                 <div className="w-10 h-10 md:w-12 md:h-12 bg-white/5 rounded-full flex items-center justify-center mr-4 md:mr-6 group-hover:bg-uphoria transition-colors duration-300">
                  <Phone className="text-white" size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-white uppercase tracking-wider text-xs mb-1">Phone</h4>
                  <p className="text-gray-400 font-serif text-base md:text-lg">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-center group">
                 <div className="w-10 h-10 md:w-12 md:h-12 bg-white/5 rounded-full flex items-center justify-center mr-4 md:mr-6 group-hover:bg-uphoria transition-colors duration-300">
                  <MapPin className="text-white" size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-white uppercase tracking-wider text-xs mb-1">Location</h4>
                  <p className="text-gray-400 font-serif text-base md:text-lg">University City Center</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/5 p-6 md:p-10 rounded-2xl border border-white/10 backdrop-blur-sm">
            <form className="space-y-4 md:space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-base text-white focus:border-uphoria outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Email</label>
                  <input 
                    type="email" 
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-base text-white focus:border-uphoria outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Subject</label>
                <select className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-base text-white focus:border-uphoria outline-none transition-colors appearance-none">
                  <option>General Inquiry</option>
                  <option>Sponsorship</option>
                  <option>Artist Booking</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Message</label>
                <textarea 
                  rows={4}
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-base text-white focus:border-uphoria outline-none transition-colors"
                  placeholder="Your message..."
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-uphoria text-white font-bold py-4 rounded-lg hover:bg-uphoria-bright transition-colors flex items-center justify-center uppercase tracking-widest text-sm"
              >
                Send Message <ArrowRight size={16} className="ml-2" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};