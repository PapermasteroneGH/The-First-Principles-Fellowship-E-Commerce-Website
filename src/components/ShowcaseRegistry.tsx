/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CASE_STUDIES } from '../data.ts';
import { CaseStudy } from '../types.ts';
import { Search, Sliders, BookOpen, Clock, Tag, Award, UserCheck, ExternalLink, X } from 'lucide-react';

export default function ShowcaseRegistry() {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedField, setSelectedField] = useState<string>('All');
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  // Dynamic stats calculations
  const totalStudiesCount = CASE_STUDIES.length;
  const awardedCount = CASE_STUDIES.filter(s => s.awards && (
    s.awards.includes('Medal') || 
    s.awards.includes('Winner') || 
    s.awards.includes('Highlight') || 
    s.awards.includes('Finalist') || 
    s.awards.includes('Award') || 
    s.awards.includes('Achievement')
  )).length;
  const preprintsCount = CASE_STUDIES.filter(s => s.awards && (
    s.awards.includes('Preprint') || 
    s.awards.includes('Proposal') || 
    s.awards.includes('Framework')
  )).length;

  // Filter conditions
  const filteredStudies = CASE_STUDIES.filter((study) => {
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch = 
      study.title.toLowerCase().includes(query) ||
      study.abstract.toLowerCase().includes(query) ||
      study.methodology.toLowerCase().includes(query) ||
      study.results.toLowerCase().includes(query) ||
      (study.awards && study.awards.toLowerCase().includes(query)) ||
      study.authors.some(a => a.toLowerCase().includes(query)) ||
      study.tags.some(t => t.toLowerCase().includes(query));

    const matchesField = selectedField === 'All' || study.field === selectedField;

    return matchesSearch && matchesField;
  });

  const fields = ['All', 'Sustainability', 'Artificial Intelligence', 'Engineering', 'Economics', 'Social Science', 'Mathematics', 'Bio-engineering', 'Human Factors'];

  return (
    <div className="bg-[#fcfbf9] py-12 border-b border-[#e6dfd3]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Module Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-[#315341] font-mono text-sm font-semibold mb-2">
              <BookOpen size={16} />
              <span>Fellow Academic Repository</span>
            </div>
            <h2 className="text-3xl font-sans font-bold text-[#0f1d2f] tracking-tight">
              Project Showcases & Case Studies
            </h2>
            <p className="text-slate-600 mt-2 max-w-xl">
              Explore peer-vetted publications and award-winning investigations written by First Principles fellows. Deconstruct their abstract modules, methodologies, and raw physical achievements.
            </p>
          </div>

          {/* Quick Stats Grid */}
          <div className="p-4 bg-[#f5f2eb] rounded-xl border border-[#e2dacb] flex items-center gap-6">
            <div>
              <div className="text-xl font-bold text-[#0f1d2f]">{totalStudiesCount}</div>
              <div className="text-[10px] uppercase font-mono tracking-wider font-semibold text-slate-500">Case Studies</div>
            </div>
            <div className="border-l border-[#e2dacb] h-8" />
            <div>
              <div className="text-xl font-bold text-[#315341]">{awardedCount}</div>
              <div className="text-[10px] uppercase font-mono tracking-wider font-semibold text-slate-500">Awarded Projects</div>
            </div>
            <div className="border-l border-[#e2dacb] h-8" />
            <div>
              <div className="text-xl font-bold text-[#0f1d2f]">{preprintsCount}</div>
              <div className="text-[10px] uppercase font-mono tracking-wider font-semibold text-slate-500">Preprints & Proposals</div>
            </div>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-8">
          {/* Keyword Search Input */}
          <div className="md:col-span-4 relative flex items-center">
            <Search size={18} className="absolute left-3 text-slate-400 pointer-events-none" />
            <input
              id="search-showcase"
              type="text"
              placeholder="Search by keywords, tags... "
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-[#e2dacb] text-sm text-[#0f1d2f] focus:outline-none focus:ring-1 focus:ring-[#315341] focus:border-[#315341] bg-white transition-all shadow-sm flex items-center"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 focus:outline-none text-slate-400 hover:text-slate-600 transition-colors flex items-center justify-center"
                title="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Field Category Filter Buttons */}
          <div className="md:col-span-8 flex flex-wrap gap-2 items-center justify-start md:justify-end">
            <div className="flex items-center gap-1.5 text-slate-500 text-xs font-semibold mr-1">
              <Sliders size={14} className="text-[#315341]" />
              <span>Disciplines:</span>
            </div>
            {fields.map((fName) => (
              <button
                key={fName}
                id={`filter-field-${fName.toLowerCase().replace(/[^a-z]+/g, '')}`}
                onClick={() => setSelectedField(fName)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-150 ${
                  selectedField === fName
                    ? 'bg-[#0f1d2f] border-[#0f1d2f] text-white shadow-sm'
                    : 'bg-white border-[#e2dacb] text-slate-700 hover:border-slate-400'
                }`}
              >
                {fName}
              </button>
            ))}
          </div>
        </div>

        {/* Cases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStudies.map((study) => (
            <div
              key={study.id}
              id={`study-card-${study.id}`}
              onClick={() => setSelectedStudy(study)}
              className="bg-white border border-[#e2dacb] hover:border-slate-400 rounded-xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-150 cursor-pointer group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-[#315341]/10 text-[#315341] rounded-md font-mono border border-[#315341]/10">
                    {study.field}
                  </span>
                  <span className="text-[11px] text-slate-400 flex items-center gap-1">
                    <Clock size={12} />
                    {study.publishedDate}
                  </span>
                </div>

                <h3 className="font-sans font-bold text-[#0f1d2f] text-base group-hover:text-[#315341] transition-colors leading-snug">
                  {study.title}
                </h3>
                
                <p className="text-xs text-slate-500 font-mono mt-1 italic">
                  By {study.authors.join(', ')}
                </p>

                <p className="text-xs text-slate-600 mt-3 line-clamp-3 leading-relaxed">
                  {study.abstract}
                </p>
              </div>

              <div className="mt-5 border-t border-[#f5f2eb] pt-4">
                {study.awards && (
                  <div className="flex items-center gap-1.5 text-amber-700 font-medium text-xs mb-3 bg-amber-50/75 p-1.5 rounded border border-amber-100">
                    <Award size={14} className="shrink-0" />
                    <span className="truncate">{study.awards}</span>
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5 mb-2">
                  {study.tags.map(tag => (
                    <span key={tag} className="inline-flex items-center gap-0.5 text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-mono font-medium">
                      <Tag size={8} />
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs font-semibold text-[#0f1d2f] mt-2 group-hover:underline">
                  <span>View Full Methodology & Data</span>
                  <span>&rarr;</span>
                </div>
              </div>
            </div>
          ))}

          {filteredStudies.length === 0 && (
            <div className="col-span-full py-16 text-center bg-white border border-[#e2dacb] rounded-xl flex flex-col items-center justify-center space-y-3">
              <BookOpen size={36} className="text-[#315341]/40" />
              <p className="text-slate-600 text-sm font-medium">
                No active case studies matching your query. Try a different category or search term.
              </p>
            </div>
          )}
        </div>

        {/* Detailed Modal Expander */}
        {selectedStudy && (
          <div 
            id="methodology-modal-overlay"
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto"
            onClick={() => setSelectedStudy(null)}
          >
            <div 
              id="methodology-modal-container"
              className="bg-white rounded-xl border border-[#e2dacb] max-w-3xl w-full max-h-[85vh] overflow-y-auto shadow-2xl p-6 md:p-8 space-y-6 text-[#0f1d2f]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-start justify-between border-b border-[#e2dacb]/40 pb-4">
                <div>
                  <div className="inline-block px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-[#315341]/10 text-[#315341] rounded-md font-mono mb-2">
                    {selectedStudy.field}
                  </div>
                  <h3 className="text-xl md:text-2xl font-sans font-bold leading-tight">
                    {selectedStudy.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-mono mt-1.5 flex items-center gap-1">
                    <UserCheck size={12} className="text-[#315341]" />
                    <span>Investigated by: {selectedStudy.authors.join(' & ')}</span>
                  </p>
                </div>
                <button
                  id="btn-close-modal"
                  onClick={() => setSelectedStudy(null)}
                  className="p-1 px-2.5 bg-neutral-100 hover:bg-neutral-200 text-slate-600 rounded text-sm font-bold shadow-sm transition-colors"
                >
                  &times;
                </button>
              </div>

              {/* Awards Alert if any */}
              {selectedStudy.awards && (
                <div className="flex items-center gap-2 p-3 bg-amber-50 border border-amber-200 text-amber-800 rounded-lg text-xs font-semibold">
                  <Award size={16} />
                  <span>Competition Standing: {selectedStudy.awards}</span>
                </div>
              )}

              {/* Grid content sections */}
              <div className="space-y-4 text-sm leading-relaxed">
                <div>
                  <h4 className="font-mono text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                    Scientific Abstract:
                  </h4>
                  <p className="text-slate-700 bg-[#fefdfb] border border-[#e2dacb]/50 p-4 rounded-lg text-[13px]">
                    {selectedStudy.abstract}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                    Experimental Methodology:
                  </h4>
                  <div className="text-slate-700 bg-[#f5f2eb]/40 border border-[#e2dacb]/40 p-4 rounded-lg text-[13px] grid grid-cols-1 gap-2 border-l-4 border-l-[#315341]">
                    <p>{selectedStudy.methodology}</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                    Empirical Research Results:
                  </h4>
                  <p className="text-slate-700 bg-emerald-50/20 border border-emerald-100 p-4 rounded-lg text-[13px] border-l-4 border-l-[#31c48d]">
                    {selectedStudy.results}
                  </p>
                </div>
              </div>

              {/* Tag badges */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-[#e2dacb]/40">
                {selectedStudy.tags.map(tag => (
                  <span key={tag} className="inline-flex items-center gap-1 text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-mono">
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Modal footer action */}
              <div className="flex justify-between items-center pt-4 border-t border-[#e2dacb]/20">
                {selectedStudy.url ? (
                  <a
                    href={selectedStudy.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#315341] hover:bg-[#254032] text-xs text-white font-bold rounded-lg transition-colors font-mono"
                  >
                    <ExternalLink size={12} />
                    <span>Read Full Document</span>
                  </a>
                ) : <div />}
                <button
                  onClick={() => setSelectedStudy(null)}
                  className="px-5 py-2.5 bg-[#0f1d2f] hover:bg-[#1c3859] text-white text-xs font-semibold rounded-lg transition-colors"
                >
                  Return to Registry
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
