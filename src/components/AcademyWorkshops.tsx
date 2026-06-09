/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent, useEffect } from 'react';
import { MENTORS, WORKSHOPS } from '../data.ts';
import { motion, AnimatePresence } from 'motion/react';
// @ts-ignore
import brandSeedImage from '../assets/images/Screenshot 2026-06-07 195444.png';
// @ts-ignore
import coPilotImage from '../assets/images/Screenshot 2026-06-07 213111.png';
// @ts-ignore
import storyboardImage from '../assets/images/Screenshot 2026-06-07 213201.png';
// @ts-ignore
import slidesImage from '../assets/images/Screenshot 2026-06-07 220557.png';
import { 
  Hash, 
  Volume2, 
  Users, 
  ExternalLink, 
  Calendar, 
  Clock, 
  User, 
  CheckCircle2, 
  Bell, 
  MessageSquare, 
  Send, 
  Radio, 
  Sparkles, 
  Plus, 
  ArrowRight,
  Shield,
  Search,
  Mic,
  Settings,
  Smile,
  Gift,
  ChevronLeft,
  ChevronRight,
  Award,
  Brain,
  BookOpen
} from 'lucide-react';

const CAROUSEL_SLIDES = [
  {
    id: 'slide-1',
    title: 'Marketicians Academy: Production Walkthrough & Guide',
    subtitle: '1. Brand Seed Prompting & Vibe Matching',
    badge: '1. BRAND SEED PROMPTING',
    achievement: 'Automating brand tone across cross-media marketing campaigns',
    team: ['Althaf Luthfi', 'Raffa Emro', 'Shandy'],
    description: 'Under the First Principles framework, standardizing a brand is not about templates; it is about programmatic seed prompting. We feed core philosophy into the engine to map audience vibe dynamics.',
    quote: '"By automating raw seed prompts, we can ensure every subsequent short-form video matches the brand’s authentic DNA perfectly."',
    quoteAuthor: 'Althaf Luthfi (Fellow Partner)',
    stat: 'Axiom 1',
    statLabel: 'Seed Core',
    image: brandSeedImage
  },
  {
    id: 'slide-2',
    title: 'Marketicians Pro Co-Pilot V1.4: SEO & Discoverability',
    subtitle: 'Target Platform Duration & Sequential Timeline',
    badge: 'V1.4 PRO CO-PILOT',
    achievement: 'Bypassing clickbait algorithms with raw cognitive engagement rates',
    team: ['Althaf Luthfi', 'Raffa Emro', 'Shandy'],
    description: 'Instead of copying viral hooks manually, the Pro Co-Pilot calculates optimization metrics like SEO packet sizing, targeted user segmentation, and timeline duration to guarantee biological viewer locks.',
    quote: '"Traditional editing software forces a 92% amateur failure rate. Dynamic cognitive timeline parsing solves this."',
    quoteAuthor: 'Raffa Emro (Biomechanics Fellow)',
    stat: 'V1.4',
    statLabel: 'Active Pilot',
    image: coPilotImage
  },
  {
    id: 'slide-3',
    title: 'The Retention Engine & Storyboard Layout',
    subtitle: 'Chronological Short-Form Video Tracking Grid',
    badge: 'STORYBOARD & RETENTION ENGINE',
    achievement: 'Sub-150ms audio waveforms-to-frame alignment logic',
    team: ['Aditya Nugraha', 'Iftitah Ranjana'],
    description: 'A chronological matrix that synchronizes visual highlights and caption text frames with soundwave peaks via local FFT processing, preventing brain fatigue and visual delay.',
    quote: '"We map text overlays to standard visual delay limits (150ms), locking down retention securely without heavy render costs."',
    quoteAuthor: 'Shandy (Fellow Partner)',
    stat: '0ms',
    statLabel: 'Overlay Lag',
    image: storyboardImage
  },
  {
    id: 'slide-4',
    title: 'Pitch Presentation: The Short-Form Production Co-Pilot',
    subtitle: 'First Principles Academic Deck Wins $300 Sponsorship',
    badge: 'FELLOWSHIP PITCH WIN',
    achievement: 'Earning unanimous judge backing at student science forums',
    team: ['Alif Kenzie', 'Athaillah Farrel'],
    description: 'Our fellows—Althaf, Raffa, and Shandy—deconstructed traditional content pipelines down to first principles of attention. By proving a systematic, template-free model, they earned 1st place in the technical track.',
    quote: '"Stripping away templates allowed us to build a tool targeted specifically to attention spans. This won over the academic jury."',
    quoteAuthor: 'Iftitah Ranjana (Advisor)',
    stat: '$300',
    statLabel: 'Seed Win',
    image: slidesImage
  }
];

