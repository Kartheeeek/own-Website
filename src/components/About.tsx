import React from 'react';
import { motion } from 'motion/react';
import { Target, Eye, ShieldCheck, Users } from 'lucide-react';

export const About = () => {
  const stats = [
    { label: 'Years Experience', value: '5+' },
    { label: 'Projects Completed', value: '150+' },
    { label: 'Happy Clients', value: '50+' },
    { label: 'Team Experts', value: '12' },
  ];

  return (
    <section id="about" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-[3rem] overflow-hidden">
              <img
                src="https://picsum.photos/seed/team/800/800"
                alt="Our Team"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 glass p-8 rounded-[2rem] shadow-2xl hidden md:block">
              <div className="grid grid-cols-2 gap-8">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-3xl font-display font-bold text-brand-500">{stat.value}</p>
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Who We <span className="gradient-text">Are</span>
            </h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Nexus Digital Solutions is a forward-thinking technology agency dedicated to bridging the gap between complex ideas and functional digital products. We specialize in crafting bespoke solutions that drive growth and innovation.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-brand-500/10 rounded-xl flex items-center justify-center text-brand-400 shrink-0">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">Our Mission</h4>
                  <p className="text-slate-400">To empower businesses and students with cutting-edge technical solutions that solve real-world problems.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-violet-500/10 rounded-xl flex items-center justify-center text-violet-400 shrink-0">
                  <Eye className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">Our Vision</h4>
                  <p className="text-slate-400">To be the global leader in digital transformation, known for our technical excellence and creative approach.</p>
                </div>
              </div>
            </div>

            <div className="mt-12 p-6 bg-brand-500/5 border border-brand-500/10 rounded-2xl">
              <h4 className="font-bold mb-4 flex items-center gap-2">
                <Users className="text-brand-500 w-5 h-5" />
                Our Core Skills
              </h4>
              <div className="flex flex-wrap gap-2">
                {['React', 'Node.js', 'Python', 'Java', 'Machine Learning', 'UI/UX Design', 'Mobile Apps'].map(skill => (
                  <span key={skill} className="px-3 py-1 bg-white/5 rounded-lg text-sm font-medium text-slate-300">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
