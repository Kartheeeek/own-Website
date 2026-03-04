import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Sparkles, Rocket } from 'lucide-react';

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-500/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-violet-500/20 blur-[120px] rounded-full" />
      
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-bold uppercase tracking-widest mb-6">
            <Sparkles className="w-3 h-3" />
            Empowering Digital Innovation
          </div>
          
          <h1 className="font-display text-5xl md:text-7xl font-bold leading-[1.1] mb-6">
            We Build <span className="gradient-text">Websites, Apps</span> & Smart Solutions
          </h1>
          
          <p className="text-slate-400 text-lg md:text-xl mb-8 max-w-xl leading-relaxed">
            From high-performance web applications to AI-driven technical projects, we turn your visionary ideas into scalable digital realities.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="group bg-brand-600 hover:bg-brand-500 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all flex items-center gap-2 hover:shadow-2xl hover:shadow-brand-500/40"
            >
              Start Your Project
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#portfolio"
              className="px-8 py-4 rounded-2xl font-bold text-lg border border-white/10 hover:bg-white/5 transition-all"
            >
              View Portfolio
            </a>
          </div>
          
          <div className="mt-12 flex items-center gap-8 opacity-50">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img
                  key={i}
                  src={`https://i.pravatar.cc/100?u=${i}`}
                  className="w-10 h-10 rounded-full border-2 border-slate-950"
                  alt="Client"
                />
              ))}
            </div>
            <p className="text-sm font-medium">Trusted by 50+ clients worldwide</p>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="relative z-10 glass rounded-[2.5rem] p-4 animate-float">
            <img
              src="https://picsum.photos/seed/tech/800/600"
              alt="Dashboard Preview"
              className="rounded-[2rem] shadow-2xl"
            />
            
            {/* Floating Elements */}
            <div className="absolute -top-6 -right-6 glass p-4 rounded-2xl shadow-xl border-brand-500/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <Rocket className="text-green-500 w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase">Success Rate</p>
                  <p className="text-lg font-bold">99.9%</p>
                </div>
              </div>
            </div>
            
            <div className="absolute -bottom-6 -left-6 glass p-4 rounded-2xl shadow-xl border-violet-500/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-500/20 rounded-lg flex items-center justify-center">
                  <Code2 className="text-brand-500 w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase">Projects Done</p>
                  <p className="text-lg font-bold">150+</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Decorative Rings */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-white/5 rounded-full -z-10" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-white/5 rounded-full -z-10" />
        </motion.div>
      </div>
    </section>
  );
};

import { Code2 } from 'lucide-react';
