import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { ForStudents } from './components/ForStudents';
import { Testimonials } from './components/Testimonials';
import { CostCalculator } from './components/CostCalculator';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <ForStudents />
        <Testimonials />
        <CostCalculator />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
