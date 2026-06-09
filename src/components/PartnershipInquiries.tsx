/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Handshake, 
  Mail, 
  Copy, 
  Check, 
  Building, 
  GraduationCap, 
  Award, 
  Send, 
  FileText, 
  Users, 
  Layers,
  ArrowRight,
  Shield,
  Clock,
  ExternalLink
} from 'lucide-react';

interface CollaborationTier {
  id: string;
  icon: any;
  title: string;
  badge: string;
  description: string;
  bullets: string[];
  color: string;
}

const COLLABORATION_TIERS: CollaborationTier[] = [
  {
    id: 'academic',
    icon: GraduationCap,
    title: 'Academic & Lab Coalitions',
    badge: 'RESEARCH & WORKSHOPS',
    description: 'Establish academic pipelines with university laboratories, high school honors societies, or student-led science collectives globally.',
    bullets: [
      'Joint interdisciplinary publication and peer review support',
      'Integration of the First-Principles Proposal Coach framework',
      'Co-hosted local research chapters and student symposiums',
      'Academic mentorship exchange opportunities for Ph.D. students'
    ],
    color: 'emerald'
  },
  {
    id: 'corporate',
    icon: Building,
    title: 'Corporate Sponsorships',
    badge: 'PRIZES & CREDITS',
    description: 'Sponsor future-thinking research cohorts, fund student science Olympiad travel costs, or donate platform/computation credits.',
    bullets: [
      'Naming rights for international competition travel scholarships',
      'Branded challenge tracks in our local chapter hackathons',
      'Direct recruitment channels to top-performing student fellows',
      'Tax-deductible educational grants with detailed impact reports'
    ],
    color: 'amber'
  },
  {
    id: 'club',
    icon: Users,
    title: 'School & Club Integration',
    badge: 'CHAPTER INTEGRATION',
    description: 'Partner with schools and institutions to build a local branch of the First Principles Fellowship, mentoring and training students for research competitions and practical research & development (R&D).',
    bullets: [
      'Establish a certified local Fellowship branch or student-led club',
      'Step-by-step training guides targeted at prestigious science competitions',
      'Dedicated mentor match for student research and development projects',
      'Direct pipeline to our global peer-review workshops and jury critique'
    ],
    color: 'slate'
  }
];

