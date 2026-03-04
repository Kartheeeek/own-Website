import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, BookOpen, Briefcase, Award } from 'lucide-react';

export const ForStudents = () => {
  const opportunities = [
    {
      title: 'Final Year Projects',
      description: 'Get expert guidance and full documentation for your academic projects in AI, ML, and Web Dev.',
      icon: GraduationCap,
      color: 'text-blue-400'
    },
    {
      title: 'Internship Programs',
      description: 'Join our real-world projects and gain hands-on experience with modern tech stacks.',
      icon: Briefcase,
      color: 'text-emerald-400'
    },
    {
      title: 'Technical Training',
      description: 'Master React, Node.js, and Python through our specialized training modules.',
      icon: BookOpen,
      color: 'text-violet-400'
    }
  ];

  return (
    <section id="students" className="py-24 bg-brand-500/5 border-y border-brand-500/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-bold uppercase tracking-widest mb-6">
              <Award className="w-3 h-3" />
              Empowering the Next Generation
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Specialized Solutions <span className="gradient-text">For Students</span>
            </h2>
            <p className="text-slate-400 text-lg mb-8">
              We understand the challenges of academic projects and career beginnings. Our student-focused initiatives are designed to provide the support and experience you need to excel.
            </p>
            <a
              href="#contact"
              className="inline-block bg-white text-slate-950 px-8 py-4 rounded-2xl font-bold hover:bg-brand-50 transition-all"
            >
              Enquire Now
            </a>
          </div>

          <div className="grid gap-6">
            {opportunities.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass p-6 rounded-2xl flex gap-6 items-start hover:bg-white/10 transition-colors"
              >
                <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center shrink-0 ${item.color}`}>
                  <item.icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
