import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, CheckCircle2 } from 'lucide-react';

export const CostCalculator = () => {
  const [type, setType] = useState('web');
  const [complexity, setComplexity] = useState('medium');
  const [pages, setPages] = useState(5);

  const basePrices: Record<string, number> = {
    web: 500,
    app: 1200,
    tech: 800
  };

  const complexityMultipliers: Record<string, number> = {
    simple: 1,
    medium: 1.5,
    complex: 2.5
  };

  const calculateTotal = () => {
    const base = basePrices[type];
    const multiplier = complexityMultipliers[complexity];
    const pageCost = pages * 50;
    return (base * multiplier + pageCost).toFixed(0);
  };

  return (
    <section className="py-24">
      <div className="max-w-4xl mx-auto px-6">
        <div className="glass p-8 md:p-12 rounded-[3rem] relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Calculator className="w-32 h-32" />
          </div>
          
          <div className="relative z-10">
            <h2 className="font-display text-3xl font-bold mb-8 flex items-center gap-3">
              <Calculator className="text-brand-500" />
              Project Cost Calculator
            </h2>

            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div className="space-y-4">
                  <label className="text-sm font-bold uppercase tracking-widest text-slate-500">Project Type</label>
                  <div className="flex flex-wrap gap-3">
                    {['web', 'app', 'tech'].map((t) => (
                      <button
                        key={t}
                        onClick={() => setType(t)}
                        className={`px-6 py-2 rounded-xl text-sm font-bold capitalize transition-all ${
                          type === t ? 'bg-brand-600 text-white' : 'bg-white/5 text-slate-400'
                        }`}
                      >
                        {t === 'tech' ? 'Technical' : t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-sm font-bold uppercase tracking-widest text-slate-500">Complexity</label>
                  <div className="flex flex-wrap gap-3">
                    {['simple', 'medium', 'complex'].map((c) => (
                      <button
                        key={c}
                        onClick={() => setComplexity(c)}
                        className={`px-6 py-2 rounded-xl text-sm font-bold capitalize transition-all ${
                          complexity === c ? 'bg-violet-600 text-white' : 'bg-white/5 text-slate-400'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-sm font-bold uppercase tracking-widest text-slate-500">Number of Pages/Features: {pages}</label>
                  <input
                    type="range"
                    min="1"
                    max="20"
                    value={pages}
                    onChange={(e) => setPages(parseInt(e.target.value))}
                    className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-500"
                  />
                </div>
              </div>

              <div className="bg-brand-500/10 rounded-[2rem] p-8 flex flex-col justify-center items-center text-center border border-brand-500/20">
                <p className="text-slate-400 font-medium mb-2">Estimated Investment</p>
                <div className="text-5xl font-display font-bold mb-6">
                  ${calculateTotal()}
                </div>
                <ul className="text-sm text-slate-400 space-y-2 mb-8 text-left">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-brand-500" /> Professional Design</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-brand-500" /> Mobile Responsive</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-brand-500" /> 1 Year Support</li>
                </ul>
                <a
                  href="#contact"
                  className="w-full bg-white text-slate-950 font-bold py-4 rounded-xl hover:bg-brand-50 transition-colors"
                >
                  Get Exact Quote
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
