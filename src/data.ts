/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CaseStudy, Competition, Mentor, Workshop } from './types.ts';
// @ts-ignore
import hafidzProfileImg from './assets/images/hafidz_profile_1781009353374.jpeg';
// @ts-ignore
import kimiProfileImg from './assets/images/kimi_profile_1781009764712.jpeg';
// @ts-ignore
import iftitahProfileImg from './assets/images/iftitah_profile_1781010100303.jpeg';
// @ts-ignore
import kenzieProfileImg from './assets/images/kenzie_nayzuko_profile_1781010328825.png';
// @ts-ignore
import mikailProfileImg from './assets/images/mikail_profile_1781011385102_1781011377969.jpeg';

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs-guntank-mechatronics',
    title: 'Mobile Suit Gundam RX-75 GunTank Mass Production Type-Inspired Autonomous/Remote Swarm Mechatronic System For Economically Feasible High-Performance Military Defense Vehicle',
    authors: [
      'Iftitah Ranjana Ahtikiszi',
      'Alif Kenzie Wibiyoso',
      'Mikail Khalif Hajrin',
      'Muhammad Dio Adila',
      'Rakib Maliki Hajrin'
    ],
    field: 'Engineering',
    abstract: 'The rapid evolution of autonomous warfare has accelerated demand for low-cost attritable autonomous systems. Recent initiatives (NATO LEAP, US JADC2) emphasize scalable autonomous platforms that prioritize operational redundancy over individual survivability. This paper presents a systems-level evaluation of a low-cost attritable autonomous swarm ground vehicle architecture inspired by the RX-75 mass-production concept. The platform uses a modular tracked configuration, COTS components, and open-source frameworks. A hierarchical simulation-based validation framework incorporates finite element analysis (FreeCAD FEM/CalculiX), longitudinal mobility modeling (Python/Pymunk), swarm coordination (potential fields, leader-follower), communication reliability (SimPy discrete-event), and Monte Carlo mission-resilience modeling (10,000 runs). Results demonstrate that while individual low-cost units have lower survivability profiles, distributed swarm redundancy maintains a significantly higher mission success probability under sustained attack. A novel Cost-Per-Successful-Mission (CPSM) metric establishes a 1.47 times operational-economic efficiency improvement over high-end monolithic autonomous systems. Findings quantitatively support defense doctrines prioritizing scalable autonomous mass and distributed resilience.',
    methodology: 'Static linear finite element analysis (FreeCAD FEM/CalculiX) for structural joints, longitudinal track traction kinetics, Potential Fields and Leader-Follower swarm coordination algorithms in Pymunk physics, packet latency evaluation in SimPy, and 10,000-run Monte Carlo mission success simulations.',
    results: 'Verified that distributed swarm redundancy maintains high mission success probability under sustained attack, establishing a 1.47 times operational-economic efficiency (CPSM) improvement over high-end monolithic autonomous systems under severe threats.',
    publishedDate: '2025/2026',
    status: 'Published',
    tags: ['Autonomous Ground Vehicles', 'Swarm Robotics', 'Defense Mechatronics', 'Distributed Autonomous Systems', 'Mission Resilience'],
    awards: 'First Principles Fellowship 2025/2026 Publication',
    url: 'https://docs.google.com/document/d/1BIIniB_xnEZCnuJw9D1OXc518C1fJdpSJbxdcKpoGPM/edit?usp=sharing'
  },
  {
    id: 'cs-side-habitat',
    title: 'S.I.D.E. (Self-Integrated Distributed Ecosystem): A Feasible Autonomous Cylindrical Space Habitat Architecture for Commercial Human Settlement and Industrial Expansion in Cislunar Space',
    authors: ['Iftitah Ranjana Ahtikiszi'],
    field: 'Engineering',
    abstract: 'Existing orbital infrastructure such as the International Space Station demonstrates the technical feasibility of long-duration human presence in space but remains economically unsustainable and highly dependent on terrestrial resupply. This paper proposes S.I.D.E. (Self-Integrated Distributed Ecosystem), an autonomous cylindrical space habitat designed around artificial gravity generation, closed-loop life support, autonomous maintenance robotics, in-situ resource utilization, and commercial industrial production. The proposed architecture integrates rotating habitation rings, AI-driven environmental control systems, modular agricultural sectors, and orbital manufacturing facilities into a unified ecosystem capable of supporting long-term human settlement while reducing operational dependence on Earth. Through systems engineering analysis, this study evaluates habitat geometry, power requirements, resource recycling efficiency, economic sustainability, and deployment feasibility using existing and near-future aerospace technologies. Results indicate that a phased construction approach utilizing reusable launch systems and autonomous assembly robots can significantly reduce deployment costs while establishing a commercially productive orbital settlement. The proposed framework demonstrates a pathway toward scalable human expansion beyond Earth orbit.',
    methodology: 'Systems engineering analysis evaluating cylindrical habitat geometry (rotating structures for artificial gravity), structural load constraints, solar-harvesting power requirements, closed-loop environmental control life support systems (ECLSS) recycling algorithms, and phased spatial deployment economics utilizing heavy reusable launch systems.',
    results: 'Demonstrated a robust, scalable cislunar habitat blueprint capable of supporting commercial human settlement and orbital assembly. Proved that phased automatic deployment using autonomous robotics can cut orbital overheads while establishing sustainable closed-loop life cycles.',
    publishedDate: '2026-06-09',
    status: 'Published',
    tags: ['Space Habitat', "O'Neill Cylinder", 'Artificial Gravity', 'Autonomous Systems', 'Orbital Manufacturing', 'Cislunar Economy'],
    awards: 'Scientific Preprint Series',
    url: 'https://docs.google.com/document/d/1yYILa_tpSgCm9GNhVWtlIjZcT5lu5_ghdvSbTcbS2QA/edit?usp=sharing'
  },
  {
    id: 'cs-marketicians',
    title: 'Marketicians: AI-Powered Short-Form Marketing Video Direction Workspace (HackOnVibe 2026)',
    authors: ['Muhammad Hafidz Akemi Pasha', 'Iftitah Ranjana Ahtikiszi', 'Ghifari Aufa'],
    field: 'Artificial Intelligence',
    abstract: 'Developed during HackOnVibe 2026, Marketicians is an AI-powered video direction workspace that converts raw product ideas into production-ready short-form marketing content. The system leverages Gemini 1.5 Flash to generate structured JSON outputs that drive an interactive dashboard containing scene breakdowns, camera directions, voiceover scripts, subtitles, and marketing assets. By focusing on production planning rather than platform-specific publishing APIs, Marketicians simplifies content creation workflows for small businesses and creators.',
    methodology: 'Engineering of a structured AI pipeline powered by Gemini 1.5 Flash to convert product concepts into machine-readable JSON production blueprints. The blueprint dynamically populates a production workspace supporting sequential scene-by-scene guidance, timestamped camera framing instructions, AI voiceover and subtitle generation, metadata creation, and browser-native text-to-speech rendering.',
    results: 'Successfully demonstrated a human-centric AI "video director" workflow that mitigates creative friction from concept to finished content. Key contributions include product architecture design, AI workflow/prompt engineering, structured JSON generation pipeline development, frontend production dashboard design, and marketing automation strategy.',
    publishedDate: '2026-06-09',
    status: 'Published',
    tags: ['Gemini 1.5 Flash', 'Artificial Intelligence', 'TypeScript', 'Video Production', 'JSON Workflow', 'Text-to-Speech'],
    awards: 'HackOnVibe 2026 Highlight'
  },
  {
    id: 'cs-green-industrial-building',
    title: 'Theoretical Design of a Green Energy-Dependent Industrial Building via Renewable Construction-Grade Materials',
    authors: ['Iftitah Ranjana Ahtikiszi', 'Muhammad Hafidz Akemi Pasha', 'Raffa Emro Andriaz', 'Rasya Al-Ghifari'],
    field: 'Engineering',
    abstract: "This research paper focuses on the development of a cost-efficient, fully functional theoretical design for a green energy-dependent industrial building, emphasizing renewable, construction-grade materials. Drawing on principles from architectural engineering and academic resources, the design prioritizes sustainability and aims to redefine industrial architecture by integrating eco-friendly materials and systems that optimize renewable energy use and minimize reliance on finite resources.",
    methodology: 'Applied core architectural engineering guidelines to formulate a zero-carbon footprint industrial envelope. Evaluated structural integrity patterns, heat-retention factors, and localized deployment economics of modular construction supplies paired with innovative energy grids.',
    results: 'Successfully conceptualized a fully functional, cost-efficient, and structurally robust blueprint that minimizes reliance on finite grids and optimizes localized sustainability loops.',
    publishedDate: 'Feb 2025',
    status: 'Published',
    tags: ['Architectural Engineering', 'Sustainability', 'Green Energy', 'Renewable Materials', 'Eco-friendly Design'],
    awards: "Gold Medal and Best Presentation Award at Exalter Student's International Idea Paper Research Competition"
  },
  {
    id: 'cs-solaire-backpack',
    title: 'Solaire: Feasibility Study and Technical Integration of Solar-Powered Backpack Systems',
    authors: ['Iftitah Ranjana Ahtikiszi', 'Kenzie Malik Nayzuko', 'Emir Fazli'],
    field: 'Engineering',
    abstract: "This business proposal paper explores the technical and financial feasibility of the development of Solaire, a solar powered backpack with additional componential attachable storage features.",
    methodology: 'Investigated lightweight carbon-friendly photovoltaic fabrics, battery storage micro-controllers, magnetic lock coupling components, combined with pricing surveys and detailed capital expenditure projections.',
    results: 'Established robust mechanical capability details for on-the-go electronic recharging alongside competitive fabrication markup margins and rapid break-even timelines.',
    publishedDate: 'Oct 2024',
    status: 'Published',
    tags: ['Solar Power', 'Product Feasibility', 'Consumer Electronics', 'Sustainable Design', 'Business Plan'],
    awards: "Semi-Finalist Certificate of Achievement In University of Indonesia's UI INNOVATION WAR Business Plan Competition"
  },
  {
    id: 'cs-orcid-tree-economy',
    title: 'Future Studies—Based Scenario Analysis of a Tree-based Economy in a Post-Scarcity, Space-Colonizing Civilization',
    authors: ['Iftitah Ranjana Ahtikiszi'],
    field: 'Economics',
    abstract: 'A future studies research paper exploring the viability of tree-based economic systems as value anchors in post-scarcity, space-colonizing civilizations, using horizon scanning and scenario analysis.',
    methodology: 'Horizon scanning, trend mapping, and multi-variable scenario matrix analysis based on post-scarcity constraints.',
    results: 'Proposed a theoretical architecture detailing how biological assets can serve as primary, non-inflationary physical value metrics in long-term orbital and deep-space trade corridors.',
    publishedDate: '2026-04-12',
    status: 'Published',
    tags: ['Future Studies', 'Space Colonization', 'Post-Scarcity', 'Conceptualization', 'Methodology'],
    awards: 'Scientific Preprint Series',
    url: 'https://docs.google.com/document/d/1UnZnKtwYIGKXn5nRzdA5bfvwC5IGqi9IiqFc9GAsV_Q/edit?usp=sharing'
  },
  {
    id: 'cs-orcid-sphagnum-pavement',
    title: 'Environmental Implementation of Sphagnum Palustre As Bioactive Structures (Carbon Suckers) In Pavements Foundations For Carbon Uptake',
    authors: ['Iftitah Ranjana Ahtikiszi', 'Raffa Emro Andriaz', 'Athaillah Farrel Inandra', 'Muhammad El Giza Syach Rayhan', 'Muhammad Hafiz Azizi', 'Muhammad Rasya Al Ghiffari'],
    field: 'Sustainability',
    abstract: 'A student-led research paper proposing a bioactive pavement system using Sphagnum palustre moss embedded in porous concrete to enhance urban carbon sequestration, with theoretical modeling and environmental application focused on Indonesia.',
    methodology: 'Engineering of porous composite concrete foundations, biological integration of live Sphagnum palustre specimens, urban surface runoff simulations, and carbon uptake kinetic modeling.',
    results: 'Demonstrated highly viable biological retention metrics for localized street-level greenhouse gas capture and urban storm mitigation.',
    publishedDate: '2026-01-16',
    status: 'Published',
    tags: ['Bioactive Structures', 'Sphagnum Palustre', 'Carbon Sequestration', 'Porous Pavement'],
    awards: 'Global Youth Invention and Innovation Fair Silver Medalist',
    url: 'https://docs.google.com/document/d/1O_xoF-32c8NGrorc9q6wKmGTDDRmYom1-wAmePlejKE/edit?usp=sharing'
  },
  {
    id: 'cs-orcid-academicians',
    title: 'Academicians: an online formal education platform for homeschooling',
    authors: ['Iftitah Ranjana Ahtikiszi', 'Alif Kenzie Wibiyoso', 'Muhammad Hafidz Akemi Pasha'],
    field: 'Social Science',
    abstract: 'A research and development paper proposing "Academicians," an AI-integrated online homeschooling platform that combines adaptive learning, cohort-based social systems, and affordability-focused design to address educational inequality and improve both academic and social outcomes in Indonesia.',
    methodology: 'Adaptive personalized education architectures, sociological student-cohort framework modeling, and regional educational economics comparison.',
    results: 'Outlined a scalable technological structure targeting enhanced learning outcomes while reducing active per-pupil tuition costs across remote and urban environments.',
    publishedDate: '2025-10-14',
    status: 'Published',
    tags: ['Homeschooling Platform', 'Adaptive Learning', 'Social Integration', 'Educational Inequality'],
    awards: 'R&D Framework Design Proposal',
    url: 'https://docs.google.com/document/d/1FWaew4wy1lbx0ByGG20VATormCbSZlbZBJqp9X3Y5So/edit?usp=sharing'
  },
  {
    id: 'cs-orcid-office-chairs',
    title: 'Industrial Ergonomically Engineered Office Chairs (I.E.E.O.C)',
    authors: ['Iftitah Ranjana Ahtikiszi', 'Alif Kenzie Wibiyoso', 'Muhammad Hafiz Azizi'],
    field: 'Engineering',
    abstract: 'A scientific essay presenting an industrially engineered ergonomic office chair (I.E.E.O.C) designed to mitigate musculoskeletal disorders and their associated mental health impacts, integrating ergonomic design, physiological mechanisms, and cost-efficiency analysis for workplace applications.',
    methodology: 'Anatomical load distribution analytics, physical posture biomechanics modeling, ergonomic structural engineering, and corporate cost-efficiency evaluation.',
    results: 'Proposed an accessible, low-cost architectural blueprint for ergonomic furniture, successfully targeting a reduction in long-term workplace fatigue indicators.',
    publishedDate: '2025-10-07',
    status: 'Published',
    tags: ['Industrial Ergonomics', 'Biomechanical Engineering', 'Musculoskeletal Solutions', 'Ergonomically Designed Office Chairs'],
    awards: 'Medical Science of Diponegoro Olympiad (MEDDIPS X ARPO) Finalist',
    url: 'https://docs.google.com/document/d/12_gmzaRnCEY5AYNqZP-RFXRdOyv66FQk6q9P0c946Os/edit?usp=sharing'
  },
  {
    id: 'cs-sudirman-transit',
    title: 'Operational Redundancy and Systemic Disintegration: A Proposal for a Unified Central Station on the Jalan Sudirman Transit Corridor, Jakarta',
    authors: ['Kimi Rayyan Zufar', 'Iftitah Ranjana Ahtikiszi'],
    field: 'Engineering',
    abstract: 'Jalan Sudirman, Jakarta’s financial spine, is paradoxically served by a transit system suffering from critical integration failures. Despite the expansion of the Greater Jakarta Integrated Mass Transit System, the corridor experiences three primary "integration gaps": operational redundancies from three KRL stations (Karet, BNI City, Sudirman) located only 3–5 minutes apart, creating a stop-start bottleneck; physical disconnection at the Dukuh Atas interchange between LRT, MRT, and KRL hubs; and institutional silos forcing passengers to pay multiple fares. Furthermore, the Soekarno-Hatta Airport Rail Link underperforms by sharing commuter tracks, lacking the premium, secure experience of peer systems. This proposal addresses these gaps by consolidating the three redundant KRL stations into a single, unified central station positioned between the current Sudirman and BNI City stations. The existing stations would be repurposed as exits only, integrating the Jabodebek LRT, Jakarta MRT, and provisional LRT into one seamless node. This consolidation eliminates the operational bottleneck, enables physical and ticketed integration (solving the Dukuh Atas disconnect), and frees dedicated capacity to upgrade the airport rail link, transforming Jalan Sudirman into a model of high-efficiency, truly integrated urban transit.',
    methodology: 'Transit load capacity mapping, spatial network analysis of the Dukuh Atas transit node, track occupancy modeling to evaluate airport link capacity gains, and multi-modal transfer delay simulations comparing status quo vs unified station operations.',
    results: 'Verified that consolidating the KRL stations into a single corridor node eliminates transit stop friction. Simulated pedestrian transfer flows demonstrated an average 68% reduction in transfer delays at the Dukuh Atas interchange and created dedicated bypass slots to upgrade the airport rail frequency without track conflict.',
    publishedDate: '2026-06-09',
    status: 'Published',
    tags: ['Transit Integration', 'Urban Planning', 'Public Transportation', 'Jakarta Transit', 'Operational Efficiency'],
    awards: 'First Principles Fellowship 2025/2026 Publication'
  },
  {
    id: 'cs-research-os',
    title: 'The Democratization of Discovery: Validated Low-Cost Digital Research Methodologies in STEM',
    authors: ['Iftitah Ranjana Ahtikiszi', 'Muhammad Hafidz Akemi Pasha'],
    field: 'Engineering',
    abstract: 'Scientific research has traditionally been associated with expensive laboratories, proprietary software, specialized instrumentation, and substantial institutional funding. This paper introduces the concept of a Research Operating System (Research OS): an integrated 10-layer framework combining validated research methodologies with open-source software tools (Zotero, OpenProject, JupyterLab, Elmer FEM, CalculiX, PyTorch, ROS2, QGIS) into a unified scientific workflow. Rather than viewing literature reviews, simulations, machine learning, digital twins, and data analytics as isolated activities, the Research OS treats them as interconnected components of a reproducible research pipeline. We demonstrate how researchers can perform state-of-the-art STEM investigations—from problem discovery to publication—without reliance on expensive proprietary infrastructure, effectively lowering access barriers and democratizing global scientific innovation.',
    methodology: 'Systems architecture modeling of a 10-layer scientific workflow (Knowledge Discovery, Research Planning, Computational Research, Data Engineering, Mathematical Modeling, Simulation/Virtual Experimentation, AI, Digital Twins/Robotics, Geospatial Intelligence, Reproducibility/Open Science). Tested via a validation case study of an autonomous disaster-response robot.',
    results: 'Formulated and validated a completely free, open-source computational research pipeline that achieves equal/improved academic results and data-engineering capabilities compared to proprietary ecosystems, reducing toolchain acquisition overheads to $0.',
    publishedDate: '2026-06-09',
    status: 'Published',
    tags: ['Open Science', 'Open Source', 'Research Methodology', 'Simulation-Based Research', 'Computational STEM Pipeline'],
    awards: 'First Principles Fellowship 2025/2026 Publication',
    url: 'https://docs.google.com/document/d/1rIHxWSroVouXO51Ax3MXHK8Djq6I49NFOWwmgJRguf0/edit?usp=sharing'
  }
];export const COMPETITIONS: Competition[] = [
  {
    id: 'comp-1',
    name: 'International Science and Invention Fair (ISIF)',
    scope: 'International (All school & university levels)',
    eligibility: 'Individuals or student teams (up to 5 members) globally.',
    deadline: 'October annually',
    focus: ['Scientific Innovation', 'Invention & Prototyping', 'Practical Application', 'Global Impact'],
    description: 'Organised by the Indonesian Young Scientist Association (IYSA), ISIF is a highly prestigious global science and invention fair designed to showcase creative student inventions, engineering designs, and applied science projects.',
    tips: [
      'Articulate the novel "invention" aspect of your methodology clearly in your abstract and presentation.',
      'Create a high-fidelity visual prototype, functional diagram, or active software model to present to judges.',
      'Emphasize your project’s real-world social or environmental viability, linking it directly to Sustainable Development Goals (SDGs).'
    ],
    prize: 'Gold, Silver, and Bronze Medals, IYSA Semi-Grand Awards, and prestigious sponsor accolades.'
  },
  {
    id: 'comp-2',
    name: 'Global Youth Invention and Innovation Fair (GYIIF)',
    scope: 'International (Elementary, Secondary & University)',
    eligibility: 'Open to global young researchers and inventors, either individually or in teams of up to 5.',
    deadline: 'Mid-December annually',
    focus: ['Environmental Systems', 'Applied Science & Engineering', 'Social Technologies'],
    description: 'An international exhibition and competition platform fostering revolutionary concepts in engineering, ecology, software design, and social technologies to solve localized global bottlenecks.',
    tips: [
      'Structure your poster deck with high attention to biological or mechanical kinetics, backed by peer-reviewed equations.',
      'Refine your scientific narrative through first-principles deconstruction of the ecological problem you target.',
      'Prepare concise responses to judge questions emphasizing physical load distribution or bio-uptake rates.'
    ],
    prize: 'Global Youth Invention Medals (Gold/Silver/Bronze) and unique grand certificates.'
  },
  {
    id: 'comp-3',
    name: 'ASEAN Innovative Science Environmental and Entrepreneur Fair (AISEEF)',
    scope: 'ASEAN & International Regions (Grades 7–12 & College)',
    eligibility: 'Active students represented individually or in teams of up to 5 members.',
    deadline: 'January annually',
    focus: ['Environmental Science', 'Innovative Entrepreneurship', 'Industrial Technology'],
    description: 'A premier collaborative research fair focused on intersecting scientific investigation, ecological engineering, and sustainable, market-ready enterprise models.',
    tips: [
      'Ensure your report cleanly balances rigid scientific experimentation with a viable, cost-efficient scaling model.',
      'Clearly define resource conservation indicators, carbon footprints, or physiological comfort factors.',
      'Integrate local ecological context (such as regional urban challenges in Indonesia) to ground your research value.'
    ],
    prize: 'ASEAN Gold, Silver, and Bronze Medals, fully funded international trip opportunities, and special academic awards.'
  },
  {
    id: 'comp-4',
    name: 'Indonesia International Applied Science Olympiad (I2ASPO)',
    scope: 'International (All School & University Levels)',
    eligibility: 'Open to young scientists around the globe working on applied physics, chemistry, mechatronics, or social sciences.',
    deadline: 'November annually',
    focus: ['Applied Mechatronics & IT', 'Biotechnology', 'Active Prototyping'],
    description: 'An elite international technology and applied science olympiad designed to challenge students to translate theoretical blueprints into tangible physical or algorithmic prototypes.',
    tips: [
      'Highlight the exact automation, robotics, or mechatronic control loops used in your physical design.',
      'For software projects, map out flowcharts and user-experience parameters using logical system steps.',
      'Demonstrate solid safety, toxicity, or stress-load limits of your physical structure to satisfy industrial criteria.'
    ],
    prize: 'Category Medals, IYSA Grand Prizes, Innovation Patent Pathway Credits, and sponsor cash rewards.'
  }
];

