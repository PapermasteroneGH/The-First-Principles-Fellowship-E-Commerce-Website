/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Beaker, Award, Users, BookOpen, ChevronRight, Compass } from 'lucide-react';
import Logo from './Logo.tsx';

interface WelcomeHeroProps {
  onNavigate: (tab: string) => void;
}

export default function WelcomeHero({ onNavigate }: WelcomeHeroProps) {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-[#f5f2eb] to-[#fcfbf9] py-16 md:py-24 border-b border-[#e6dfd3]">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="text-[#315341] opacity-10">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#315341]/10 text-[#315341] font-mono text-xs font-semibold tracking-wider uppercase border border-[#315341]/20">
              <Award size={14} className="animate-pulse" />
              <span>Fostering the Next Generation of Problem-Solvers</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-bold text-[#0f1d2f] tracking-tight leading-none">
              Think from <span className="text-[#315341] italic">First Principles</span>.
              <br />
              Solve for Real-World Impact.
            </h1>

            <p className="text-lg text-slate-700 leading-relaxed max-w-2xl">
              We empower students, young researchers, and aspiring innovators to deconstruct complex multi-disciplinary problems to their fundamental truths. Through rigorous methodology, academic mentoring, and regional support, we solve complex challenges in sustainability, engineering, and artificial intelligence.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                id="cta-proposal"
                onClick={() => onNavigate('workspace')}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#0f1d2f] hover:bg-[#1a3352] text-[#fcfbf9] font-medium rounded-lg shadow-sm transition-all duration-200"
              >
                <span>Proposal Writing Coach</span>
                <ChevronRight size={18} />
              </button>

              <button
                id="cta-competitions"
                onClick={() => onNavigate('competitions')}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white hover:bg-neutral-50 text-[#0f1d2f] font-medium rounded-lg border border-[#e2dacb] shadow-sm transition-all duration-200"
              >
                <Compass size={18} className="text-[#315341]" />
                <span>Competition Blueprints</span>
              </button>
            </div>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-[#e6dfd3]">
              <div>
                <div id="stat-fellows" className="text-3xl font-bold text-[#0f1d2f]">10+</div>
                <div className="text-xs text-slate-600 mt-1 uppercase tracking-wider font-semibold">Core Scholars & Fellows</div>
              </div>
              <div>
                <div id="stat-mentors" className="text-3xl font-bold text-[#315341]">5</div>
                <div className="text-xs text-slate-600 mt-1 uppercase tracking-wider font-semibold">Senior Mentors</div>
              </div>
              <div>
                <div id="stat-publications" className="text-3xl font-bold text-[#0f1d2f]">100%</div>
                <div className="text-xs text-slate-600 mt-1 uppercase tracking-wider font-semibold">Olympiad/IYSA Award Rate</div>
              </div>
              <div>
                <div id="stat-cases" className="text-3xl font-bold text-[#315341]">7+</div>
                <div className="text-xs text-slate-600 mt-1 uppercase tracking-wider font-semibold">Project Case Studies</div>
              </div>
            </div>
          </div>

          {/* Graphical Representation (SVG Vector Style mimicking Beaker & Orbit) */}
          <div className="lg:col-span-5 h-full flex items-center justify-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="relative p-8 bg-white border border-[#e2dacb] rounded-2xl shadow-xl w-full max-w-sm flex flex-col items-center justify-center text-center aspect-square"
            >
              <div className="absolute top-4 right-4 text-xs font-mono text-[#315341] font-semibold flex items-center gap-1.5 bg-[#315341]/15 px-2.5 py-1 rounded-md">
                <span className="w-2 h-2 rounded-full bg-[#315341] animate-ping" />
                COHORT 2026 OPEN
              </div>

              {/* Custom high-fidelity brand logo matching the user company asset */}
              <div className="relative py-4 flex items-center justify-center">
                <Logo size="xl" showText={true} layout="col" />
              </div>

              <div className="mt-2 text-xs text-slate-500 italic max-w-sm">
                "Simple, elegant, and uncompromisingly rigorous investigations of complex earth-safety problems."
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
}
