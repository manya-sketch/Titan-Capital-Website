/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';

interface FooterProps {
  onConnectClick: () => void;
}

export default function Footer({ onConnectClick }: FooterProps) {
  const [emailInput, setEmailInput] = useState('');
  const [subscriptionSuccess, setSubscriptionSuccess] = useState(false);

  const handleSubscribeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    
    // Simulate interactive action
    setSubscriptionSuccess(true);
    setTimeout(() => {
      setSubscriptionSuccess(false);
      setEmailInput('');
      onConnectClick(); // Auto-open application modal on connect
    }, 1200);
  };

  return (
    <footer className="relative w-full bg-[#0a1628] py-20 px-6 sm:px-12 md:py-24 border-t border-gold/15 overflow-hidden z-10 selection:bg-gold selection:text-navy-deep">
      {/* Background visual lines */}
      <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-gold/15 to-transparent pointer-events-none" />
      <div className="absolute -left-[10%] bottom-[5%] w-[400px] h-[400px] rounded-full bg-gold/[0.02] blur-[100px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-stretch pt-4">
        
        {/* Left Column: Stylized Logo & Horizontal Lines */}
        <div className="md:col-span-4 flex flex-col justify-between items-start">
          <div className="w-full flex flex-col items-start">
            <div className="flex flex-col items-center justify-center leading-none mb-6 transition-transform duration-300 hover:scale-[1.03]">
              <span className="font-sans font-extrabold tracking-[0.25em] text-xl text-white">TITAN</span>
              <span className="font-sans font-bold tracking-[0.38em] text-[8.5px] text-white uppercase mt-1 pl-[0.38em]">CAPITAL</span>
            </div>
            
            {/* The three distinct styled placeholder lines matching reference image exactly */}
            <div className="w-full max-w-[200px] space-y-1.5 mb-8 opacity-75">
              <div className="h-[5px] w-full bg-white/20 rounded-[1px]" />
              <div className="h-[5px] w-full bg-white/20 rounded-[1px]" />
              <div className="h-[5px] w-[60%] bg-white/20 rounded-[1px]" />
            </div>
          </div>

          {/* Social Links line: X, Middot, LinkedIn */}
          <div className="flex items-center gap-4 text-white/50 text-sm mt-4">
            <a 
              href="https://x.com" 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-gold transition-colors duration-300 font-sans tracking-tight pr-1"
            >
              𝕏
            </a>
            <span className="text-[10px] text-gold/60">•</span>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-gold transition-colors duration-300 font-sans tracking-wide font-semibold pl-1"
            >
              in
            </a>
          </div>
        </div>

        {/* Vertical Divider 1 */}
        <div className="hidden md:flex md:col-span-1 justify-center items-center">
          <div className="w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent h-full min-h-[140px]" />
        </div>

        {/* Middle Column: Navigation lists matching the reference screenshot */}
        <div className="md:col-span-3 flex flex-col justify-start">
          <ul className="flex flex-col gap-4 font-sans text-[15px] sm:text-[16px] text-white/80 font-normal">
            <li>
              <a href="#hero" className="hover:text-gold transition-colors duration-300">
                Home
              </a>
            </li>
            <li>
              <a href="#why-titan" className="hover:text-gold transition-colors duration-300">
                About Us
              </a>
            </li>
            <li>
              <a href="#criteria" className="hover:text-gold transition-colors duration-300">
                For Founders
              </a>
            </li>
            <li>
              <button onClick={onConnectClick} className="hover:text-gold transition-colors duration-300 text-left outline-none">
                Portfolio
              </button>
            </li>
            <li>
              <a href="#conviction-quote" className="hover:text-gold transition-colors duration-300">
                Community
              </a>
            </li>
            <li>
              <a href="#criteria" className="hover:text-gold transition-colors duration-300">
                Perspective
              </a>
            </li>
          </ul>
        </div>

        {/* Vertical Divider 2 */}
        <div className="hidden md:flex md:col-span-1 justify-center items-center">
          <div className="w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent h-full min-h-[140px]" />
        </div>

        {/* Right Column: Contact form box with pill submit button */}
        <div className="md:col-span-3 flex flex-col justify-center items-stretch gap-6">
          <div className="text-left w-full">
            <h5 className="font-sans text-white text-[17px] font-medium tracking-wide">
              Contact Us
            </h5>
          </div>

          <form onSubmit={handleSubscribeSubmit} className="flex flex-col gap-4 w-full">
            {/* Pill-shaped dark input box */}
            <div className="relative">
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder={subscriptionSuccess ? "Success!" : ""}
                className="w-full bg-[#11223e] border border-white/10 hover:border-white/20 focus:border-gold/60 text-white rounded-[7px] py-[10px] px-4 text-xs transition-all duration-300 placeholder-white/40 focus:outline-none focus:ring-0 leading-normal"
                style={{ height: '36px' }}
                disabled={subscriptionSuccess}
              />
            </div>

            {/* Pill Button "Connect With Us" with styled black typography over white shape */}
            <div>
              <motion.button
                type="submit"
                onClick={handleSubscribeSubmit}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center bg-white hover:bg-white/90 text-navy-deep font-sans font-medium text-xs rounded-full cursor-pointer px-6 transition-colors duration-300"
                style={{ height: '36px' }}
              >
                Connect With Us
              </motion.button>
            </div>
          </form>
        </div>

      </div>

      {/* Decorative tiny legal line at very bottom */}
      <div className="w-full max-w-7xl mx-auto border-t border-white/[0.05] mt-16 pt-8 flex flex-col sm:flex-row justify-between items-center text-white/30 text-[10px] font-mono tracking-wider gap-4">
        <span>© 2026 TITAN CAPITAL ALL RIGHTS RESERVED.</span>
        <span>CRAFTED IN UNCOMMON CLARITY</span>
      </div>
    </footer>
  );
}
