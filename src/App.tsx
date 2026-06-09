/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import WelcomeHero from './components/WelcomeHero.tsx';
import Logo from './components/Logo.tsx';
import WorkspaceTools from './components/WorkspaceTools.tsx';
import ShowcaseRegistry from './components/ShowcaseRegistry.tsx';
import CompetitionRoadmap from './components/CompetitionRoadmap.tsx';
import AcademyWorkshops from './components/AcademyWorkshops.tsx';
import MentorshipCircle from './components/MentorshipCircle.tsx';
import PartnershipInquiries from './components/PartnershipInquiries.tsx';
import { 
  Compass, FileText, BookOpen, GraduationCap, Users, Award, 
  MapPin, Calendar, HelpCircle, Mail, ExternalLink, Shield, Sparkles, CheckCircle,
  MessageSquare, Linkedin, Instagram, Github, Handshake
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [subscribedEmail, setSubscribedEmail] = useState<string>('');
  const [subscriptionSuccess, setSubscriptionSuccess] = useState<boolean>(false);

  // Quick action to email subscribe
  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!subscribedEmail) return;
    setSubscriptionSuccess(true);
    setTimeout(() => {
      setSubscriptionSuccess(false);
      setSubscribedEmail('');
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-[#fcfbf9] text-[#0f1d2f] font-sans antialiased selection:bg-[#315341]/25 selection:text-[#0f1d2f]">
      


      {/* Main Header / Navigation */}
      <header className="sticky top-0 z-40 bg-[#fcfbf9]/95 backdrop-blur-md border-b border-[#e6dfd3]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Logo & Branding */}
          <div 
            onClick={() => setActiveTab('home')}
            className="cursor-pointer group select-none"
          >
            <Logo size="sm" />
          </div>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden lg:flex items-center gap-1.5 bg-[#f5f2eb] border border-[#e2dacb]/70 p-1 rounded-lg">
            {[
              { id: 'home', label: 'Home & Overview', icon: Compass },
              { id: 'workspace', label: 'Proposal Coach', icon: FileText },
              { id: 'registry', label: 'Case Showcase', icon: BookOpen },
              { id: 'competitions', label: 'Competitions', icon: Award },
              { id: 'academy', label: 'Discord Hub', icon: MessageSquare },
              { id: 'mentors', label: 'Mentors Circle', icon: Users },
              { id: 'partnerships', label: 'Partnerships', icon: Handshake },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  id={`nav-tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-all duration-150 ${
                    activeTab === tab.id
                      ? 'bg-white text-[#315341] shadow-xs'
                      : 'text-slate-600 hover:text-[#0f1d2f]'
                  }`}
                >
                  <Icon size={14} className={activeTab === tab.id ? 'text-[#315341]' : 'text-slate-400'} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Portal Secondary Action Link */}
          <div className="flex items-center gap-3">
            <button
              id="header-cta"
              onClick={() => setActiveTab('workspace')}
              className="px-4 py-2 bg-[#315341] hover:bg-[#203a2c] text-white text-xs font-semibold rounded-lg shadow-sm transition-all"
            >
              Start Deconstructing
            </button>
          </div>

        </div>

        {/* Mobile Navigation Bar */}
        <div className="lg:hidden bg-[#f5f2eb] border-t border-[#e6dfd3] overflow-x-auto whitespace-nowrap px-4 py-2 flex items-center gap-1 scrollbar-none">
          {[
            { id: 'home', label: 'Home' },
            { id: 'workspace', label: 'Proposal Coach' },
            { id: 'registry', label: 'Repository' },
            { id: 'competitions', label: 'Competitions' },
            { id: 'academy', label: 'Discord Hub' },
            { id: 'mentors', label: 'Mentorship' },
            { id: 'partnerships', label: 'Partnerships' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-block px-3 py-1.5 rounded-lg text-xs font-semibold ${
                activeTab === tab.id
                  ? 'bg-white text-[#315341] border border-[#e2dacb]'
                  : 'text-slate-600'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Page Layout Wrapper */}
      <main className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'home' && (
              <>
                {/* Hero section */}
                <WelcomeHero onNavigate={(tab) => setActiveTab(tab)} />

                {/* Secondary Feature Grid: "Why First Principles Thinking?" */}
                <section className="py-16 bg-white border-b border-[#e6dfd3]">
                  <div className="max-w-7xl mx-auto px-6">
                    <div className="max-w-3xl mb-12">
                      <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-[#315341] block mb-2">Scientific Rigor</span>
                      <h2 className="text-3xl font-sans font-bold text-[#0f1d2f] tracking-tight leading-none">
                        Our Core Methodology: Deconstructing to Axioms
                      </h2>
                      <p className="text-slate-600 mt-3 text-sm leading-relaxed max-w-xl">
                        A major focus of the Fellowship is training high schoolers and undergraduates to approach scientific inquiry by shedding analogies, prior beliefs, and lazy templates. We teach rigorous deconstruction.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      {/* Column 1 */}
                      <div className="bg-[#fcfbf9] border border-[#e2dacb]/70 rounded-xl p-6 space-y-4">
                        <div className="w-10 h-10 rounded-lg bg-[#315341]/10 flex items-center justify-center text-[#315341]">
                          <span className="font-mono font-bold text-sm">01</span>
                        </div>
                        <h3 className="font-sans font-bold text-sm text-[#0f1d2f]">
                          Step 1: Shed Cognitive Analogy
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Rather than copying existing solutions or standard scientific models, identify the physical or mathematical bottlenecks simply. Ask what nature requires, not what has been done.
                        </p>
                      </div>

                      {/* Column 2 */}
                      <div className="bg-[#fcfbf9] border border-[#e2dacb]/70 rounded-xl p-6 space-y-4">
                        <div className="w-10 h-10 rounded-lg bg-[#315341]/10 flex items-center justify-center text-[#315341]">
                          <span className="font-mono font-bold text-sm">02</span>
                        </div>
                        <h3 className="font-sans font-bold text-sm text-[#0f1d2f]">
                          Step 2: Isolate Physics Axioms
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Reduce the problem to its base physical, biological, or thermodynamic truths. These are non-negotiable parameters that can never be compromised by budget or tradition.
                        </p>
                      </div>

                      {/* Column 3 */}
                      <div className="bg-[#fcfbf9] border border-[#e2dacb]/70 rounded-xl p-6 space-y-4">
                        <div className="w-10 h-10 rounded-lg bg-[#315341]/10 flex items-center justify-center text-[#315341]">
                          <span className="font-mono font-bold text-sm">03</span>
                        </div>
                        <h3 className="font-sans font-bold text-sm text-[#0f1d2f]">
                          Step 3: Reconstruct De Novo
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Build your experimental design or chemical compound entirely from the bottom up. Grounding your project on absolute scientific base laws guarantees novelty and reliability.
                        </p>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Fellowship Chapters Network */}
                <section className="py-16 bg-[#fcfbf9] border-b border-[#e6dfd3]">
                  <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
                    
                    <div className="space-y-4">
                      <div className="inline-flex items-center gap-1.5 bg-[#315341]/10 text-[#315341] px-2.5 py-1 rounded border border-[#315341]/20 font-mono text-[10px] font-bold uppercase tracking-wider">
                        Fellowship Chapters Network
                      </div>

                      <h2 className="text-3xl font-sans font-bold text-[#0f1d2f] tracking-tight">
                        Collaborating Globally, Investigating Locally
                      </h2>
                      
                      <p className="text-xs text-slate-600 leading-relaxed max-w-2xl mx-auto">
                        The First Principles Fellowship connects a community of research chapters across schools and universities worldwide. We support virtual writing labs, mentor advice hubs, and local peer research sessions designed to push scientific boundaries.
                      </p>
                    </div>

                    {/* Chapter Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left max-w-2xl mx-auto">
                      <div className="bg-white border border-[#e2dacb]/60 rounded-xl p-4 flex items-start gap-3">
                        <MapPin size={18} className="text-[#315341] mt-0.5 shrink-0" />
                        <div>
                          <h4 className="font-semibold text-xs font-[#0f1d2f]">Bandung Chapter (ITB Hub)</h4>
                          <p className="text-[10px] text-slate-500 mt-1">Active cohorts in Pure Mathematics & AI research</p>
                        </div>
                      </div>

                      <div className="bg-white border border-[#e2dacb]/60 rounded-xl p-4 flex items-start gap-3">
                        <MapPin size={18} className="text-[#315341] mt-0.5 shrink-0" />
                        <div>
                          <h4 className="font-semibold text-xs font-[#0f1d2f]">Surabaya Chapter (PENS & ITS Hub)</h4>
                          <p className="text-[10px] text-slate-500 mt-1">Active research in Mechatronics, Humanoid Robotics & IoT</p>
                        </div>
                      </div>

                      <div className="bg-white border border-[#e2dacb]/60 rounded-xl p-4 flex items-start gap-3">
                        <MapPin size={18} className="text-[#315341] mt-0.5 shrink-0" />
                        <div>
                          <h4 className="font-semibold text-xs font-[#0f1d2f]">Kuala Lumpur Chapter (UM Hub)</h4>
                          <p className="text-[10px] text-slate-500 mt-1">Active research in Chemical Engineering & Workplace Ergonomics</p>
                        </div>
                      </div>

                      <div className="bg-white border border-[#e2dacb]/60 rounded-xl p-4 flex items-start gap-3">
                        <MapPin size={18} className="text-[#315341] mt-0.5 shrink-0" />
                        <div>
                          <h4 className="font-semibold text-xs font-[#0f1d2f]">National Research Cohorts</h4>
                          <p className="text-[10px] text-slate-500 mt-1">Collaborating under global young scientist boards (IYSA, ISIF, GYIIF)</p>
                        </div>
                      </div>
                    </div>

                  </div>
                </section>

                {/* Highly Inspiring Research Colleagues & Alumni Success Stories */}
                <section className="py-16 bg-white border-b border-[#e6dfd3]">
                  <div className="max-w-7xl mx-auto px-6">
                    <div className="max-w-3xl mb-12">
                      <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-[#315341] block mb-2">Realized Potential</span>
                      <h2 className="text-3xl font-sans font-bold text-[#0f1d2f] tracking-tight">
                        Colleagues & Alumni Success Stories
                      </h2>
                      <p className="text-slate-600 mt-2 text-sm">
                        Witness the outstanding achievements and solutions spearheaded by our core research colleagues and Fellowship alumni.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      {/* Story 1 */}
                      <div className="bg-[#fcfbf9] border border-[#e2dacb]/60 rounded-xl p-6 space-y-4 relative flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <div className="text-[#315341] font-mono text-[10px] font-bold uppercase tracking-wider mb-2">
                              Hafidz, Iftitah & Ghifari &bull; HackOnVibe 2026
                            </div>
                            <span className="text-[8px] font-mono font-extrabold px-1.5 py-0.5 bg-emerald-50 text-emerald-800 border border-emerald-250/50 rounded uppercase tracking-wider shrink-0 select-none">
                              Featured Highlight
                            </span>
                          </div>
                          <p className="text-slate-700 italic font-serif leading-relaxed text-sm">
                            &ldquo;Building Marketicians as an AI-powered short-form video direction workspace using a structured Gemini 1.5 Flash JSON pipeline proved that first-principles workflow engineering can minimize creative friction for small businesses. Releasing it during HackOnVibe 2026 was a major milestone for our team.&rdquo;
                          </p>
                        </div>
                        <div className="pt-4 border-t border-[#f5f2eb] flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#0f1d2f]">Marketicians AI Production Blueprint</span>
                        </div>
                      </div>

                      {/* Story 2 */}
                      <div className="bg-[#fcfbf9] border border-[#e2dacb]/60 rounded-xl p-6 space-y-4 relative flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <div className="text-[#315341] font-mono text-[10px] font-bold uppercase tracking-wider mb-2">
                              Green Industrial &bull; Feb 2025
                            </div>
                            <span className="text-[8px] font-mono font-extrabold px-1.5 py-0.5 bg-emerald-50 text-emerald-800 border border-emerald-250/50 rounded uppercase tracking-wider shrink-0 select-none">
                              Gold Medalist
                            </span>
                          </div>
                          <p className="text-slate-700 italic font-serif leading-relaxed text-sm">
                            &ldquo;Our team focused on developing a cost-efficient, fully functional theoretical design for a green energy-dependent industrial building. Drawing from architectural engineering, we integrated modular eco-friendly construction materials, securing the Gold Medal and Best Presentation at the Exalter Student's International Idea Paper Competition.&rdquo;
                          </p>
                        </div>
                        <div className="pt-4 border-t border-[#f5f2eb] flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#0f1d2f]">Exalter International Best Idea Paper</span>
                        </div>
                      </div>

                      {/* Story 3 */}
                      <div className="bg-[#fcfbf9] border border-[#e2dacb]/60 rounded-xl p-6 space-y-4 relative flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <div className="text-[#315341] font-mono text-[10px] font-bold uppercase tracking-wider mb-2">
                              Solaire Team &bull; Oct 2024
                            </div>
                            <span className="text-[8px] font-mono font-extrabold px-1.5 py-0.5 bg-amber-50 text-amber-800 border border-amber-250/50 rounded uppercase tracking-wider shrink-0 select-none">
                              Semi-Finalist
                            </span>
                          </div>
                          <p className="text-slate-700 italic font-serif leading-relaxed text-sm">
                            &ldquo;Designing Solaire—a solar-powered backpack with modular magnetically attachable storage compartments—tested our technical and financial feasibility metrics. Pitching this physical integration study at the University of Indonesia UI INNOVATION WAR was an incredibly rewarding experience.&rdquo;
                          </p>
                        </div>
                        <div className="pt-4 border-t border-[#f5f2eb] flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#0f1d2f]">UI INNOVATION WAR Business Plan Award</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              </>
            )}

            {activeTab === 'workspace' && <WorkspaceTools />}
            {activeTab === 'registry' && <ShowcaseRegistry />}
            {activeTab === 'competitions' && <CompetitionRoadmap />}
            {activeTab === 'academy' && <AcademyWorkshops />}
            {activeTab === 'mentors' && <MentorshipCircle />}
            {activeTab === 'partnerships' && <PartnershipInquiries />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Elegant, Professional Newsletter Subscription (Client State only) */}
      <section id="newsletter" className="bg-[#0f1d2f] text-slate-100 py-16 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 text-[#315341] font-mono text-xs font-bold uppercase tracking-widest bg-white/5 px-2.5 py-1 rounded">
                <Sparkles size={12} />
                <span>Quarterly Peer Journals</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-sans font-bold tracking-tight">
                Receive Our First Principles Research Dispatch
              </h2>
              <p className="text-slate-400 text-xs leading-relaxed max-w-md">
                Get monthly roundups of award-winning student investigations, open-source experimental blueprints, local chapter deadlines, and active mentoring hours. No marketing spam, ever.
              </p>
            </div>

            <div className="space-y-3">
              {!subscriptionSuccess ? (
                <form id="newsletter-form" onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                  <input
                    id="newsletter-email"
                    type="email"
                    value={subscribedEmail}
                    onChange={(e) => setSubscribedEmail(e.target.value)}
                    required
                    placeholder="Enter student / educator email coordinates..."
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-xs focus:outline-none focus:border-[#315341] text-slate-100 placeholder:text-slate-500"
                  />
                  <button
                    id="btn-subscribe"
                    type="submit"
                    className="bg-[#315341] hover:bg-[#203a2c] text-white text-xs font-semibold px-6 py-3 rounded-lg transition-all"
                  >
                    Subscribe Dispatch
                  </button>
                </form>
              ) : (
                <div id="subscription-success" className="bg-emerald-950/40 p-4 border border-emerald-500/35 rounded-lg flex items-center gap-3">
                  <CheckCircle className="text-emerald-400" size={20} />
                  <div>
                    <h4 className="text-xs font-bold text-emerald-300">Email Dispatch Registered!</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">Welcome aboard fellow! We sent the latest Research Guide to your inbox.</p>
                  </div>
                </div>
              )}
              <span className="text-[10px] text-slate-500 font-mono block">
                Approved by science boards as a fully secure, educational news source.
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* Layout Footer */}
      <footer className="bg-[#fcfbf9] border-t border-[#e6dfd3] py-12 text-xs text-slate-600">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          
          {/* Quick Branding segment */}
          <div className="md:col-span-5 space-y-4">
            <Logo size="sm" />

            <p className="text-[11px] text-slate-500 leading-relaxed max-w-sm">
              We are an inclusive interdisciplinary fellowship dedicated to equipping young minds with clean scientific processes, mentoring coordinates, and structural tools to address modern sustainability safety hurdles.
            </p>

            <div className="flex items-center gap-4 pt-1 text-slate-500">
              <span className="text-[10px] font-mono uppercase tracking-wider font-semibold text-slate-400">Hubs:</span>
              <a id="social-link-linkedin" href="https://www.linkedin.com/company/thefirstprinciplesfellowship-mentorship" target="_blank" rel="noopener noreferrer" className="hover:text-[#315341] transition-all duration-150 transform hover:scale-105" title="LinkedIn Cohorts">
                <Linkedin size={16} />
              </a>
              <a id="social-link-instagram" href="https://www.instagram.com/firstprinciples_fellowship/" target="_blank" rel="noopener noreferrer" className="hover:text-[#315341] transition-all duration-150 transform hover:scale-105" title="Instagram Feed">
                <Instagram size={16} />
              </a>
              <a id="social-link-github" href="https://github.com/firstprinciplesfellowship" target="_blank" rel="noopener noreferrer" className="hover:text-[#315341] transition-all duration-150 transform hover:scale-105" title="GitHub Publications">
                <Github size={16} />
              </a>
              <a id="social-link-email" href="mailto:firstprinciplesinquiries@gmail.com" className="hover:text-[#315341] transition-all duration-150 transform hover:scale-105" title="Email Contact">
                <Mail size={16} />
              </a>
            </div>

            <div className="text-[10px] font-mono text-slate-400">
              © 2026 The First Principles Fellowship. All Rights Reserved.
            </div>
          </div>

          {/* Useful categories */}
          <div className="md:col-span-3 space-y-2.5">
            <h4 className="font-mono font-bold text-[#0f1d2f] uppercase tracking-wider text-[10px]">
              Academic Programs
            </h4>
            <ul className="space-y-1.5 font-medium">
              <li><button onClick={() => { setActiveTab('workspace') }} className="hover:text-[#315341] text-left">First-Principles Proposal Center</button></li>
              <li><button onClick={() => { setActiveTab('registry') }} className="hover:text-[#315341] text-left">Case Study Repositories</button></li>
              <li><button onClick={() => { setActiveTab('academy') }} className="hover:text-[#315341] text-left">Research Methodology Cohorts</button></li>
              <li><button onClick={() => { setActiveTab('competitions') }} className="hover:text-[#315341] text-left">Science Competition Roadmaps</button></li>
              <li><button onClick={() => { setActiveTab('partnerships') }} className="hover:text-[#315341] text-left">Partnerships & Inquiries</button></li>
            </ul>
          </div>

          {/* Supported Boards */}
          <div className="md:col-span-4 space-y-2.5">
            <h4 className="font-mono font-bold text-[#0f1d2f] uppercase tracking-wider text-[10px]">
              Supported Global Boards
            </h4>
            <p className="text-[11px] text-slate-500 mb-2">
              Our training guidelines strictly align with scientific protocols defined by:
            </p>
            <ul className="space-y-1 font-mono text-[10px] text-slate-500">
              <li className="flex items-center gap-1.5"><ExternalLink size={10} /> International Science and Invention Fair (ISIF)</li>
              <li className="flex items-center gap-1.5"><ExternalLink size={10} /> Global Youth Invention and Innovation Fair (GYIIF)</li>
              <li className="flex items-center gap-1.5"><ExternalLink size={10} /> ASEAN Innovative Science Environmental and Entrepreneur Fair (AISEEF)</li>
              <li className="flex items-center gap-1.5"><ExternalLink size={10} /> Indonesia International Applied Science Olympiad (I2ASPO)</li>
            </ul>
          </div>

        </div>

        {/* Sub bottom line: Ethics guidelines */}
        <div className="max-w-7xl mx-auto px-6 pt-6 border-t border-[#e2dacb]/40 flex flex-col sm:flex-row justify-between text-[11px] text-slate-400 gap-4 font-mono">
          <div className="flex items-center gap-2">
            <Shield size={12} className="text-[#315341]" />
            <span>Strict compliance with visual and experimental scientific ethics boards.</span>
          </div>
          <div className="flex gap-4">
            <a href="#rules" className="hover:underline">Rules of Fellowship</a>
            <span>•</span>
            <a href="#privacy" className="hover:underline">Student Privacy Code</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
