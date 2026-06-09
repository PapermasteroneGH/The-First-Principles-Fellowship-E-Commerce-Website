/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { COMPETITIONS } from '../data.ts';
import { Award, CheckSquare, Square, ThumbsUp, ArrowRight, Layout, Sliders, PlayCircle } from 'lucide-react';

interface Task {
  id: string;
  label: string;
  desc: string;
  completed: boolean;
}

const MILESTONES_BY_STAGE: Record<string, Task[]> = {
  ideation: [
    { id: 't1', label: 'Formulate a Research Question', desc: 'Ensure your question isolates a clear independent and dependent variable.', completed: true },
    { id: 't2', label: 'Conduct a thorough Literature Review', desc: 'Search Google Scholar/IEEE to find 10+ peer-reviewed papers in your domain to ensure your idea is genuinely novel.', completed: false },
    { id: 't3', label: 'Check Safety & Board Regulations', desc: 'Does your project require SCR / IRB pre-approvals for chemicals or human participants? Submit these first.', completed: false },
    { id: 't4', label: 'Construct a First-Principles Breakdown', desc: 'Identify core physics/chemistry axioms to anchor your concept.', completed: false }
  ],
  testing: [
    { id: 't5', label: 'Define Negative & Positive Controls', desc: 'Isolate a baseline environment to confirm your chemical/organic variations are genuine cause-effect outcomes.', completed: false },
    { id: 't6', label: 'Execute Replicates & Triple Testing', desc: 'Do not rely on single outcomes. Test in triplicate to calculate statistical standard error benchmarks.', completed: false },
    { id: 't7', label: 'Maintain a Rigorous Digital Lab Notebook', desc: 'Log exact timestamps, weights, configurations, and failures daily. This is key proof for IYSA affiliated scientific committee auditors.', completed: false },
    { id: 't8', label: 'Photograph your laboratory setups', desc: 'Capture clear high-contrast visual records of your equipment, keeping faces out if privacy is required.', completed: false }
  ],
  writing: [
    { id: 't9', label: 'Draft a standard 250-word Abstract', desc: 'Summarize Background, Method, Results, and Core Implication simply.', completed: false },
    { id: 't10', label: 'Write the comprehensive Research Report', desc: 'Break down into standard journals blocks: Abstract, Introduction, Methodology, Results, Discussion, and Works Cited.', completed: false },
    { id: 't11', label: 'Perform Statistical Analysis', desc: 'Use R, Prism, or Python to compute ANOVA/t-test. Confirm p-values are < 0.05 for scientific reliability.', completed: false },
    { id: 't12', label: 'Solicit Peer/Mentor reviews', desc: 'Send your draft report to Fellowship mentors or educators for formatting feedback.', completed: false }
  ],
  fair: [
    { id: 't13', label: 'Design standard Scientific Exhibition Poster Layout', desc: 'Adopt a professional bento-grid. Put title at center-top; methodology on left center; results in large graphics.', completed: false },
    { id: 't14', label: 'Rehearse your Board pitches', desc: 'Draft 30-sec, 3-min, and 10-min walk-throughs targeting different judge professional backgrounds.', completed: false },
    { id: 't15', label: 'Assemble physical prototype/logs', desc: 'Organize your physical laboratory notebook, chemical lists, and safely deactivated prototypes to show.', completed: false },
    { id: 't16', label: 'Manage Stress & Dress professionally', desc: 'Be humble, and welcome questions highlighting the limitations of your scope.', completed: false }
  ]
};