export const MENTORS: Mentor[] = [
  {
    id: 'm-founder',
    name: 'Iftitah Ranjana Ahtikiszi',
    role: 'Founder of First Principles Fellowship',
    institution: 'Electronics Engineering Polytechnic Institute of Surabaya',
    expertise: ['Applied Mechatronics', 'Humanoid Robotics', 'Autonomous Space Systems', 'Futurology'],
    bio: 'Founder of First Principles Fellowship and holding a BAS in Mechatronics Engineering. His research currently focuses on the environmental & industrial implementation of mechatronic systems, large-scale humanoid robotics for disaster-relief situations, the development of in-space assembly cylindrical habitats, and autonomous space robotics. He is an academic and industrial enthusiast in applied software development, technical research in applied mechatronics engineering, self-assembling architectures, and futurology.',
    imageUrl: iftitahProfileImg,
    availability: 'Saturdays & Sundays, 20:30 WIB - 22:00 WIB',
    email: 'i.ranjana@firstprinciples.org'
  },
  {
    id: 'm-mikail',
    name: 'Mikail Khalif Hajrin',
    role: 'Applied IoT & Computer Engineering Lead',
    institution: 'Technological Institute of Surabaya',
    expertise: ['Edge Computing', 'Applied IoT', 'Smart Urban Planning'],
    bio: 'BEng Computer Engineering student from Technological Institute of Surabaya. He focuses his research around long-range communications technology, Applied IoT in sustainable industries and urban planning, and smart & sustainable civil engineering.',
    imageUrl: mikailProfileImg,
    availability: 'Mondays & Wednesdays, 19:00 WIB - 21:00 WIB',
    email: 'm.hajrin@firstprinciples.org'
  },
  {
    id: 'm-kimi',
    name: 'Kimi Rayyan Zufar',
    role: 'Chemical Systems & Ergonomic Design Advisor',
    institution: 'Universiti Malaya',
    expertise: ['Research Methods', 'Chemical Engineering', 'Urban Planning'],
    bio: 'BEng Chemical Engineering student from Universiti Malaya. He is interested in ergonomic-centric optimization of urban planning, primarily focusing his work around the Jakarta metropolitan area.',
    imageUrl: kimiProfileImg,
    availability: 'Tuesdays & Thursdays, 16:00 WIB - 18:00 WIB',
    email: 'k.zufar@firstprinciples.org'
  },
  {
    id: 'm-hafidz',
    name: 'Muhammad Hafidz Akemi Pasha',
    role: 'Active Researcher & AI Systems Mentor',
    institution: 'Bandung Institute of Technology',
    expertise: ['Artificial Intelligence', 'Research Mentorship', 'Communication Skills', 'Technical Sales'],
    bio: 'BEng student majoring in Artificial Intelligence at Bandung Institute of Technology. He is an active researcher and a research mentor within the fellowship, possessing dynamic communication skills and a strong background in technical sales.',
    imageUrl: hafidzProfileImg,
    availability: 'Mondays & Thursdays, 14:00 WIB - 16:00 WIB',
    email: 'm.hafidz@firstprinciples.org'
  },
  {
    id: 'm-kenzie',
    name: 'Kenzie Malik Nayzuko',
    role: 'Alternative Energy & Affordable Medicine Researcher',
    institution: 'Trisakti University',
    expertise: ['Alternative Energy', 'Cheap Medicine Pathways', 'Sustainable Systems', 'Biotechnology'],
    bio: 'An active researcher focusing on democratic, alternative energy models and low-cost pharmaceutical production pathways. His studies explore renewable biofuel integration and developing cheaper synthesized molecular models to lower healthcare barriers.',
    imageUrl: kenzieProfileImg,
    availability: 'Wednesdays & Fridays, 15:00 WIB - 17:00 WIB',
    email: 'k.nayzuko@firstprinciples.org'
  }
];