export default function PartnershipInquiries() {
  const [tier, setTier] = useState<string>('academic');
  const [customSubject, setCustomSubject] = useState<string>('Partnership Inquiry / Academic Collaboration');
  const [customMessage, setCustomMessage] = useState<string>('');
  const [customSender, setCustomSender] = useState<string>('');
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [copiedDraft, setCopiedDraft] = useState<boolean>(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('firstprinciplesfelshipartners@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const selectedTierData = COLLABORATION_TIERS.find(t => t.id === tier) || COLLABORATION_TIERS[0];

  const handleCopyDraft = () => {
    navigator.clipboard.writeText(`Subject: ${customSubject}\n\nFrom: ${customSender || 'Not specified'}\n\nMessage:\n${customMessage}`);
    setCopiedDraft(true);
    setTimeout(() => setCopiedDraft(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      
      {/* Title Header */}
      <div className="max-w-3xl mb-12">
        <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-[#315341] block mb-2">Institutional Cooperation</span>
        <h1 className="text-3xl md:text-4xl font-sans font-bold text-[#0f1d2f] tracking-tight leading-tight">
          Partnerships & Business Inquiries
        </h1>
        <p className="text-slate-600 mt-3 text-sm leading-relaxed">
          The First Principles Fellowship is built on interdisciplinary global synergy. We partner with advanced university laboratories, international science fair boards, corporate sponsors, and educational ministries to support our peer network without borders.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Collaboration Tracks */}
        <div className="lg:col-span-7 space-y-8">
          
          <div className="bg-[#fcfbf9] border border-[#e2dacb]/70 rounded-xl p-6 shadow-sm space-y-6">
            <div>
              <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#315341] block mb-1">Collaboration Tracks</span>
              <h2 className="text-lg font-sans font-bold text-[#0f1d2f]">Available Engagement Portals</h2>
            </div>

            <div className="space-y-4">
              {COLLABORATION_TIERS.map((tierItem) => {
                const IconComponent = tierItem.icon;
                const isSelected = tier === tierItem.id;
                
                return (
                  <button
                    key={tierItem.id}
                    onClick={() => setTier(tierItem.id)}
                    className={`w-full text-left p-5 rounded-lg border transition-all flex gap-4 ${
                      isSelected 
                        ? 'bg-white border-[#315341] shadow-md ring-1 ring-[#315341]/25' 
                        : 'bg-[#f5f2eb]/40 border-[#e2dacb]/60 hover:bg-white hover:border-[#e2dacb] hover:shadow-xs'
                    }`}
                  >
                    <div className={`p-2.5 rounded-lg shrink-0 ${
                      isSelected 
                        ? 'bg-[#315341] text-white' 
                        : 'bg-slate-100 text-slate-500'
                    }`}>
                      <IconComponent size={20} />
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-sans font-bold text-sm text-[#0f1d2f]">{tierItem.title}</h3>
                        <span className={`text-[8px] font-mono tracking-wider px-1.5 py-0.5 rounded uppercase font-semibold ${
                          isSelected 
                            ? 'bg-[#315341]/10 text-[#315341] border border-[#315341]/20' 
                            : 'bg-slate-200/50 text-slate-600 border border-slate-350/20'
                        }`}>
                          {tierItem.badge}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed font-normal">{tierItem.description}</p>
                      
                      {isSelected && (
                        <div className="pt-3 border-t border-[#f5f2eb] grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {tierItem.bullets.map((bullet, idx) => (
                            <div key={idx} className="flex items-start gap-1.5 text-[10.5px] text-slate-755 leading-relaxed">
                              <span className="text-[#315341] mt-0.5 select-none font-bold">✓</span>
                              <span>{bullet}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Guidelines info */}
          <div className="bg-emerald-50 border border-emerald-250/50 rounded-xl p-5 text-xs text-emerald-800 space-y-3">
            <div className="flex items-center gap-1.5">
              <Shield size={14} className="text-[#315341]" />
              <span className="font-mono font-bold tracking-wider uppercase text-[9px]">Scientific & Academic Ethics Compliance</span>
            </div>
            <p className="leading-relaxed text-emerald-700/90 text-[11px]">
              All corporate and research partnerships are strictly governed by transparent science ethics. We do not accept sponsorships that compromise the academic integrity of our student fellows' research, nor do we permit proprietary, non-reproducible software templates or black-box frameworks to override our first-principles methodology.
            </p>
          </div>

        </div>

        {/* Right Side: Central Desk Contact & Interactive Proposal Generator */}
        <div className="lg:col-span-5 space-y-6">

          {/* Coordination Desk Card */}
          <div className="bg-[#0f1d2f] text-white rounded-xl p-5 border border-slate-850/50 shadow-md relative overflow-hidden space-y-4">
            <div className="absolute right-0 top-0 translate-x-4 -translate-y-4 opacity-5 pointer-events-none">
              <Handshake size={140} className="text-[#ebd8be]" />
            </div>

            <div>
              <span className="text-[8px] font-mono font-bold tracking-widest uppercase text-[#ebd8be] block mb-1">General Operations Coordinator</span>
              <h3 className="font-sans font-bold text-base text-white">Central Coordination Desk</h3>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              We route all corporate, academic, and media queries through our central interdisciplinary inbox. Feel free to copy or mail our partners team:
            </p>

            <div className="space-y-3 pt-1">
              <div className="flex items-center justify-between gap-2 bg-slate-950/50 p-3 rounded-lg border border-slate-800">
                <div className="min-w-0 flex-1">
                  <span className="text-[8.5px] uppercase tracking-wider text-slate-400 block font-mono">Operations Email address</span>
                  <a 
                    href="mailto:firstprinciplesfelshipartners@gmail.com" 
                    className="text-[#ebd8be] hover:underline font-mono text-xs font-bold block truncate"
                  >
                    firstprinciplesfelshipartners@gmail.com
                  </a>
                </div>
                <button 
                  onClick={handleCopyEmail}
                  className="p-2 hover:bg-slate-800 text-slate-300 hover:text-white rounded-md transition-all shrink-0 flex items-center justify-center border border-slate-700/40"
                  title={copiedEmail ? "Copied!" : "Copy Email"}
                >
                  {copiedEmail ? (
                    <Check size={14} className="text-emerald-400" />
                  ) : (
                    <Copy size={14} />
                  )}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 text-[10px] text-slate-400 font-mono">
                <div className="flex items-center gap-1.5">
                  <Clock size={11} className="text-amber-400 shrink-0" />
                  <span>Responds: 24–48hr</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                  <span>UTC+7 Timezone</span>
                </div>
              </div>
            </div>
          </div>

          {/* Freeform Inquiry Composer */}
          <div className="bg-[#fcfbf9] border border-[#e2dacb]/70 rounded-xl p-5 shadow-sm space-y-4">
            <div>
              <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#315341] block mb-1">Direct Contact</span>
              <h3 className="font-sans font-bold text-sm text-[#0f1d2f]">Draft Your Message</h3>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase font-bold text-slate-500 mb-1">Your Name & Organization</label>
                <input 
                  type="text" 
                  value={customSender}
                  onChange={(e) => setCustomSender(e.target.value)}
                  placeholder="e.g., Dr. Aris, UI Innovation Lab"
                  className="w-full text-xs px-3 py-2 rounded border border-[#e2dacb] bg-white text-[#0f1d2f] focus:outline-none focus:ring-1 focus:ring-[#315341] focus:border-[#315341]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase font-bold text-slate-500 mb-1">Inquiry Subject</label>
                <input 
                  type="text" 
                  value={customSubject}
                  onChange={(e) => setCustomSubject(e.target.value)}
                  placeholder="e.g., Joint Student Research & Lab Collaboration"
                  className="w-full text-xs px-3 py-2 rounded border border-[#e2dacb] bg-white text-[#0f1d2f] focus:outline-none focus:ring-1 focus:ring-[#315341] focus:border-[#315341]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase font-bold text-slate-500 mb-1">Your Message</label>
                <textarea 
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  placeholder="Type your custom proposal, research coordination request, or general sponsorship inquiry here..."
                  rows={8}
                  className="w-full text-xs px-3 py-2 rounded border border-[#e2dacb] bg-white text-[#0f1d2f] focus:outline-none focus:ring-1 focus:ring-[#315341] focus:border-[#315341] font-sans resize-y"
                />
              </div>

              {/* Utility actions */}
              <div className="flex justify-between items-center text-[10px] font-mono uppercase font-bold text-slate-500 pt-1">
                <span>Verification Actions</span>
                <button 
                  onClick={handleCopyDraft}
                  className="text-[#315341] hover:underline flex items-center gap-1 transition-all"
                  title="Copy formatted message email to clipboard"
                >
                  {copiedDraft ? (
                    <>
                      <Check size={10} className="text-emerald-500" />
                      <span className="text-emerald-500">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={10} />
                      <span>Copy Full Text</span>
                    </>
                  )}
                </button>
              </div>

              {/* Mail to direct link launcher */}
              <a 
                href={`mailto:firstprinciplesfelshipartners@gmail.com?subject=${encodeURIComponent(customSubject)}&body=${encodeURIComponent(
                  `From: ${customSender || 'Not specified'}\n\nMessage:\n${customMessage}`
                )}`}
                className="w-full py-2 bg-[#315341] hover:bg-[#203a2c] text-white rounded-lg flex items-center justify-center gap-2 text-xs font-semibold shadow-xs transition-all duration-150"
              >
                <Send size={12} />
                <span>Open in Mail Client</span>
              </a>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