export default function AcademyWorkshops() {
  const [activeChannel, setActiveChannel] = useState<string>('welcome');
  const [joinedDiscord, setJoinedDiscord] = useState<boolean>(false);
  const [usernameInput, setUsernameInput] = useState<string>('');
  const [remindedEventIds, setRemindedEventIds] = useState<string[]>([]);
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % CAROUSEL_SLIDES.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);
  const [messages, setMessages] = useState<Record<string, Array<{ sender: string, role: string, avatar: string, time: string, text: string, replies?: number }>>>({
    'welcome': [
      {
        sender: 'Iftitah Ranjana Ahtikiszi',
        role: 'Founder',
        avatar: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&q=80&w=150&h=150',
        time: 'Today at 09:12 AM',
        text: 'Welcome to the First Principles Fellowship Operations Hub! 🧬 This Discord server serves as our main global laboratory, workspace, and live peer review room. Please introduce your scientific disciplines in #peer-review and assign your active roles!',
      },
      {
        sender: 'Alif Kenzie Wibiyoso',
        role: 'Colleague',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150',
        time: 'Today at 09:45 AM',
        text: 'Welcome everyone! High school and undergraduate fellows: make sure to bookmark the #iysa-prep channel where we align project boards for international jury review cycles.'
      }
    ],
    'announcements': [
      {
        sender: 'Iftitah Ranjana Ahtikiszi',
        role: 'Founder',
        avatar: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&q=80&w=150&h=150',
        time: 'Yesterday at 04:20 PM',
        text: '🚨 RE-ALIGNMENT UPDATE: We have completely streamlined our mentorship roster to ensure extreme qualitative focus. Our academic audit workflows, stage lectures, and deconstruction circles are now fully led by our active peer advisors. Let’s make this research chapter our most rigorous yet!',
      },
      {
        sender: 'Iftitah Ranjana Ahtikiszi',
        role: 'Founder',
        avatar: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&q=80&w=150&h=150',
        time: 'Friday at 11:30 AM',
        text: 'We are officially scheduling four new high-impact interactive training workshops directly here on the Live Stage channel. Mark your digital trackers and check the calendar!'
      }
    ],
    'literature-audit': [
      {
        sender: 'Raffa Emro',
        role: 'Alumnus',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150',
        time: 'Today at 08:00 AM',
        text: 'Just uploaded our revised abstract on mechatronic biomechanical load modeling. We shifted our design limits using raw bone elasticity constants rather than generic stress charts. Can someone audit the integrity of this assumption?',
      },
      {
        sender: 'Iftitah Ranjana Ahtikiszi',
        role: 'Founder',
        avatar: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&q=80&w=150&h=150',
        time: 'Today at 10:14 AM',
        text: '@Raffa Emro This is superb. Relying on raw anatomical benchmarks isolates real physical constraints rather than software defaults. Let’s do a live whiteboard breakdown on the Stage this Sunday at 20:30 WIB.',
      }
    ],
    'mentorship-circle': [
      {
        sender: 'Athaillah Farrel',
        role: 'Fellow',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150&h=150',
        time: 'Yesterday at 01:15 PM',
        text: 'Struggling to isolate an elegant independent variable for biofuel cell output rates. Our substrate mixes have varying impurities that might corrupt the telemetry.'
      },
      {
        sender: 'Iftitah Ranjana Ahtikiszi',
        role: 'Founder',
        avatar: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&q=80&w=150&h=150',
        time: 'Yesterday at 03:00 PM',
        text: 'Deconstruct the impurities. Can you filter them down to a standardized molecular threshold? Or write a calibration offset using a constant control run? Shoot over your reactor equations, and we will model it directly.'
      }
    ],
    'iysa-prep': [
      {
        sender: 'Alif Kenzie Wibiyoso',
        role: 'Colleague',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150',
        time: 'Thursday at 02:40 PM',
        text: 'Checklist for local board submissions: (1) Abstract strictly <= 250 words, (2) Detailed bibliography of >= 8 high-tier source materials, (3) Labeled control schema. No exceptions.',
      }
    ]
  });

  const [activeStageListeners, setActiveStageListeners] = useState(42);
  const [userJoinedStage, setUserJoinedStage] = useState(false);
  const [typedMessage, setTypedMessage] = useState('');

  const handleJoinPortal = (e: FormEvent) => {
    e.preventDefault();
    if (!usernameInput.trim()) return;
    setJoinedDiscord(true);
  };

  const handleSetReminder = (id: string) => {
    if (remindedEventIds.includes(id)) {
      setRemindedEventIds(prev => prev.filter(item => item !== id));
    } else {
      setRemindedEventIds(prev => [...prev, id]);
    }
  };

  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    if (!typedMessage.trim() || activeChannel === 'workshop-stage') return;

    const newMsg = {
      sender: 'Fellow Candidate (You)',
      role: 'Candidate',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150&h=150',
      time: 'Just now',
      text: typedMessage
    };

    setMessages(prev => ({
      ...prev,
      [activeChannel]: [...(prev[activeChannel] || []), newMsg]
    }));
    setTypedMessage('');
  };

  return (
    <div className="bg-[#fcfbf9] py-8 md:py-12 border-b border-[#e6dfd3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Full-screen Carousel Background Hero (First Section of Discord Hub) */}
        <div id="discord-hero-section" className="relative mb-12 rounded-2xl overflow-hidden border border-[#e2dacb] shadow-lg text-white bg-[#0f1d2f] p-4 sm:p-6 md:p-10 select-none min-h-[400px] md:min-h-[480px] flex flex-col justify-between">
          
          {/* Background Images with transitions */}
          <div className="absolute inset-0 z-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 w-full h-full"
              >
                <img
                  src={CAROUSEL_SLIDES[currentSlide].image}
                  alt={CAROUSEL_SLIDES[currentSlide].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-85"
                />
                {/* Advanced Gradient scrims for high-contrast readability with higher transparency */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-slate-950/45" />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-transparent to-[#1e3d30]/15" />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Foreground Content */}
          <div className="relative z-10 space-y-8 h-full flex flex-col justify-between">
            {/* Upper row: Title */}
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
              {/* Left Column: Title and details */}
              <div className="max-w-3xl space-y-3">
                <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold uppercase tracking-widest bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full w-fit">
                  <Radio size={14} className="animate-pulse text-emerald-400" />
                  <span>Fellowship Operations Headquarters</span>
                </div>
                
                <h2 className="text-2xl md:text-3.5xl font-sans font-extrabold text-white tracking-tight drop-shadow-sm">
                  First Principles Discord Server
                </h2>
                
                <p className="text-slate-300 text-sm leading-relaxed max-w-2xl font-sans drop-shadow-sm">
                  All active Fellowship operations, live writing workshops, academic peer reviews, and interactive jury training stages occur in our secure, dedicated Discord server. We operate a highly collaborative hub where peers exchange blueprints, deconstruct experimental systems, and prepare award-winning investigations without physical borders.
                </p>
              </div>
            </div>

            {/* Lower row: Join CTA bar with higher transparency */}
            <div className="bg-black/35 backdrop-blur-md text-white rounded-xl p-5 md:p-6 border border-white/10 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-1 w-full md:max-w-xl">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="font-mono text-[10px] text-emerald-300 font-bold uppercase tracking-wider">
                    Active Operations Hub 
                  </span>
                </div>
                <h3 className="text-md sm:text-lg font-sans font-bold">
                  Join 100+ Scientific Minds Working In Parallel
                </h3>
                <p className="text-[11px] text-[#ebd8be] leading-relaxed font-mono mt-1 opacity-90">
                  Get direct channels for literature audits, submit abstracts, and connect to live stage sessions.
                </p>
              </div>

              {!joinedDiscord ? (
                <form onSubmit={handleJoinPortal} className="w-full md:w-auto flex flex-col sm:flex-row gap-2 shrink-0">
                  <input 
                    type="text" 
                    placeholder="Enter Discord Username..." 
                    value={usernameInput}
                    onChange={(e) => setUsernameInput(e.target.value)}
                    className="px-4 py-2 bg-slate-900/40 hover:bg-slate-900/60 focus:bg-slate-950/80 backdrop-blur-sm text-xs font-semibold rounded-lg border border-white/20 focus:outline-none focus:border-emerald-400 text-white placeholder-slate-400 transition-all min-w-[200px]"
                  />
                  <button
                    type="submit"
                    id="btn-discord-join"
                    className="px-5 py-2 bg-[#ebd8be]/95 hover:bg-[#ebd8be] active:scale-95 text-[#0f1d2f] text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-all shadow-md shrink-0"
                  >
                    <span>Generate Invite Link</span>
                    <ArrowRight size={13} />
                  </button>
                </form>
              ) : (
                <div className="bg-emerald-950/40 backdrop-blur-sm border border-emerald-500/30 px-4 py-3 rounded-xl text-center md:text-left flex flex-col sm:flex-row items-center gap-3">
                  <div className="bg-emerald-500/25 p-1.5 rounded-lg text-emerald-300 shrink-0">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-mono font-bold tracking-widest text-[#22c55e] block leading-none mb-1">Registry Approved</span>
                    <span className="text-xs font-mono font-bold">Invite Generated for @{usernameInput}!</span>
                    <a 
                      href="https://discord.gg/jv37vedQXc" 
                      target="_blank" 
                      rel="noreferrer"
                      className="mt-0.5 text-xs text-[#ebd8be] hover:underline flex items-center justify-center sm:justify-start gap-1 font-semibold"
                    >
                      <span>Click here to enter concord desk</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Discord Interface Simulator Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          
          {/* Mock Discord UI Simulator (Left 8 columns) */}
          <div className="lg:col-span-8 bg-[#1e2329] rounded-2xl overflow-hidden border border-slate-700/50 shadow-xl relative md:grid md:grid-cols-12 flex flex-col">
            
            {/* Sidebar backdrop overlay on mobile */}
            {isMobileSidebarOpen && (
              <div 
                className="md:hidden absolute inset-0 bg-black/60 z-20 backdrop-blur-xs transition-opacity duration-300" 
                onClick={() => setIsMobileSidebarOpen(false)}
              />
            )}

            {/* Left Channel Sidebar */}
            <div className={`${
              isMobileSidebarOpen 
                ? 'translate-x-0 opacity-100 pointer-events-auto shadow-2xl' 
                : '-translate-x-full md:translate-x-0 opacity-0 md:opacity-100 pointer-events-none md:pointer-events-auto'
            } absolute md:relative inset-y-0 left-0 w-60 sm:w-64 md:w-auto md:col-span-4 bg-[#14181a] border-r border-[#1e2329] p-3 text-slate-300 flex flex-col justify-between h-[520px] select-none z-30 transition-all duration-300 ease-out`}>
              
              <div className="space-y-4">
                {/* Server branding header */}
                <div className="flex items-center justify-between border-b border-slate-700/50 pb-2 mb-2">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <div className="bg-[#315341] text-xs font-black p-1.5 rounded-lg text-[#ebd8be] font-serif shrink-0">FPF</div>
                    <span className="text-xs font-bold text-white tracking-tight truncate">First Principles Lab</span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <Shield size={13} className="text-emerald-400 shrink-0" />
                    {/* Mobile Close Button */}
                    <button
                      onClick={() => setIsMobileSidebarOpen(false)}
                      className="md:hidden p-1 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                      aria-label="Close Sidebar"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Categories */}
                <div className="space-y-1.5">
                  <span className="text-[9px] uppercase font-bold tracking-wider text-slate-500 block px-2">📌 Welcome Desk</span>
                  {[
                    { id: 'welcome', label: 'welcome-rules', type: 'text' },
                    { id: 'announcements', label: 'announcements', type: 'text', badge: 'NEW' }
                  ].map(ch => (
                    <button
                      key={ch.id}
                      onClick={() => {
                        setActiveChannel(ch.id);
                        setIsMobileSidebarOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        activeChannel === ch.id 
                          ? 'bg-[#315341]/40 text-emerald-300 font-bold border-l-2 border-emerald-400 pl-2' 
                          : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <span className="flex items-center gap-1.5 min-w-0 truncate">
                        <Hash size={13} className="text-slate-500 shrink-0" />
                        <span className="truncate">{ch.label}</span>
                      </span>
                      {ch.badge && (
                        <span className="bg-emerald-500 text-white font-mono text-[8px] px-1 rounded-sm shrink-0 font-bold tracking-wider">{ch.badge}</span>
                      )}
                    </button>
                  ))}
                </div>

                <div className="space-y-1.5">
                  <span className="text-[9px] uppercase font-bold tracking-wider text-slate-500 block px-2">🎙️ Workshop Stage</span>
                  <button
                    onClick={() => {
                      setActiveChannel('workshop-stage');
                      setIsMobileSidebarOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      activeChannel === 'workshop-stage' 
                        ? 'bg-[#315341]/40 text-emerald-300 font-bold border-l-2 border-emerald-400 pl-2' 
                        : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span className="flex items-center gap-1.5 min-w-0 truncate">
                      <Volume2 size={13} className="text-emerald-400 shrink-0 animate-bounce" />
                      <span className="truncate">workshop-stage</span>
                    </span>
                    <span className="bg-rose-500 text-white font-mono text-[8px] px-1 rounded-sm shrink-0 font-bold tracking-wider flex items-center gap-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                      LIVE
                    </span>
                  </button>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[9px] uppercase font-bold tracking-wider text-slate-500 block px-2">✍️ Operations Desk</span>
                  {[
                    { id: 'literature-audit', label: 'literature-audit', type: 'text' },
                    { id: 'mentorship-circle', label: 'mentorship-circle', type: 'text' },
                    { id: 'iysa-prep', label: 'iysa-prep', type: 'text' },
                  ].map(ch => (
                    <button
                      key={ch.id}
                      onClick={() => {
                        setActiveChannel(ch.id);
                        setIsMobileSidebarOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        activeChannel === ch.id 
                          ? 'bg-[#315341]/40 text-emerald-300 font-bold border-l-2 border-emerald-400 pl-2' 
                          : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <span className="flex items-center gap-1.5 min-w-0 truncate">
                        <Hash size={13} className="text-slate-500 shrink-0" />
                        <span className="truncate">{ch.label}</span>
                      </span>
                    </button>
                  ))}
                </div>

              </div>

              {/* User Desk Info bar footer of sidebar */}
              <div className="bg-[#0f1112] p-2 rounded-xl flex items-center justify-between border border-slate-800">
                <div className="flex items-center gap-1.5 min-w-0">
                  <div className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold font-mono text-[10px] border border-emerald-500/30 shrink-0">
                    A
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-[10px] font-bold text-white truncate">Fellow Associate</h4>
                    <span className="text-[8px] text-slate-500 block leading-none saturate-50">Operations Active</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-slate-400 shrink-0">
                  <Mic size={11} className="hover:text-white cursor-pointer" />
                  <Settings size={11} className="hover:text-white cursor-pointer" />
                </div>
              </div>

            </div>

            {/* Chat Body & Messages Area (8 columns) */}
            <div className="col-span-8 bg-[#1e2329] p-4 flex flex-col justify-between h-[520px] w-full">
              
              {/* Channel Top Header info */}
              <div className="flex items-center justify-between border-b border-slate-700/40 pb-3 mb-4 shrink-0">
                <div className="flex items-center gap-2 min-w-0">
                  {/* Mobile Sidebar Toggle Button */}
                  <button 
                    onClick={() => setIsMobileSidebarOpen(true)}
                    className="md:hidden p-1.5 -ml-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0"
                    aria-label="Toggle Channels"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                  </button>
                  <span className="text-slate-400 font-bold text-sm shrink-0">
                    {activeChannel === 'workshop-stage' ? '🎙️' : '#'}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xs font-extrabold text-white font-mono uppercase tracking-wide truncate">
                      {activeChannel}
                    </h3>
                    <p className="text-[10px] text-slate-400 truncate hidden sm:block">
                      {activeChannel === 'welcome' && 'Read rules, welcome codes, and verify roles.'}
                      {activeChannel === 'announcements' && 'Operational reports, core schedules, and academy announcements.'}
                      {activeChannel === 'workshop-stage' && 'Interactive stage streams and panel dialogues.'}
                      {activeChannel === 'literature-audit' && 'Submit abstracts and literature analysis queries for peer audit review.'}
                      {activeChannel === 'mentorship-circle' && 'Direct, unfiltered drop-in mentorship support threads.'}
                      {activeChannel === 'iysa-prep' && 'Align systems benchmarks specifically targeting Olympiad success guides.'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-mono text-emerald-400 font-extrabold tracking-widest bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-sm shrink-0">
                    {activeChannel === 'workshop-stage' ? `${activeStageListeners} ON STAGE` : '104 ONLINE'}
                  </span>
                </div>
              </div>

              {/* Message scroll container / Interactive Area */}
              <div className="flex-1 overflow-y-auto space-y-4 pr-1 scrollbar-thin scrollbar-thumb-slate-750">
                {activeChannel === 'workshop-stage' ? (
                  /* Audio Stage Simulator Spec */
                  <div className="py-6 flex flex-col items-center justify-center h-full text-center space-y-4 max-w-md mx-auto">
                    <div className="relative">
                      <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 flex items-center justify-center animate-pulse">
                        <Radio size={32} />
                      </div>
                      <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-rose-500 border-2 border-[#1e2329] rounded-full animate-ping" />
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-white text-xs font-extrabold tracking-tight uppercase">
                        Fellowship Training Audio Stage
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-normal">
                        A peer dialogue is currently active on this frequency. Join to hear Iftitah Ranjana break down literature structures, peer reviewers audit posters, and high-school candidates query methodology limits.
                      </p>
                    </div>

                    {/* Speakers panel */}
                    <div className="bg-[#14181a] border border-slate-700/50 p-2.5 rounded-xl w-full flex items-center justify-between gap-3 text-left">
                      <div className="flex items-center gap-3">
                        <img 
                          src={MENTORS.find(m => m.id === 'm-founder')?.imageUrl || "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&q=80&w=150&h=150"} 
                          alt="Iftitah Ranjana"
                          className="w-10 h-10 rounded-lg object-cover ring-2 ring-emerald-500 shadow-sm shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <span className="text-[8px] bg-emerald-50 text-emerald-800 border border-emerald-250/50 rounded px-1 py-0.2 uppercase font-extrabold tracking-wider pointer-events-none select-none font-mono">
                            Host Speaker
                          </span>
                          <h5 className="text-[11px] font-bold text-white mt-0.5">Iftitah Ranjana Ahtikiszi</h5>
                          <p className="text-[9px] text-slate-400 leading-none truncate max-w-[170px]">Presenting: Scientific Deconstruction Essentials</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-2 py-1 rounded-lg text-[9px] font-mono leading-none">
                        <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                        <span>TRANSCRIPTION LIVE</span>
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        onClick={() => {
                          if (userJoinedStage) {
                            setUserJoinedStage(false);
                            setActiveStageListeners(p => p - 1);
                          } else {
                            setUserJoinedStage(true);
                            setActiveStageListeners(p => p + 1);
                          }
                        }}
                        className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                          userJoinedStage
                            ? 'bg-rose-600/25 border border-rose-500 text-rose-300 hover:bg-rose-600/35'
                            : 'bg-emerald-600 border border-emerald-500 hover:bg-emerald-500 text-white shadow-md'
                        }`}
                      >
                        {userJoinedStage ? 'Disconnect Voice Frequency' : 'Connect to Live Audio Stream'}
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Standard text messages listing */
                  (messages[activeChannel] || []).map((msg, i) => (
                    <div key={i} className="flex gap-3 hover:bg-slate-800/10 p-1.5 rounded-lg transition-colors group">
                      <img 
                        src={msg.avatar} 
                        alt={msg.sender} 
                        className="w-8 h-8 rounded-lg object-cover bg-slate-700 shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-baseline gap-2">
                          <span className="text-xs font-bold text-slate-200">{msg.sender}</span>
                          <span className={`px-1 rounded text-[8px] font-extrabold uppercase tracking-wide font-mono ${
                            msg.role === 'Founder' 
                              ? 'bg-rose-500/15 text-rose-400' 
                              : msg.role === 'Colleague' 
                              ? 'bg-blue-500/15 text-blue-400' 
                              : msg.role === 'Alumnus'
                              ? 'bg-amber-500/15 text-amber-400'
                              : 'bg-emerald-500/15 text-emerald-400'
                          }`}>
                            {msg.role}
                          </span>
                          <span className="text-[8px] text-slate-500">{msg.time}</span>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed break-words">{msg.text}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Chat Input form (only valid for text channels) */}
              {activeChannel !== 'workshop-stage' && (
                <form onSubmit={handleSendMessage} className="mt-4 pt-3 border-t border-slate-700/40 shrink-0 flex items-center gap-2">
                  <div className="relative flex-1">
                    <input 
                      type="text" 
                      placeholder={`Message ${activeChannel === 'welcome' ? '#welcome-rules' : `#${activeChannel}`}...`}
                      value={typedMessage}
                      onChange={(e) => setTypedMessage(e.target.value)}
                      className="w-full px-4 py-2 bg-[#14181a] border border-slate-750 focus:border-slate-600 rounded-lg text-xs focus:outline-none text-white placeholder-slate-500"
                    />
                    <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1.5 text-slate-500 hover:text-slate-300 cursor-pointer pointer-events-none">
                      <Gift size={13} />
                      <Smile size={13} />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="p-2 bg-[#315341] hover:bg-emerald-800 text-white rounded-lg transition-all"
                  >
                    <Send size={13} />
                  </button>
                </form>
              )}

            </div>

          </div>

          {/* Right Information Sidebar / Details Check & Contacts (Right 4 columns) */}
          <div className="lg:col-span-4 bg-[#f5f2eb] border border-[#e2dacb] rounded-xl p-5 shadow-sm space-y-5 h-full">
            
            <div className="border-b border-[#e2dacb]/60 pb-3">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#315341]">Primary Contact</span>
              <h3 className="font-sans font-bold text-sm text-[#0f1d2f] mt-0.5">Academic Lead & Advisor</h3>
            </div>

            {/* Mentor Circle Direct Access */}
            <div className="bg-white border border-[#e2dacb]/70 rounded-xl p-4 space-y-3">
              {MENTORS.map(m => (
                <div key={m.id} className="space-y-3">
                  <div className="flex gap-3">
                    <img 
                      src={m.imageUrl} 
                      alt={m.name} 
                      className="w-12 h-12 rounded-lg object-cover border border-[#e2dacb]/60 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-bold text-xs text-[#0f1d2f]">{m.name}</h4>
                      <p className="text-[9px] text-slate-500 font-bold leading-tight uppercase mt-0.5 tracking-wider">{m.role}</p>
                      <p className="text-[9px] text-[#315341] font-semibold mt-1 font-mono">{m.institution}</p>
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-600 leading-relaxed border-t border-[#fcfbf9] pt-2">
                    {m.bio}
                  </p>
                  <div className="pt-2 border-t border-[#f5f2eb] space-y-1 text-[10px] text-slate-600">
                    <div>
                      <span className="font-bold">Active Advice Office Hours:</span>
                      <p className="text-slate-500 font-mono text-[9px] mt-0.5">{m.availability}</p>
                    </div>
                    <div>
                      <span className="font-bold">Contact Node:</span>
                      <p className="text-[#315341] font-mono text-[9px] mt-0.5">{m.email}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-emerald-50 text-emerald-800 p-4 rounded-xl border border-emerald-250/40 text-xs space-y-1.5">
              <span className="font-bold block">Academic Inquiry?</span>
              <p className="text-[11px] text-emerald-700/90 leading-normal">
                We welcome your academic inquiries! Please feel free to post your inquiry in its respective forum under the specialization category for open feedback from the community.
              </p>
            </div>

            {/* Live Discord Activity Stream Widget */}
            <div className="border-t border-[#e2dacb]/60 pt-5 space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#315341]">Realtime Guild Pulse</span>
              </div>
              <h3 className="font-sans font-bold text-xs text-[#0f1d2f]">Live Server Presence</h3>
              <div className="rounded-xl overflow-hidden shadow-sm border border-[#e2dacb] bg-[#2f3136] h-[340px] w-full">
                <iframe 
                  src="https://discord.com/widget?id=1441704299770937374&theme=dark" 
                  width="100%" 
                  height="100%" 
                  allowtransparency="true"
                  frameBorder="0" 
                  sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts" 
                  title="Official First Principles Discord Guild Realtime Feed"
                />
              </div>
              <p className="text-[9px] text-slate-500 text-center italic leading-tight">
                This widget displays online member presence and active channels directly from Discord.
              </p>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