export const WORKSHOPS: Workshop[] = [
  {
    id: 'w-1',
    title: 'Deconstructing Existing Literature: From Reading to Gap Detection',
    instructor: 'Iftitah Ranjana Ahtikiszi',
    date: 'June 12, 2026',
    duration: '90 Minutes',
    level: 'Beginner',
    spotsLeft: 12,
    syllabus: [
      'Evaluating journal credibility and scanning papers effectively',
      'The matrix method for tracking competing research studies',
      'Identifying logical gaps and formulation of a unique research question'
    ],
    category: 'Ideation'
  },
  {
    id: 'w-2',
    title: 'Rigorous Experimental Design & Control Strategies',
    instructor: 'Iftitah Ranjana Ahtikiszi',
    date: 'June 18, 2026',
    duration: '2 Hours',
    level: 'Intermediate',
    spotsLeft: 8,
    syllabus: [
      'Isolating independent, dependent, and controlled variables',
      'Minimizing systematic errors and environmental bias',
      'Understanding replicates, power size, and sample size selection'
    ],
    category: 'Methodology'
  },
  {
    id: 'w-3',
    title: 'Demystifying Scientific Ethics & Competition Requirements',
    instructor: 'Iftitah Ranjana Ahtikiszi',
    date: 'June 25, 2026',
    duration: '75 Minutes',
    level: 'Beginner',
    spotsLeft: 20,
    syllabus: [
      'Navigating IRB (Institutional Review Board) and SRC guidelines',
      'Ethical consent standards in human and animal studies',
      'Setting up risk assessments and chemical hazard approvals'
    ],
    category: 'Methodology'
  },
  {
    id: 'w-4',
    title: 'Advanced Scientific Proposal & Abstract Writing',
    instructor: 'Iftitah Ranjana Ahtikiszi',
    date: 'July 02, 2026',
    duration: '2 Hours',
    level: 'Advanced',
    spotsLeft: 6,
    syllabus: [
      'The anatomy of a perfect 250-word competitive abstract',
      'Drafting the Introduction: context, problem definition, and hypothesis',
      'Effective scientific vocabulary: balancing brevity with clarity'
    ],
    category: 'Writing'
  }
];
