import React from 'react';
import { Scale, BookOpen, ArrowRight } from 'lucide-react';

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-10 left-10 text-academy-slate opacity-20">
          <Scale size={300} />
        </div>
        <div className="absolute bottom-10 right-10 text-academy-slate opacity-20">
          <BookOpen size={300} />
        </div>
      </div>

      <div className="relative z-10 max-w-2xl text-center space-y-8">
        <div className="inline-block p-4 rounded-full border border-academy-gold/30 bg-academy-navy/50 backdrop-blur-sm mb-4">
          <Scale className="text-academy-gold w-12 h-12 mx-auto" />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-white tracking-tight">
          Citation <span className="text-academy-gold">Academy</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-300 font-light leading-relaxed">
          Master the art of legal citation. Ascend from Candidate to Senior Partner 
          through rigorous training in Rules & Regulations.
        </p>

        <div className="pt-8">
          <button
            onClick={onStart}
            className="group relative inline-flex items-center justify-center px-8 py-4 font-serif text-lg text-academy-navy bg-academy-gold hover:bg-white transition-all duration-300 rounded shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.6)]"
          >
            <span className="font-bold mr-2">Begin Orientation</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <p className="text-xs text-slate-500 uppercase tracking-widest mt-12">
          Est. 2025 • Excellence in Drafting
        </p>
      </div>
    </div>
  );
};

export default WelcomeScreen;