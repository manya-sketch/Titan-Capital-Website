/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { X, Sparkles, ArrowUpRight } from 'lucide-react';

import SeedHero from './components/SeedHero';
import WhyTitanSeed from './components/WhyTitanSeed';
import WhatWeLookFor from './components/WhatWeLookFor';
import BeliefQuote from './components/BeliefQuote';
import Footer from './components/Footer';
import { PortfolioItem } from './types';
import { Check } from 'lucide-react';

const portfolioDataset: PortfolioItem[] = [
  {
    name: 'Synthetix AI',
    sector: 'Enterprise Agents',
    stage: 'Seed Fund',
    year: '2025',
    logo: 'S',
  },
  {
    name: 'Apex Robotics',
    sector: 'Swarm Logistics',
    stage: 'Seed Fund',
    year: '2024',
    logo: 'A',
  },
  {
    name: 'Frontier Bio',
    sector: 'In-Silico Biotech',
    stage: 'Seed Fund',
    year: '2025',
    logo: 'F',
  },
  {
    name: 'Vertex Quantum',
    sector: 'Quantum Compute',
    stage: 'Seed Fund',
    year: '2026',
    logo: 'V',
  },
];

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 35,
    restDelta: 0.001
  });

  const [showPortfolioDrawer, setShowPortfolioDrawer] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    link: '',
    description: '',
  });

  const triggerApplication = () => {
    setShowApplyModal(true);
  };

  const handleSeePortfolio = () => {
    setShowPortfolioDrawer(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Clean up form data
      setFormData({ name: '', email: '', company: '', link: '', description: '' });
    }, 1500);
  };

  const handleCloseApply = () => {
    setShowApplyModal(false);
    setTimeout(() => {
      setIsSuccess(false);
    }, 300);
  };

  return (
    <div className="relative min-h-screen bg-light-beige text-navy-deep antialiased selection:bg-gold selection:text-navy-deep">
      {/* Dynamic top-edge horizontal scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-[#c9a84c] z-[100] origin-left pointer-events-none"
        style={{ scaleX }}
      />
      
      {/* 1. Hero Section (Cinema Fullscreen) */}
      <SeedHero
        onApplyClick={triggerApplication}
        onPortfolioClick={handleSeePortfolio}
      />

      {/* 2. Why Titan Seed (The strongest element) */}
      <WhyTitanSeed />

      {/* 3. What We Look For Section */}
      <WhatWeLookFor />

      {/* 4. Belief Quote Panel Divider */}
      <BeliefQuote />

      {/* 5. Reference High-Fidelity Footer */}
      <Footer onConnectClick={triggerApplication} />

      {/* App Registration Overlay Modal */}
      <AnimatePresence>
        {showApplyModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#0a1628]/95 backdrop-blur-md flex items-center justify-center z-50 p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25 }}
              className="relative w-full max-w-xl bg-[#0d1b30] border border-gold/40 p-8 sm:p-10 flex flex-col overflow-hidden"
            >
              {/* Drafting Lines - Unique to Artistic Flair Theme */}
              <div className="corner-line top-0 left-0" />
              <div className="corner-line-v top-0 left-0" />
              <div className="corner-line bottom-0 right-0" />
              <div className="corner-line-v bottom-0 right-0" />

              {/* Close Button */}
              <button
                onClick={handleCloseApply}
                className="absolute top-6 right-6 w-8 h-8 rounded-full border border-gold/40 text-gold hover:border-white hover:text-white flex items-center justify-center transition-all duration-300 cursor-pointer z-10"
              >
                <X size={15} />
              </button>

              {!isSuccess ? (
                <>
                  <div className="mb-6">
                    <span className="text-[9px] uppercase font-mono tracking-[0.3em] text-[#c9a84c] block mb-2">
                      INTAKE STAGE // ZERO GAPS
                    </span>
                    <h3 className="font-serif text-2xl text-white font-medium">Apply for Titan Seed</h3>
                    <p className="font-sans text-xs text-white/60 mt-2">
                       We respond to all high-clarity founders within 72 hours. Tell us about your insight.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] uppercase font-sans tracking-widest text-[#c9a84c] mb-1.5 font-medium">
                          Founder Name
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Your Name"
                          className="bg-white/5 border border-white/10 rounded-[1px] py-2 px-3 text-white placeholder-white/20 text-xs focus:outline-none focus:border-gold transition-all duration-300 w-full"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-sans tracking-widest text-[#c9a84c] mb-1.5 font-medium">
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="you@email.com"
                          className="bg-white/5 border border-white/10 rounded-[1px] py-2 px-3 text-white placeholder-white/20 text-xs focus:outline-none focus:border-gold transition-all duration-300 w-full"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-sans tracking-widest text-[#c9a84c] mb-1.5 font-medium">
                        Company / Project Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="e.g. Apex Robotics"
                        className="bg-white/5 border border-white/10 rounded-[1px] py-2 px-3 text-white placeholder-white/20 text-xs focus:outline-none focus:border-gold transition-all duration-300 w-full"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-sans tracking-widest text-[#c9a84c] mb-1.5 font-medium">
                        Deck or Showcase Link
                      </label>
                      <input
                        type="url"
                        value={formData.link}
                        onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                        placeholder="https://gdrive.com/your-pitch-deck"
                        className="bg-white/5 border border-white/10 rounded-[1px] py-2 px-3 text-white placeholder-white/20 text-xs focus:outline-none focus:border-gold transition-all duration-300 w-full"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-sans tracking-widest text-[#c9a84c] mb-1.5 font-medium">
                        What is your structural advantage or insight? (Thesis)
                      </label>
                      <textarea
                        required
                        rows={3}
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        placeholder="We look for absolute clarity here. Explain the problem, why it is overlooked, and your unique approach."
                        className="bg-white/5 border border-white/10 rounded-[1px] py-2 px-3 text-white placeholder-white/20 text-xs focus:outline-none focus:border-gold transition-all duration-300 w-full resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-gold text-navy-deep hover:bg-gold/90 font-bold py-3.5 text-xs uppercase tracking-widest transition-all duration-300 rounded-[1px] mt-2 flex items-center justify-center gap-1 cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? 'Verifying Alignment...' : 'Submit Application'}
                    </button>
                  </form>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-full border-2 border-gold flex items-center justify-center mb-6 bg-gold/10">
                    <Check className="text-gold" size={28} />
                  </div>
                  <span className="font-serif italic text-lg text-gold mb-2">Clarity received.</span>
                  <h3 className="font-serif text-xl text-white mb-3">Application Submitted</h3>
                  <p className="font-sans text-xs text-white/75 max-w-sm leading-relaxed mb-8">
                    We appreciate your discipline of thought. Our partners will review your materials and reach out within 72 hours.
                  </p>
                  <button
                    onClick={handleCloseApply}
                    className="border border-[#c9a84c] px-6 py-2.5 text-[10px] uppercase tracking-wider text-[#c9a84c] hover:bg-[#c9a84c] hover:text-[#0a1628] transition-all duration-300 cursor-pointer"
                  >
                    Return to Explorer
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Portfolio Slate Panel */}
      <AnimatePresence>
        {showPortfolioDrawer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-navy-deep/90 backdrop-blur-md flex items-center justify-end z-50 p-0"
          >
            {/* Sliding Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 220 }}
              className="w-full max-w-lg bg-[#0d1b30] border-l border-gold/30 h-full overflow-y-auto px-8 py-10 flex flex-col justify-between"
            >
              <div>
                {/* Header structure */}
                <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-10">
                  <div className="flex items-center gap-2">
                    <Sparkles size={14} className="text-gold" />
                    <span className="font-serif text-sm tracking-widest text-[#f2ede3] uppercase">
                      TITAN SEED PORTFOLIO
                    </span>
                  </div>
                  <button
                    onClick={() => setShowPortfolioDrawer(false)}
                    className="w-8 h-8 rounded-full border border-gold/40 text-gold hover:border-white hover:text-white flex items-center justify-center transition-all duration-300 cursor-pointer"
                  >
                    <X size={15} />
                  </button>
                </div>

                {/* Subtitle tag */}
                <div className="mb-8">
                  <p className="font-sans text-xs text-white/70 max-w-sm leading-relaxed">
                    We participate with strong initial conviction. Here are a few global-ready deep tech seed startups that Titan Capital backed at Day One.
                  </p>
                </div>

                {/* Portfolio items grid cards */}
                <div className="flex flex-col gap-4">
                  {portfolioDataset.map((item) => (
                    <div
                      key={item.name}
                      className="group relative flex items-center justify-between px-6 py-5 bg-[#0a1628]/95 border border-white/5 rounded-[2px] cursor-pointer hover:border-gold/50 hover:bg-[#101f3a]/80 transition-all duration-300"
                    >
                      {/* Frame lines overlay */}
                      <span className="absolute top-0 bottom-0 left-0 w-[2px] bg-gold opacity-0 group-hover:opacity-100 transition-opacity" />

                      <div className="flex items-center gap-4">
                        {/* Logo placeholder icon */}
                        <div className="w-10 h-10 rounded-full border border-gold/40 flex items-center justify-center bg-navy-brand text-gold font-serif text-sm font-semibold">
                          {item.logo}
                        </div>
                        <div>
                          <h4 className="font-serif text-base text-white font-medium group-hover:text-gold transition-colors">
                            {item.name}
                          </h4>
                          <p className="font-sans text-xs text-white/50">{item.sector}</p>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="font-sans text-[10px] uppercase text-gold tracking-widest bg-gold/10 px-2.5 py-1 rounded-[1px] font-medium">
                          {item.year}
                        </span>
                        <p className="font-mono text-[9px] text-white/40 mt-1 uppercase tracking-wider">{item.stage}</p>
                      </div>

                      {/* Small visual out of page hook hover icon */}
                      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ArrowUpRight size={12} className="text-gold" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Drawer bottom warning */}
              <div className="border-t border-white/10 pt-6 mt-12 text-center">
                <p className="font-mono text-[9.5px] text-white/40 uppercase tracking-[0.12em]">
                  CONFIDENT ALIGNMENT FOR TOMORROW // TITAN FUND EST
                </p>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