export default function CompetitionRoadmap() {
  const [activeComp, setActiveComp] = useState<string>('comp-1');
  const [activeStage, setActiveStage] = useState<string>('ideation');
  const [stageTasks, setStageTasks] = useState<Record<string, Task[]>>(MILESTONES_BY_STAGE);

  const selectedComp = COMPETITIONS.find(c => c.id === activeComp) || COMPETITIONS[0];

  const handleToggleTask = (stage: string, taskId: string) => {
    const list = [...stageTasks[stage]];
    const updated = list.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t);
    setStageTasks({
      ...stageTasks,
      [stage]: updated
    });
  };

  // Progress calculations
  const computeProgress = (stage: string) => {
    const list = stageTasks[stage];
    const completed = list.filter(t => t.completed).length;
    return Math.round((completed / list.length) * 100);
  };

  return (
    <div className="bg-[#fcfbf9] py-12 border-b border-[#e6dfd3]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title block */}
        <div className="max-w-3xl mb-10">
          <div className="flex items-center gap-2 text-[#315341] font-mono text-sm font-semibold mb-2">
            <Award size={16} />
            <span>National / Global Trackers</span>
          </div>
          <h2 className="text-3xl font-sans font-bold text-[#0f1d2f] tracking-tight">
            Scientific Competition Blueprints & Milestones
          </h2>
          <p className="text-slate-600 mt-2">
            Leverage detailed strategic insights and interactive planning blueprints specifically designed for IYSA affiliated international competitions like ISIF, GYIIF, AISEEF, and I2ASPO.
          </p>
        </div>

        {/* Layout: Info Side & Milestone Tracker Side */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Block: Select Competition & Key Facts */}
          <div className="lg:col-span- così lg:col-span-5 space-y-6">
            
            {/* Competition Selector Buttons */}
            <div className="bg-white border border-[#e2dacb] rounded-xl p-4 shadow-sm space-y-2">
              <span className="text-[10px] uppercase font-mono font-bold text-slate-400 block mb-2 px-2">
                Select A Target Competition:
              </span>
              {COMPETITIONS.map((comp) => (
                <button
                  key={comp.id}
                  id={`btn-select-comp-${comp.id}`}
                  onClick={() => setActiveComp(comp.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg text-sm transition-all duration-150 border flex items-center justify-between ${
                    activeComp === comp.id
                      ? 'bg-[#0f1d2f] border-[#0f1d2f] text-white font-medium'
                      : 'bg-[#fcfbf9] border-[#e2dacb]/60 text-slate-800 hover:border-slate-400'
                  }`}
                >
                  <span className="truncate pr-2">{comp.name}</span>
                  <ArrowRight size={14} className={activeComp === comp.id ? 'opacity-100' : 'opacity-40'} />
                </button>
              ))}
            </div>

            {/* Selected Competition Guide Card */}
            <div className="bg-[#f5f2eb] border border-[#e2dacb] rounded-xl p-6 shadow-sm space-y-4">
              <div>
                <h3 className="font-sans font-extrabold text-[#0f1d2f] text-lg">
                  {selectedComp.name}
                </h3>
                <span className="text-xs uppercase font-mono tracking-wider font-semibold text-[#315341] bg-[#315341]/10 px-2.5 py-0.5 rounded-full inline-block mt-1">
                  {selectedComp.scope}
                </span>
              </div>

              <p className="text-xs text-slate-700 leading-relaxed">
                {selectedComp.description}
              </p>

              {/* Priority focus areas */}
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-mono font-bold text-slate-500">Core Auditing Focus:</span>
                <div className="flex flex-wrap gap-1">
                  {selectedComp.focus.map((f, i) => (
                    <span key={i} className="text-[10px] bg-white text-[#0f1d2f] px-2 py-0.5 rounded border border-[#e2dacb] font-medium">
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tips list */}
              <div className="space-y-2 pt-2 border-t border-[#e2dacb]/60">
                <span className="text-[10px] uppercase font-mono font-bold text-slate-500 block">Judges Panel Secrets & Writing Tips:</span>
                <ul className="space-y-2 text-xs text-slate-700">
                  {selectedComp.tips.map((tip, i) => (
                    <li key={i} className="flex gap-2">
                      <ThumbsUp size={14} className="text-[#315341] shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Prize */}
              <div className="bg-white/80 rounded-lg p-3 border border-[#e2dacb] text-xs">
                <strong className="text-[#0f1d2f] font-mono uppercase tracking-wider block text-[10px] mb-0.5">Recognition & Prizes:</strong>
                <span className="text-slate-800 italic font-semibold">{selectedComp.prize}</span>
              </div>
            </div>
          </div>

          {/* Right Block: Dynamic Project Development Checklist */}
          <div className="lg:col-span-7 bg-white border border-[#e2dacb] rounded-xl p-6 md:p-8 shadow-sm space-y-6">
            
            <div className="border-b border-[#e2dacb]/40 pb-4">
              <h3 className="font-sans font-bold text-lg text-[#0f1d2f]">
                Interactive Milestone Roadmap Generator
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Identify your investigation stage and check off key actions in real-time. We configure your research checkpoints automatically.
              </p>
            </div>

            {/* Stage Selector Buttons */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {[
                { key: 'ideation', name: '1. Ideation & Gap' },
                { key: 'testing', name: '2. Prototyping & Test' },
                { key: 'writing', name: '3. Data & Writing' },
                { key: 'fair', name: '4. Fairs & Pitching' }
              ].map((stage) => (
                <button
                  key={stage.key}
                  id={`btn-stage-${stage.key}`}
                  onClick={() => setActiveStage(stage.key)}
                  className={`py-2 rounded-lg text-xs font-semibold border transition-colors ${
                    activeStage === stage.key
                      ? 'bg-[#315341] border-[#315341] text-white shadow-xs'
                      : 'bg-neutral-50/50 border-[#e2dacb] text-slate-700 hover:bg-neutral-100'
                  }`}
                >
                  {stage.name}
                </button>
              ))}
            </div>

            {/* Progress metric bar */}
            <div className="bg-slate-50 rounded-lg p-4 border border-[#e2dacb]/40">
              <div className="flex items-center justify-between mb-1.5 text-xs text-[#0f1d2f] font-semibold">
                <span>Stage Completion Rate</span>
                <span>{computeProgress(activeStage)}%</span>
              </div>
              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-[#315341] h-2 rounded-full transition-all duration-300"
                  style={{ width: `${computeProgress(activeStage)}%` }}
                />
              </div>
            </div>

            {/* Milestones list for active stage */}
            <div className="space-y-3">
              {stageTasks[activeStage].map((task) => (
                <div
                  key={task.id}
                  id={`task-row-${task.id}`}
                  onClick={() => handleToggleTask(activeStage, task.id)}
                  className={`flex items-start gap-3 p-3.5 rounded-lg border cursor-pointer hover:bg-slate-50 transition-colors ${
                    task.completed 
                      ? 'bg-emerald-50/20 border-emerald-200/60' 
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <button 
                    className="shrink-0 text-[#315341] mt-0.5 bg-transparent"
                    title={task.completed ? "Mark as Incomplete" : "Mark as Active"}
                  >
                    {task.completed ? (
                      <CheckSquare size={18} className="fill-[#315341] text-white" />
                    ) : (
                      <Square size={18} className="text-slate-400" />
                    )}
                  </button>

                  <div>
                    <span className={`text-xs font-bold font-sans block ${
                      task.completed ? 'line-through text-slate-400 font-medium' : 'text-[#0f1d2f]'
                    }`}>
                      {task.label}
                    </span>
                    <p className={`text-[11px] mt-0.5 leading-relaxed ${
                      task.completed ? 'text-slate-400 line-through' : 'text-slate-600'
                    }`}>
                      {task.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Dynamic Motivation Banner */}
            <div className="bg-amber-50/40 p-4 border border-amber-200/50 rounded-lg text-xs text-[#0f1d2f] flex gap-3 items-center">
              <span className="text-lg">💡</span>
              <p>
                <strong>Fellow Tip:</strong> Complete this stage checklist entirely to qualify for one-on-one literature audit reviews with our academic mentorship team in the **Mentorship Circle**!
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
