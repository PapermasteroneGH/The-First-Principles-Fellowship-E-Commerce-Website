/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ProposalOutline } from '../types.ts';
import { 
  FileText, Sparkles, RefreshCw, Download, 
  Plus, CheckCircle, Info, FileEdit, AlertCircle 
} from 'lucide-react';

interface PresetTemplate {
  name: string;
  category: string;
  outline: Omit<ProposalOutline, 'id'>;
}

const PRESET_TEMPLATES: PresetTemplate[] = [
  {
    name: 'Heavy Metal Bio-filtration',
    category: 'Sustainability & Biochemistry',
    outline: {
      title: 'Xylem-Mimetic Filtration of Lead Ions Using Modified Coconut Husk Husking Coir',
      problem: 'Developing nations face devastating lead contamination in waterways but rely on high-cost polymer membranes or centralized mechanical filtration systems.',
      assumptions: [
        'Filtration requires heavy fossil-fueled water pumps.',
        'Synthetic polymer membranes are the only way to strain heavy metal ions.'
      ],
      firstPrinciplesTruths: [
        'Raw lignocellulose contains negative hydroxyl groups with natural metal affinities.',
        'Passive negative pressure inside plant xylem allows water to travel upwards through nanometer-scale pores without electrical pumps.',
        'Heavy metal ions hold positive charges (e.g., Pb2+) that can bind electrostatically.'
      ],
      solutionReconstructed: 'We will design a multi-layered, passive trickle-down cartridge containing chemically activated (NaOH-soaked) coconut coir fibers, configured into stacked physical channels mirroring xylem bundle groupings. The water is forced purely by head-pressure through the electrostatic capillary matrix.',
      researchQuestion: 'How does different NaOH molarity treatment of coconut husks affect the binding coefficient of Pb2+ ions under gravity-fed passive flow?',
      hypothesis: 'Treating fibers with 0.5M NaOH increases active binding carboxyl sites, resulting in a >95% reduction in Pb2+ concentrations at flow rates exceeding 200mL/min without mechanical backing pressure.',
      experimentalPlan: 'Prepare 5 coir cartridges treated with 0.0M (control), 0.1M, 0.25M, 0.5M, and 1.0M NaOH. Feed standard synthetic wastewater containing 10ppm lead through each cartridge using simple gravity siphoning (3 replicates per concentration). Collect and analyze post-filtrate concentrations via atomic absorption spectroscopy.',
      status: 'Ready'
    }
  },
  {
    name: 'Edge AI Crop Monitoring',
    category: 'Computer Science & Agriculture',
    outline: {
      title: 'Energy-Harvesting Microcontroller Vision for Early Fungal Detection in Rice Crops',
      problem: 'Fungal outbreaks destroy up to 30% of global rice crops, while typical automated detection utilizes cloud-connected multi-watt cameras requiring continuous power.',
      assumptions: [
        'Automated pest detection requires continuous server-side video feeds.',
        'High-resolution multi-megapixel imaging is mandatory to notice leaf rust spots.'
      ],
      firstPrinciplesTruths: [
        'Rust fungus modifies the light reflection parameters specifically in the 650nm (Red) and 780nm (Infrared) spectrums long before it is visible to a human eye.',
        'A single 10-core 1-bit neural network can isolate color gradients using less than 15,000 instructions per image run.',
        'Piezoelectric and kinetic vibration of rice leaves from wind can generate reliable micropower ranges (40-120 microwatts).'
      ],
      solutionReconstructed: 'We will develop a self-powered leaf-clip sensor utilizing a 160x120 ultra-low-power monochromatic camera overlaid with a dual-band spectral filter. The image classification runs on a local micro-watt CPU powered by a kinetic leaf flutter piezoelectric generator, transmitting a low-frequency radio alarm only when fungus is found.',
      researchQuestion: 'Can a highly-quantized 1-bit neural network running on a 100MHz microcontroller achieve >85% classification accuracy for rice rust while operating inside a 60-microwatt energy ceiling?',
      hypothesis: 'A binary weight neural network will reduce runtime computing energy by 92% compared to standard float-16 architectures, allowing continuous monitoring powered solely by kinetic wind flutter (60-microwatt baseline).',
      experimentalPlan: 'Solder 5 test sensor modules with microcontrollers. Measure active micro-amps consumption during classification cycles. Feed a dataset of 1,200 curated spectral leaf photos of healthy/diseased rice blades, logging true positives, false positives, and total battery drain indicators under simulated wind speeds.',
      status: 'Ready'
    }
  },
  {
    name: 'Passive Micro-Humid Dew Harvesting',
    category: 'Engineering & Physics',
    outline: {
      title: 'Asymmetrical Wettability Arrays Engineered for Passive Water Sourcing in Semi-Arid Estuaries',
      problem: 'Coastal regions in arid countries often have extremely high morning humidity but lack fresh underground water resources. Conventional condense generators rely on continuous power refrigerators.',
      assumptions: [
        'Clean water harvesting requires active, electric cooling elements to condense vapor.',
        'Wide fog nets are the only geometry to capture coastal moisture droplets.'
      ],
      firstPrinciplesTruths: [
        'Atmospheric dew naturally condenses when surfaces radiate heat to outer space (radiative cooling) dropping below the wet-bulb temperature.',
        'Droplets move spontaneously towards regions of higher surface energy without chemical pumps (wettability gradient).',
        'Conical shape microstructures maximize dew nucleate growth rates and slip velocities compared to flat planes.'
      ],
      solutionReconstructed: 'We will build non-electric collection panels layered with conical micro-pyramids. One side of the pyramids is chemically coated with hydro-philic silica, and the other with hydrophobic carbon. Radiative cooling plates behind the panels drop surface temperature by 4°C passively, prompting droplets to automatically roll down the channels via gravity.',
      researchQuestion: 'How does the spatial interval ratio between hydrophobic and hydrophilic micro-channels govern passive mist-harvesting yield per square meter?',
      hypothesis: 'An alternating 1:1 hydrophobic-hydrophilic microgap alignment on conical surfaces will yield >3.5 Liters of water per square meter per hour under calm 70% humidity environments because of quickened droplet shedding limits.',
      experimentalPlan: 'Use 3D printing to fabricate three distinct channel spacing paradigms (1:1, 2:1, 1:2 layouts). Place models inside an environmentally regulated chamber. Set humidity to 70% and lower surface temperature by 4 degrees. Measure liquid run-off volumes hourly over 12-hour evaluation windows.',
      status: 'Ready'
    }
  },
  {
    name: 'Jakarta Transit Consolidation',
    category: 'Engineering & Urban Planning',
    outline: {
      title: 'Operational Redundancy and Systemic Disintegration: A Proposal for a Unified Central Station on the Jalan Sudirman Transit Corridor, Jakarta',
      problem: 'Jakarta’s financial spine suffers from operational redundancies of three KRL commuter stations (Karet, BNI City, Sudirman) spaced only 3-5 minutes apart, physical disconnection at the Dukuh Atas interchange, and institutional fare silos. Additionally, the premium Airport Rail Link underperforms by sharing busy tracks with commuter trains.',
      assumptions: [
        'Commuter rail stations must remain historically in place even if their catchments heavily overlap.',
        'Siloed physical transit hubs are best integrated through multi-level pedestrian walkways rather than unified stations.',
        'High-density airports can share high-frequency commuter corridors without dedicated bypass tracks.'
      ],
      firstPrinciplesTruths: [
        'The operational throughput of a linear railway corridor is a direct function of stop frequencies; each added intermediate station geometrically reduces average schedule speed.',
        'Intermodal transfer friction (measured in pedestrian delay) is minimized when terminal pathways are consolidated onto a single shared grade-level concourse, bypassing external ticketing controls.',
        'By treating the physical space between existing hubs as a continuous linear platform rather than separate stops, ingress/egress throughput can be maintained while eliminating local train stop delays.'
      ],
      solutionReconstructed: 'We propose consolidating Karet, BNI City, and Sudirman stations into a single unified terminal positioned between current Sudirman and BNI City, utilizing existing tracks for high-speed pass-through and repurposing Karet/Sudirman as external pedestrian exits. This integrates Jabodebek LRT, Jakarta MRT, and KRL at a single barrier-free interchange, and frees up tracks to upgrade the Airport Rail Link to a secure, premium express service.',
      researchQuestion: 'To what extent does consolidating close-proximity commuter rail stations into a single unified transit node modify corridor throughput and multi-modal pedestrian transfer times?',
      hypothesis: 'Consolidating the three stations will increase train line operational capacity by 35% and reduce average intermodal pedestrian transferring delays at Dukuh Atas by 68% by eliminating the stop-start track bottlenecks.',
      experimentalPlan: 'Construct a micro-simulation scheduling model of the Sudirman transit corridor and a discrete pedestrian flow model of the Dukuh Atas interchange. Compare travel-time metrics and platform congestion under current three-station baseline conditions vs. the proposed unified terminal layout across twelve 60-minute peak-hour trials.',
      status: 'Ready'
    }
  },
  {
    name: 'Open-Source Research OS',
    category: 'Computer Science & Open Science',
    outline: {
      title: 'The Democratization of Discovery: Validated Low-Cost Digital Research Methodologies in STEM',
      problem: 'Academically rigorous STEM research is traditionally bound to expensive, proprietary laboratory software, centralized high-cost licensing infrastructures, and institutional-only computing platforms, locking out independent or low-resource student innovators.',
      assumptions: [
        'A physical wet-lab or proprietary institutional suite is mandatory to execute authentic scientific simulation.',
        'High-grade literature intelligence and data mapping require pricey subscription-based journals and software.',
        'Advanced engineering digital twins can only be programmed inside corporate-sponsored development hubs.'
      ],
      firstPrinciplesTruths: [
        'The validity of computational modeling is determined by base mathematical models (like FEA, CFD equations) and data integrity; compiling these on open-source solvers (CalculiX, OpenFOAM) yields identical physics-accurate results.',
        'Scientific literature connectivity is governed by open citation databases; any citation network can be mapped via public graphs (OpenAlex, Semantic Scholar) and indexed free of charge.',
        'A Research Operating System structured into sequential, interconnected pipeline phases can guide a student project from discovery to publication without a single proprietary gatekeeper.'
      ],
      solutionReconstructed: 'We formulate a unified 10-layer "Research Operating System (Research OS)" mapping out an entirely open-source, zero-cost, and validated STEM research pathway: layering Zotero/Semantic Scholar, Plane/Taiga, JupyterLab/Python, Pandas/Polars, SciPy/SymPy, CalculiX/OpenFOAM, PyTorch/TensorFlow, ROS2/Gazebo, QGIS/SNAP, and Github/Git. Utilizing these layers sequentially integrates the entire lifecycle of high-fidelity literature review, digital twin validation, and open-science publication.',
      researchQuestion: 'To what extent does a fully open-source scientific toolchain (calculating structural, CFD, and AI loads) match the model convergence limits and numerical outputs of proprietary software packages?',
      hypothesis: 'A completely open-source Research OS pipeline will deliver identical physical output values (<2% deviation) at a fraction ($0 compared to thousands of dollars in license overheads), proving that high-fidelity innovation is democratized.',
      experimentalPlan: 'Simulate structural strain/fluid flow for a mechanical disaster robot in CalculiX/OpenFOAM, and mirror it exactly inside ANSYS/Fluent. Compare the grid convergence index, peak stress values, vector velocity distributions, and compute timings across five structural loading setups.',
      status: 'Ready'
    }
  }
];

