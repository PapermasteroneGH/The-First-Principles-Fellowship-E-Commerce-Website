/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MENTORS } from '../data.ts';
import { Mentor } from '../types.ts';
import { Users, Search, Sliders, MessageSquare, Mail, Calendar, CheckSquare, Sparkles, X } from 'lucide-react';

export default function MentorshipCircle() {
  const [activeExpertise, setActiveExpertise] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Interactive match state
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);
  const [meetingTopic, setMeetingTopic] = useState<string>('abstract-review');
  const [bookingConfirmation, setBookingConfirmation] = useState<string | null>(null);

  const filterExpertiseList = [
    'All', 'Applied Mechatronics', 'Applied IoT', 'Smart Urban Planning', 'Chemical Engineering', 'Pure Mathematics', 'Linguistics', 'Programming', 'Artificial Intelligence', 'Edge Computing', 'Research Methods'
  ];

  const filteredMentors = MENTORS.filter((mentor) => {
    const matchesSearch = 
      mentor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mentor.institution.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mentor.expertise.some(e => e.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesExpertise = 
      activeExpertise === 'All' || 
      mentor.expertise.some(e => e === activeExpertise);

    return matchesSearch && matchesExpertise;
  });

  const handleRequestMeeting = () => {
    if (!selectedMentor) return;

    let responseTemplate = '';
    const name = selectedMentor.name;
    
    switch (meetingTopic) {
      case 'abstract-review':
        responseTemplate = `Hi there! I would be delighted to perform a structural line-by-line review of your 250-word abstract. Let's make sure your experimental controls and independent variables are clearly isolated. I have opened a slot during my upcoming office hours: (${selectedMentor.availability}). Look forward to analyzing your data! - ${name}`;
        break;
      case 'methodology-audit':
        responseTemplate = `Greetings. Checking the physical laws and chemical safety of your study is crucial before committing to extensive trials. Please bring your draft laboratory notebook, lists of chemical agents, and a outline of your equipment plans. I will verify your setup during my availability slot. - ${name}`;
        break;
      case 'competition-pitching':
        responseTemplate = `Hello student. Pitching to IYSA affiliated competition judges demands extreme composure and clear data representation. We will do a simulated 3-minute oral defense and dry run your poster visual grids. Let's connect soon! - ${name}`;
        break;
      default:
        responseTemplate = `Great to connect with you. Please prepare your broad research questions and first-principles deconstruction notes. Let's look over your outline. - ${name}`;
    }

    setBookingConfirmation(responseTemplate);
  };

  return (
    <div className="bg-[#fcfbf9] py-12 border-b border-[#e6dfd3]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Navigation / Header */}
        <div className="max-w-3xl mb-10">
          <div className="flex items-center gap-2 text-[#315341] font-mono text-sm font-semibold mb-2">
            <Users size={16} />
            <span>Inclusive Partnership Circle</span>
          </div>
          <h2 className="text-3xl font-sans font-bold text-[#0f1d2f] tracking-tight">
            Academic Mentors & Fellow Profiles
          </h2>
          <p className="text-slate-600 mt-2">
            Receive elite advice from university researchers and senior educators. Tap into weekly virtual workspace cohorts, direct messaging portals, and academic audits.
          </p>
        </div>

        {/* Directory Controls */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-8">
          
          {/* Input Search */}
          <div className="md:col-span-5 relative flex items-center">
            <Search size={16} className="absolute left-3 text-slate-400 pointer-events-none" />
            <input
              id="search-mentors"
              type="text"
              placeholder="Search mentors by name, institution, specialties..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-[#e2dacb] text-xs text-[#0f1d2f] focus:outline-none focus:ring-1 focus:ring-[#315341] focus:border-[#315341] bg-white transition-all shadow-sm flex items-center"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 focus:outline-none text-slate-400 hover:text-slate-600 transition-colors flex items-center justify-center"
                title="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Quick Select filter Tag */}
          <div className="md:col-span-7 flex flex-wrap gap-2 items-center justify-start md:justify-end">
            <div className="flex items-center gap-1 text-slate-500 text-xs font-semibold mr-1">
              <Sliders size={13} className="text-[#315341]" />
              <span>Specialty:</span>
            </div>
            {filterExpertiseList.map((exp) => (
              <button
                key={exp}
                id={`btn-mentor-filter-${exp.toLowerCase().replace(/[^a-z]+/g, '')}`}
                onClick={() => setActiveExpertise(exp)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-semibold border transition-all duration-150 ${
                  activeExpertise === exp
                    ? 'bg-[#315341] border-[#315341] text-[#fcfbf9] shadow-xs'
                    : 'bg-white border-[#e2dacb] text-slate-700 hover:border-slate-400'
                }`}
              >
                {exp}
              </button>
            ))}
          </div>

        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredMentors.map((mentor) => (
            <div
              key={mentor.id}
              id={`mentor-card-${mentor.id}`}
              className="bg-white border border-[#e2dacb] rounded-xl overflow-hidden shadow-sm flex flex-col justify-between"
            >
              <div>
                {/* Visual Header Block */}
                <div className="relative h-24 bg-[#f5f2eb] border-b border-[#e2dacb] flex items-end justify-center">
                  <div className="absolute top-3 right-3 bg-white/95 px-2 py-0.5 rounded border border-[#e2dacb] text-[10px] font-mono font-bold text-[#315341]">
                    VERIFIED MENTOR
                  </div>
                  {/* Persona Placeholder circle */}
                  <div className="absolute -bottom-6 w-16 h-16 rounded-full border-2 border-white bg-white shadow-md overflow-hidden flex items-center justify-center">
                    <img 
                      src={mentor.imageUrl} 
                      alt={mentor.name} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                <div className="pt-8 px-5 pb-4 text-center space-y-1">
                  <h3 className="font-sans font-bold text-[#0f1d2f] text-sm leading-snug">
                    {mentor.name}
                  </h3>
                  <p className="text-[10px] font-semibold text-[#315341] uppercase tracking-wider">
                    {mentor.institution}
                  </p>
                  <p className="text-xs text-slate-500 italic font-medium leading-snug">
                    {mentor.role}
                  </p>

                  <p className="text-[11px] text-slate-600 leading-relaxed text-left pt-3">
                    {mentor.bio}
                  </p>
                </div>
              </div>

              {/* Bottom tag metadata & actions */}
              <div className="px-5 pb-5 pt-3 border-t border-slate-50/80 space-y-3 bg-neutral-50/50">
                <div className="flex flex-wrap gap-1 justify-center">
                  {mentor.expertise.map((exp, i) => (
                    <span key={i} className="text-[9px] bg-white text-slate-700 font-mono px-2 py-0.5 rounded border border-[#e2dacb] font-semibold">
                      {exp}
                    </span>
                  ))}
                </div>

                <button
                  id={`btn-request-mentor-${mentor.id}`}
                  onClick={() => {
                    setSelectedMentor(mentor);
                    setBookingConfirmation(null);
                  }}
                  className="w-full py-2 bg-[#0f1d2f] hover:bg-[#1f3754] text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                >
                  <MessageSquare size={13} />
                  <span>Book Methodology Audit</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive connection dialog box */}
        {selectedMentor && (
          <div 
            id="mentor-booking-modal-overlay"
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto"
            onClick={() => setSelectedMentor(null)}
          >
            <div 
              id="mentor-booking-modal-container"
              className="bg-white rounded-xl border border-[#e2dacb] max-w-lg w-full shadow-2xl p-6 md:p-8 space-y-5 text-[#0f1d2f]"
              onClick={(e) => e.stopPropagation()}
            >
              
              <div className="flex items-start justify-between border-b border-[#e2dacb]/40 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-[#e2dacb]">
                    <img 
                      src={selectedMentor.imageUrl} 
                      alt={selectedMentor.name} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-base">
                      Audit Request: {selectedMentor.name}
                    </h3>
                    <p className="text-xs text-[#315341] font-mono">{selectedMentor.institution}</p>
                  </div>
                </div>
                <button
                  id="btn-close-booking"
                  onClick={() => setSelectedMentor(null)}
                  className="p-1 px-2.5 bg-neutral-100 hover:bg-neutral-200 text-slate-600 rounded text-sm font-bold shadow-sm transition-colors"
                >
                  &times;
                </button>
              </div>

              {!bookingConfirmation ? (
                <div className="space-y-4 text-xs">
                  
                  <div className="space-y-1">
                    <label className="block font-bold text-slate-700">
                      Standard Availability Calendar:
                    </label>
                    <p className="text-slate-600 font-mono bg-slate-50 p-2.5 rounded border border-slate-200">
                      {selectedMentor.availability}
                    </p>
                  </div>

                  {/* Booking Category selector dropdown */}
                  <div className="space-y-1.5">
                    <label htmlFor="meeting-topic-select" className="block font-bold text-slate-700">
                      Choose Audit Advisory Focus:
                    </label>
                    <select
                      id="meeting-topic-select"
                      value={meetingTopic}
                      onChange={(e) => setMeetingTopic(e.target.value)}
                      className="w-full p-2.5 rounded-lg border border-[#e2dacb] text-slate-800 bg-white font-medium focus:ring-1 focus:ring-[#315341]"
                    >
                      <option value="abstract-review">Line-By-Line Abstract Logic Review</option>
                      <option value="methodology-audit">Axiomatic Methodology & Safety Audit</option>
                      <option value="competition-pitching">IYSA Affiliate Pitching Defense Rehearsal</option>
                    </select>
                  </div>

                  <p className="text-[11px] text-slate-500 italic">
                    Note: Our academic audits are completamente free of charge for approved High School/Undergraduate fellows. Mentors typically reply within 24 hours of booking.
                  </p>

                  <div className="flex gap-2 justify-end pt-2">
                    <button
                      onClick={() => setSelectedMentor(null)}
                      className="px-4 py-2 bg-[#fcfbf9] border border-[#e2dacb] hover:bg-neutral-50 text-slate-700 rounded-lg font-semibold"
                    >
                      Cancel
                    </button>
                    <button
                      id="btn-submit-meeting-request"
                      onClick={handleRequestMeeting}
                      className="px-5 py-2 bg-[#315341] hover:bg-[#203a2c] text-white rounded-lg font-semibold flex items-center gap-1.5"
                    >
                      <Calendar size={13} />
                      <span>Request verified match</span>
                    </button>
                  </div>

                </div>
              ) : (
                <div className="space-y-4">
                  <div className="bg-emerald-50/50 p-4 border border-emerald-200 rounded-lg text-xs space-y-2 mt-2">
                    <div className="flex items-center gap-2 text-emerald-800 font-bold">
                      <Sparkles size={16} />
                      <span>Advisory Slot Reserved!</span>
                    </div>
                    <p className="text-slate-700 font-serif leading-relaxed italic">
                      &ldquo;{bookingConfirmation}&rdquo;
                    </p>
                  </div>

                  <div className="p-3 bg-neutral-50 rounded-lg border border-slate-200 text-[11px] text-slate-500 space-y-1">
                    <ul className="list-disc list-inside space-y-0.5">
                      <li>Instructor Email: <span className="font-mono text-slate-700">{selectedMentor.email}</span></li>
                      <li>Platform: Zoom Integration (Secure Fellowship Cohort Lobby)</li>
                      <li>Requirement: Prepare your First Principles Solver proposal beforehand.</li>
                    </ul>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      onClick={() => setSelectedMentor(null)}
                      className="px-5 py-2 bg-[#0f1d2f] hover:bg-slate-800 text-white text-xs font-semibold rounded-lg"
                    >
                      Conclude Match
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