export default function WorkspaceTools() {
  const [outline, setOutline] = useState<Omit<ProposalOutline, 'id'>>({
    title: '',
    problem: '',
    assumptions: [''],
    firstPrinciplesTruths: [''],
    solutionReconstructed: '',
    researchQuestion: '',
    hypothesis: '',
    experimentalPlan: '',
  });

  const [synthesizedText, setSynthesizedText] = useState<string>('');
  const [activePreset, setActivePreset] = useState<number | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  // Helper handling array field changes
  const handleArrayChange = (index: number, value: string, field: 'assumptions' | 'firstPrinciplesTruths') => {
    const updated = [...outline[field]];
    updated[index] = value;
    setOutline({ ...outline, [field]: updated });
  };

  const addArrayField = (field: 'assumptions' | 'firstPrinciplesTruths') => {
    setOutline({ ...outline, [field]: [...outline[field], ''] });
  };

  const removeArrayField = (index: number, field: 'assumptions' | 'firstPrinciplesTruths') => {
    if (outline[field].length <= 1) return;
    const updated = outline[field].filter((_, i) => i !== index);
    setOutline({ ...outline, [field]: updated });
  };

  const loadPreset = (index: number) => {
    const preset = PRESET_TEMPLATES[index];
    setOutline({ ...preset.outline });
    setActivePreset(index);
    setSynthesizedText('');
  };

  const handleSynthesize = () => {
    if (!outline.title || !outline.problem || !outline.solutionReconstructed) {
      alert("Please fill in the Title, Problem Statement, and Reconstructed Solution fields to synthesize your proposal.");
      return;
    }

    const templateText = `========================================================================
RESEARCH METHODOLOGY PROPOSAL OUTLINE (FIRST PRINCIPLES COHORT)
========================================================================

PROJECT TITLE:
${outline.title.trim().toUpperCase()}

PROBLEM STATEMENT & DESIGN CONSTRAINT:
${outline.problem.trim()}

------------------------------------------------------------------------
PART I: DECONSTRUCTION OF GENERAL HEURISTICS (STATUS QUO)
------------------------------------------------------------------------
We deconstructed the standard, non-optimized assumptions:
${outline.assumptions.filter(a => a.trim() !== '').map((a, i) => `  [#${i + 1}] "${a.trim()}"`).join('\n')}

------------------------------------------------------------------------
PART II: THE FIRST PRINCIPLES TRUTHS (AXIOMATIC LAYER)
------------------------------------------------------------------------
By breaking down the system strictly to physical and chemical laws:
${outline.firstPrinciplesTruths.filter(t => t.trim() !== '').map((t, i) => `  [\u2234 Axiom ${i + 1}] ${t.trim()}`).join('\n')}

------------------------------------------------------------------------
PART III: NOVEL RECONSTRUCTED SOLUTION SPECIFICATION
------------------------------------------------------------------------
Utilizing exclusively the foundational principles defined in Part II:
${outline.solutionReconstructed.trim()}

------------------------------------------------------------------------
PART IV: EMPIRICAL VALIDATION MATRIX
------------------------------------------------------------------------
RESEARCH QUESTION:
${outline.researchQuestion.trim() || 'Not specified.'}

HYPOTHESIS STATEMENT:
${outline.hypothesis.trim() || 'Not specified.'}

EXPERIMENTAL PROCEDURES & CONTROL SYSTEM:
${outline.experimentalPlan.trim() || 'Not specified.'}

========================================================================
Generated by First Principles Fellowship Proposal Engine \u00a9 2026
========================================================================`;

    setSynthesizedText(templateText);
  };

  const handleDownload = () => {
    if (!synthesizedText) return;
    const element = document.createElement("a");
    const file = new Blob([synthesizedText], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `${outline.title.toLowerCase().replace(/[^a-z0-9]+/g, '_')}_proposal.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleCopy = () => {
    if (!synthesizedText) return;
    navigator.clipboard.writeText(synthesizedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Word count check for Abstract Simulator (Hypothesis + Solution sections combined)
  const syntheticAbstract = `${outline.problem} ${outline.solutionReconstructed} ${outline.hypothesis}`.trim();
  const wordCount = syntheticAbstract === "" ? 0 : syntheticAbstract.split(/\s+/).length;

  return (
    <div className="bg-[#fcfbf9] py-12">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Head Block */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 text-[#315341] font-mono text-sm font-semibold mb-2">
            <Sparkles size={16} />
            <span>Interactive Framework</span>
          </div>
          <h2 className="text-3xl font-sans font-bold text-[#0f1d2f] tracking-tight">
            First Principles Research Proposal Draft Coach
          </h2>
          <p className="text-slate-600 mt-2">
            A step-by-step writing laboratory. Deconstruct a critical problem to its fundamental, undeniable parameters, and reconstruct a novel, scientifically testable solution for international competitions. Select a template below to observe the deconstruction flow immediately.
          </p>
        </div>

        {/* Template Quick Selectors */}
        <div className="mb-8">
          <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider block mb-3">
            Available Learning Presets:
          </span>
          <div className="flex flex-wrap gap-3">
            {PRESET_TEMPLATES.map((preset, idx) => (
              <button
                key={idx}
                id={`preset-${idx}`}
                onClick={() => loadPreset(idx)}
                className={`px-4 py-2.5 rounded-lg border text-sm text-left transition-all duration-150 ${
                  activePreset === idx
                    ? 'bg-[#315341] border-[#315341] text-[#fcfbf9] shadow-sm font-medium'
                    : 'bg-white border-[#e2dacb] text-slate-800 hover:border-slate-400'
                }`}
              >
                <div className="text-xs uppercase opacity-85 tracking-wider font-mono">
                  {preset.category}
                </div>
                <div className="font-semibold text-sm mt-0.5">{preset.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Form + Output Splits */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Section 1: The Input Workspace */}
          <div className="lg:col-span-7 bg-white border border-[#e2dacb] rounded-xl p-6 md:p-8 space-y-6 shadow-sm">
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2.5">
                <FileEdit className="text-[#315341]" size={20} />
                <span className="font-sans font-bold text-lg text-[#0f1d2f]">Interactive Workspace</span>
              </div>
              <button 
                id="btn-reset-proposal"
                onClick={() => {
                  setOutline({
                    title: '',
                    problem: '',
                    assumptions: [''],
                    firstPrinciplesTruths: [''],
                    solutionReconstructed: '',
                    researchQuestion: '',
                    hypothesis: '',
                    experimentalPlan: '',
                  });
                  setSynthesizedText('');
                  setActivePreset(null);
                }}
                className="text-xs flex items-center gap-1.5 text-slate-500 hover:text-red-600 transition-colors"
                title="Reset to empty layout"
              >
                <RefreshCw size={12} />
                <span>Clear All Fields</span>
              </button>
            </div>

            {/* Title */}
            <div>
              <label htmlFor="proposal-title" className="block text-sm font-semibold text-slate-800 mb-1.5">
                1. Tentative Project Title <span className="text-red-500">*</span>
              </label>
              <input
                id="proposal-title"
                type="text"
                value={outline.title}
                onChange={(e) => setOutline({ ...outline, title: e.target.value })}
                placeholder="e.g., A Biomimetic Nitrogen Scavenger Utilizing Chlorella Cores"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#e2dacb] text-sm text-[#0f1d2f] focus:outline-none focus:ring-1 focus:ring-[#315341] focus:border-[#315341] bg-neutral-50/50"
              />
            </div>

            {/* Problem Statement */}
            <div>
              <label htmlFor="proposal-problem" className="block text-sm font-semibold text-slate-800 mb-1.5">
                2. Problem Statement & Global Design Constraints <span className="text-red-500">*</span>
              </label>
              <textarea
                id="proposal-problem"
                rows={3}
                value={outline.problem}
                onChange={(e) => setOutline({ ...outline, problem: e.target.value })}
                placeholder="State the underlying bottleneck or problem simply. Why does the current solution fail?"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#e2dacb] text-sm text-[#0f1d2f] focus:outline-none focus:ring-1 focus:ring-[#315341] focus:border-[#315341] bg-neutral-50/50"
              />
              <span className="text-xs text-slate-400 block mt-1">
                Tip: Limit your problem to natural physics constraints rather than corporate/marketing desires.
              </span>
            </div>

            {/* Assumptions List */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-sm font-semibold text-slate-800">
                  3. Deconstruct Common Heuristics (Unvetted / Status-Quo Assumptions)
                </label>
                <button
                  id="add-assumption"
                  onClick={() => addArrayField('assumptions')}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#315341] hover:underline"
                >
                  <Plus size={12} />
                  <span>Add Assumption</span>
                </button>
              </div>
              <p className="text-xs text-slate-500 mb-2">
                What do people take for granted as "necessary parts" of the solution but are actually variable? (e.g. "Filters must contain plastic cores")
              </p>
              <div className="space-y-2">
                {outline.assumptions.map((item, index) => (
                  <div key={index} className="flex gap-2">
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => handleArrayChange(index, e.target.value, 'assumptions')}
                      placeholder={`Assumption #${index + 1}`}
                      className="flex-1 px-3.5 py-2 rounded-lg border border-[#e2dacb] text-xs text-[#0f1d2f] focus:outline-none focus:ring-1 focus:ring-[#315341] bg-neutral-50/50"
                    />
                    {outline.assumptions.length > 1 && (
                      <button
                        onClick={() => removeArrayField(index, 'assumptions')}
                        className="p-2 border border-rose-200 text-rose-500 rounded-lg hover:bg-rose-50 font-semibold text-xs"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Axiomatic Truths (Physics, Chemistry, Nature) */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-sm font-semibold text-slate-800">
                  4. Foundational Axioms / Nature's Undeniable Truths
                </label>
                <button
                  id="add-axiom"
                  onClick={() => addArrayField('firstPrinciplesTruths')}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#315341] hover:underline"
                >
                  <Plus size={12} />
                  <span>Add Axiom</span>
                </button>
              </div>
              <p className="text-xs text-slate-500 mb-2">
                List the core physics, thermodynamic, chemical, or algorithmic laws that govern this problem. These are completely non-negotiable foundations.
              </p>
              <div className="space-y-2">
                {outline.firstPrinciplesTruths.map((item, index) => (
                  <div key={index} className="flex gap-2">
                    <span className="text-[#315341] font-mono font-bold text-xs self-center">
                      &there4; Axiom {index + 1}:
                    </span>
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => handleArrayChange(index, e.target.value, 'firstPrinciplesTruths')}
                      placeholder="e.g., Photosynthesis requires photons specifically between 400nm and 700nm to activate photosystem II."
                      className="flex-1 px-3.5 py-2 rounded-lg border border-[#e2dacb] text-xs text-[#0f1d2f] focus:outline-none focus:ring-1 focus:ring-[#315341] bg-neutral-50/50"
                    />
                    {outline.firstPrinciplesTruths.length > 1 && (
                      <button
                        onClick={() => removeArrayField(index, 'firstPrinciplesTruths')}
                        className="p-2 border border-rose-200 text-rose-500 rounded-lg hover:bg-rose-50 font-semibold text-xs"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Reconstructed Novel Solution */}
            <div>
              <label htmlFor="proposal-solution" className="block text-sm font-semibold text-slate-800 mb-1.5">
                5. The Reconstructed Novel Solution <span className="text-red-500">*</span>
              </label>
              <textarea
                id="proposal-solution"
                rows={3}
                value={outline.solutionReconstructed}
                onChange={(e) => setOutline({ ...outline, solutionReconstructed: e.target.value })}
                placeholder="Combining ONLY your axioms above, map out how your novel physical structure or design operates."
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#e2dacb] text-sm text-[#0f1d2f] focus:outline-none focus:ring-1 focus:ring-[#315341] focus:border-[#315341] bg-neutral-50/50"
              />
            </div>

            <div className="border-t border-slate-100 pt-5 space-y-4">
              <h4 className="text-sm font-bold text-[#0f1d2f] uppercase tracking-wide">
                Part II: Academic Validation Specifications
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Research Question */}
                <div>
                  <label htmlFor="proposal-rq" className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                    Research Question
                  </label>
                  <input
                    id="proposal-rq"
                    type="text"
                    value={outline.researchQuestion}
                    onChange={(e) => setOutline({ ...outline, researchQuestion: e.target.value })}
                    placeholder="e.g., To what extent does..."
                    className="w-full px-3 py-2 rounded-lg border border-[#e2dacb] text-xs text-[#0f1d2f] focus:outline-none focus:ring-1 focus:ring-[#315341] bg-neutral-50/50"
                  />
                </div>

                {/* Hypothesis */}
                <div>
                  <label htmlFor="proposal-hypothesis" className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                    Formal Hypothesis
                  </label>
                  <input
                    id="proposal-hypothesis"
                    type="text"
                    value={outline.hypothesis}
                    onChange={(e) => setOutline({ ...outline, hypothesis: e.target.value })}
                    placeholder="If [independent variable] changes, then..."
                    className="w-full px-3 py-2 rounded-lg border border-[#e2dacb] text-xs text-[#0f1d2f] focus:outline-none focus:ring-1 focus:ring-[#315341] bg-neutral-50/50"
                  />
                </div>
              </div>

              {/* Experimental Plan */}
              <div>
                <label htmlFor="proposal-plan" className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                  Experimental Plan & Control Group Paradigms
                </label>
                <textarea
                  id="proposal-plan"
                  rows={3}
                  value={outline.experimentalPlan}
                  onChange={(e) => setOutline({ ...outline, experimentalPlan: e.target.value })}
                  placeholder="Detail the experimental treatments, the negative control setup, numbers of duplicates/triplicates, and data capture techniques."
                  className="w-full px-3 py-2 rounded-lg border border-[#e2dacb] text-xs text-[#0f1d2f] focus:outline-none focus:ring-1 focus:ring-[#315341] bg-neutral-50/50"
                />
              </div>
            </div>

            {/* Synthesize CTA Trigger */}
            <div className="pt-2">
              <button
                id="btn-generate-draft"
                onClick={handleSynthesize}
                className="w-full py-3.5 bg-[#315341] hover:bg-[#254032] text-white rounded-lg font-semibold flex items-center justify-center gap-2 transition-all duration-200 shadow-sm"
              >
                <Sparkles size={16} />
                <span>Compile Academic Proposal Blueprint</span>
              </button>
            </div>
          </div>

          {/* Section 2: Real-time Review and Outputs */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Real-time Abstract Word Analyzer */}
            <div className="bg-[#f5f2eb] border border-[#e2dacb] rounded-xl p-5 md:p-6 shadow-sm">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-white rounded-lg border border-[#e2dacb] text-[#315341]">
                  <Info size={18} />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-[#0f1d2f] text-sm">
                    Abstract Word Length Analyzer
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    Most IYSA affiliated science boards (ISIF, GYIIF, AISEEF) enforce a strict <strong>250-word limit</strong> for abstracts.
                  </p>
                </div>
              </div>

              {/* Counter Display widget */}
              <div className="mt-4 pt-4 border-t border-[#e2dacb]/60 flex items-center justify-between">
                <div>
                  <span className="text-2xl font-bold font-mono text-[#0f1d2f]">{wordCount}</span>
                  <span className="text-slate-400 text-xs"> / 250 words</span>
                </div>
                <div>
                  {wordCount === 0 ? (
                     <span className="text-xs text-slate-500 font-medium">Empty Draft</span>
                  ) : wordCount <= 220 ? (
                    <span className="text-xs px-2.5 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded-full font-medium flex items-center gap-1">
                      <AlertCircle size={12} /> Fully compliant (add context)
                    </span>
                  ) : wordCount <= 250 ? (
                    <span className="text-xs px-2.5 py-1 bg-green-50 text-emerald-800 border border-emerald-200 rounded-full font-medium flex items-center gap-1">
                      <CheckCircle size={12} /> Perfect Length Standard!
                    </span>
                  ) : (
                    <span className="text-xs px-2.5 py-1 bg-rose-50 text-rose-700 border border-rose-200 rounded-full font-medium flex items-center gap-1">
                      <AlertCircle size={12} /> Exceeds Board Limits (+{wordCount - 250} words)
                    </span>
                  )}
                </div>
              </div>

              {/* Dynamic Suggestions for Scientific Improvement */}
              {wordCount > 0 && (
                <div className="mt-4 bg-white/70 rounded-lg p-3 text-[11px] text-slate-700 space-y-1.5 border border-[#e2dacb]/50">
                  <span className="font-bold uppercase tracking-wider text-slate-500 font-mono block">Methodology Coaching:</span>
                  {outline.assumptions.some(a => a === '') && (
                    <p className="flex items-center gap-1 text-amber-800">• Empty assumptions found. Remove or draft them before export.</p>
                  )}
                  {!outline.experimentalPlan && (
                    <p className="text-rose-700">• Missing experimental plan controls. Every IYSA scientific report needs a sound control cohort.</p>
                  )}
                  {wordCount > 250 && (
                    <p className="text-rose-700">• Truncate your problem statement; keep background facts beneath 1-2 key lines.</p>
                  )}
                  {outline.firstPrinciplesTruths.length < 2 && (
                    <p className="text-amber-800">• Incorporate at least two laws of physics/chemistry as axioms to prove true First-Principles thinking.</p>
                  )}
                  {outline.hypothesis && !outline.hypothesis.includes('then') && (
                    <p className="text-amber-800">• Re-phrase your hypothesis into standard "If [variable] then [result] because [cause]" format.</p>
                  )}
                  <p className="text-[#315341] font-medium">• Recommendation: Ready to download or copy underneath!</p>
                </div>
              )}
            </div>

            {/* Synthesized Output Screen */}
            <div className="bg-[#0f1d2f] text-slate-100 rounded-xl p-5 md:p-6 shadow-md flex flex-col h-[400px] lg:h-[480px]">
              <div className="flex items-center justify-between border-b border-slate-700/60 pb-3">
                <div className="flex items-center gap-2">
                  <FileText className="text-[#315341]" size={16} />
                  <span className="font-mono text-xs font-bold uppercase tracking-widest">Compiler Terminal</span>
                </div>
                {synthesizedText && (
                  <div className="flex items-center gap-1.5">
                    <button
                      id="btn-copy-proposal"
                      onClick={handleCopy}
                      className="px-2.5 py-1 text-[11px] font-mono hover:bg-slate-800 rounded border border-slate-700 bg-slate-900 flex items-center gap-1 transition-colors"
                    >
                      <span>{copied ? 'Copied!' : 'Copy'}</span>
                    </button>
                    <button
                      id="btn-download-proposal"
                      onClick={handleDownload}
                      className="px-2.5 py-1 text-[11px] font-mono hover:bg-slate-800 rounded border border-slate-700 bg-slate-900 flex items-center gap-1 text-emerald-400 transition-colors"
                    >
                      <Download size={11} />
                      <span>Download</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Simulated Terminal Screen */}
              <div className="flex-1 mt-4 overflow-y-auto font-mono text-[11px] leading-relaxed select-text pr-2 scrollbar-thin scrollbar-thumb-slate-700">
                {synthesizedText ? (
                  <pre id="synthesized-proposal-preview" className="whitespace-pre-wrap font-mono text-[#e2e8f0]">
                    {synthesizedText}
                  </pre>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-center text-slate-500 space-y-3">
                    <RefreshCw size={24} className="animate-spin text-slate-600 opacity-60" />
                    <p className="max-w-xs text-xs">
                      Awaiting compiler activation. Fill in the deconstruction outline fields on the left and click "Compile" to generate your structured scientific draft.
                    </p>
                  </div>
                )}
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
