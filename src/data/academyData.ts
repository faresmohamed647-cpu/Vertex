export interface Specialty {
  id: string;
  index: string;
  name: string;
  trackCode: string;
  summary: string;
  competencies: string[];
  programCount: number;
  creditRange: string;
}

export type SchoolId =
  | 'school-medicine'
  | 'school-dentistry'
  | 'school-diagnostics'
  | 'school-leadership';

export interface School {
  id: SchoolId;
  index: string;
  code: string;
  name: string;
  shortTitle: string;
  deanTitle: string;
  focus: string;
  summary: string;
  specialtyIds: string[];
}

export interface ProgramModule {
  week: string;
  title: string;
  focus: string;
}

export type SchematicVariant =
  | 'pharmacogenomics'
  | 'physiotherapy'
  | 'governance'
  | 'critical-care'
  | 'implantology'
  | 'prosthodontics'
  | 'endodontics'
  | 'stewardship'
  | 'nursing';

export interface Program {
  id: string;
  code: string;
  title: string;
  category: 'Clinical & Surgical' | 'Diagnostics & Lab' | 'Leadership & Research';
  schoolId: SchoolId;
  specialtyId: string;
  instructor: string;
  duration: string;
  level: string;
  credits: string;
  format: string;
  description: string;
  image?: string;
  imageAlt?: string;
  schematicVariant?: SchematicVariant;
  modules: ProgramModule[];
}

export interface Instructor {
  id: string;
  name: string;
  placeholderLabel: string;
  title: string;
  specialization: string;
  background: string;
  focusSummary: string;
  initials: string;
  image?: string;
}

export interface LearningPhase {
  id: string;
  step: string;
  title: string;
  duration: string;
  summary: string;
  deliverable: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  institution: string;
  program: string;
}

export const ACADEMY_IMAGES = {
  aboutArchitecture: '/src/assets/images/about_academy_architecture_1795813259166.jpg',
  programCardiology: '/src/assets/images/program_cardiology_1795813260428.jpg',
  programNeurosurgery: '/src/assets/images/program_neurosurgery_1795813260676.jpg',
  programRegenerative: '/src/assets/images/program_regenerative_1795813260768.jpg',
  learningStudio: '/src/assets/images/learning_experience_studio_1795813261962.jpg',
  instructorDirector: '/src/assets/images/instructor_portrait_director_1795813262118.jpg',
} as const;

export const SCHOOLS: School[] = [
  {
    id: 'school-medicine',
    index: '01',
    code: 'SCH-01',
    name: 'School of Clinical Medicine & Surgery',
    shortTitle: 'Clinical Medicine & Surgery',
    deanTitle: 'Cardiovascular, Critical Care & Microsurgical Division',
    focus: 'Cardiology Imaging · Critical Care · Microsurgery',
    summary:
      'Dedicated to advanced internal medicine, structural cardiac diagnostics, ICU hemodynamic escalation, and precision microsurgical anatomy.',
    specialtyIds: ['medicine'],
  },
  {
    id: 'school-dentistry',
    index: '02',
    code: 'SCH-02',
    name: 'School of Dentistry & Oral Sciences',
    shortTitle: 'Dentistry & Oral Sciences',
    deanTitle: 'Implantology, Prosthodontics & Micro-Endodontics Division',
    focus: 'CBCT Implantology · Occlusion · Micro-Endodontics',
    summary:
      'Focused on digital craniofacial surgical planning, full-arch prosthodontic biomechanics, and high-magnification endodontic microsurgery.',
    specialtyIds: ['dentistry'],
  },
  {
    id: 'school-diagnostics',
    index: '03',
    code: 'SCH-03',
    name: 'School of Pharmacy & Diagnostic Sciences',
    shortTitle: 'Pharmacy & Diagnostics',
    deanTitle: 'Molecular Pathology, Pharmacogenomics & Stewardship Division',
    focus: 'Molecular Assays · Pharmacogenomics · Antimicrobials',
    summary:
      'Bridges next-generation laboratory assay validation with genotype-guided pharmacotherapy and hospital antimicrobial stewardship.',
    specialtyIds: ['pharmacy', 'laboratory'],
  },
  {
    id: 'school-leadership',
    index: '04',
    code: 'SCH-04',
    name: 'School of Nursing, Rehabilitation & Leadership',
    shortTitle: 'Nursing, Rehab & Leadership',
    deanTitle: 'Acute Nursing, Biomechanics & Clinical Governance Division',
    focus: 'Perioperative Nursing · Neuro-Rehab · Clinical Trials',
    summary:
      'Prepares clinical directors, advanced nurse practitioners, and rehabilitation specialists in hospital governance, kinetics, and trial design.',
    specialtyIds: ['nursing', 'physiotherapy', 'management', 'research'],
  },
];

export const SPECIALTIES: Specialty[] = [
  {
    id: 'medicine',
    index: '01',
    name: 'Medicine',
    trackCode: 'MED-01',
    summary:
      'Advanced internal medicine, cardiovascular imaging, and evidence-based diagnostic reasoning for attending physicians and senior fellows.',
    competencies: [
      'Multimodal Echocardiography & Hemodynamics',
      'Complex Multimorbidity Management',
      'Precision Diagnostic Algorithms',
    ],
    programCount: 6,
    creditRange: '24–48 CME Credits',
  },
  {
    id: 'dentistry',
    index: '02',
    name: 'Dentistry',
    trackCode: 'DEN-02',
    summary:
      'Microsurgical implantology, prosthodontic biomechanics, and digital craniofacial reconstruction workflows led by restorative specialists.',
    competencies: [
      'Guided Microsurgical Implant Placement',
      'CBCT 3D Craniofacial Planning',
      'Occlusal Rehabilitation Protocols',
    ],
    programCount: 4,
    creditRange: '18–36 CE Credits',
  },
  {
    id: 'pharmacy',
    index: '03',
    name: 'Pharmacy',
    trackCode: 'PHM-03',
    summary:
      'Clinical pharmacogenomics, antimicrobial stewardship, and therapeutic drug monitoring across acute and ambulatory care.',
    competencies: [
      'Genotype-Guided Dosing Frameworks',
      'Oncology & Biologics Formulary Strategy',
      'Hospital Antimicrobial Stewardship',
    ],
    programCount: 4,
    creditRange: '20–32 CPE Credits',
  },
  {
    id: 'nursing',
    index: '04',
    name: 'Nursing',
    trackCode: 'NRS-04',
    summary:
      'Critical care leadership, advanced clinical assessment, and perioperative patient safety systems for nurse practitioners and unit directors.',
    competencies: [
      'ICU Hemodynamic & Ventilator Escalation',
      'Advanced Triage & Clinical Governance',
      'Interprofessional Care Coordination',
    ],
    programCount: 5,
    creditRange: '20–40 CNE Credits',
  },
  {
    id: 'laboratory',
    index: '05',
    name: 'Medical Laboratory Sciences',
    trackCode: 'MLS-05',
    summary:
      'Molecular diagnostics, next-generation sequencing validation, and automated hematopathology quality assurance.',
    competencies: [
      'Assay Validation & ISO 15189 Compliance',
      'Clinical Flow Cytometry Interpretation',
      'Molecular Oncology Biomarker Panels',
    ],
    programCount: 3,
    creditRange: '18–30 Credits',
  },
  {
    id: 'physiotherapy',
    index: '06',
    name: 'Physiotherapy',
    trackCode: 'PHT-06',
    summary:
      'Neuromuscular rehabilitation, orthopedic biomechanics, and post-surgical functional restoration grounded in clinical kinetics.',
    competencies: [
      'Post-Operative Orthopedic Progression',
      'Neuroplasticity & Gait Kinematics',
      'Cardiopulmonary Rehabilitation Protocols',
    ],
    programCount: 3,
    creditRange: '16–28 CEU Credits',
  },
  {
    id: 'management',
    index: '07',
    name: 'Healthcare Management',
    trackCode: 'HCM-07',
    summary:
      'Hospital operations architecture, clinical quality accreditation, and value-based health economics for medical directors and executives.',
    competencies: [
      'Clinical Pathways & Capacity Modeling',
      'International Accreditation Governance',
      'Digital Health Infrastructure Integration',
    ],
    programCount: 4,
    creditRange: '24–42 Executive Credits',
  },
  {
    id: 'research',
    index: '08',
    name: 'Clinical Research',
    trackCode: 'CLR-08',
    summary:
      'Randomized trial methodology, biostatistics, regulatory ethics, and translational publication readiness for principal investigators.',
    competencies: [
      'Adaptive Trial Protocol Architecture',
      'Biostatistical Modeling & Survival Analysis',
      'ICH-GCP Regulatory Submissions',
    ],
    programCount: 5,
    creditRange: '24–40 Research Credits',
  },
];

export const PROGRAMS: Program[] = [
  // SCHOOL 01: School of Clinical Medicine & Surgery
  {
    id: 'cardiovascular-imaging',
    code: 'VTX-MED 401',
    title: 'Advanced Cardiovascular Imaging & Structural Diagnostics',
    category: 'Clinical & Surgical',
    schoolId: 'school-medicine',
    specialtyId: 'medicine',
    instructor: 'Prof. [Placeholder — Cardiology Chair]',
    duration: '12 Weeks',
    level: 'Fellowship Track',
    credits: '36 CME Credits',
    format: 'Live Case Conferences + 3D Echo Lab',
    description:
      'Integrates 3D transesophageal echocardiography, cardiac MRI tissue characterization, and structural valve intervention planning.',
    image: ACADEMY_IMAGES.programCardiology,
    imageAlt: 'Clinicians reviewing echocardiographic waveforms in a modern cardiology diagnostic suite',
    modules: [
      { week: 'Weeks 01–03', title: '3D Echocardiographic Reconstruction', focus: 'Valvular geometry & Doppler quantification' },
      { week: 'Weeks 04–06', title: 'Cardiac MRI & Perfusion Mapping', focus: 'Myocardial viability and fibrosis grading' },
      { week: 'Weeks 07–09', title: 'Structural Heart Intervention Planning', focus: 'TAVR & mitral edge-to-edge pre-procedural sizing' },
      { week: 'Weeks 10–12', title: 'Multidisciplinary Board Defense', focus: 'Live case synthesis and peer evaluation' },
    ],
  },
  {
    id: 'critical-care-hemodynamics',
    code: 'VTX-MED 408',
    title: 'Critical Care Hemodynamics & Mechanical Ventilation Mastery',
    category: 'Clinical & Surgical',
    schoolId: 'school-medicine',
    specialtyId: 'medicine',
    instructor: 'Dr. [Placeholder — Intensive Care Director]',
    duration: '10 Weeks',
    level: 'Advanced Fellowship',
    credits: '32 CME Credits',
    format: 'Waveform Simulators + ICU Case Rounds',
    description:
      'Covers advanced ventilator-patient synchrony, invasive & bedside ultrasound shock profiling, and extracorporeal organ support escalation.',
    schematicVariant: 'critical-care',
    modules: [
      { week: 'Weeks 01–03', title: 'Lung-Protective & ARDS Ventilation', focus: 'Driving pressure, PEEP titration & recruitment' },
      { week: 'Weeks 04–06', title: 'Shock Phenotyping & Bedside POCUS', focus: 'Dynamic fluid responsiveness and vasopressor strategy' },
      { week: 'Weeks 07–10', title: 'Refractory Hypoxemia & ECMO Triggers', focus: 'Multidisciplinary ICU crisis management' },
    ],
  },
  {
    id: 'microsurgical-anatomy',
    code: 'VTX-SRG 412',
    title: 'Precision Microsurgical Anatomy & Craniofacial Techniques',
    category: 'Clinical & Surgical',
    schoolId: 'school-medicine',
    specialtyId: 'medicine',
    instructor: 'Dr. [Placeholder — Surgical Anatomy Lead]',
    duration: '10 Weeks',
    level: 'Advanced Certificate',
    credits: '30 CE / CME Credits',
    format: 'High-Magnification Video Dissection + Mentorship',
    description:
      'Structured anatomical mastery for complex microvascular anastomoses, neuro-anatomical corridors, and reconstructive procedures.',
    image: ACADEMY_IMAGES.programNeurosurgery,
    imageAlt: 'Precision optical surgical loupes and microsurgical instruments on a dark slate tray',
    modules: [
      { week: 'Weeks 01–02', title: 'Optical Ergonomics & Micro-Instrumentation', focus: '4.5x–6x magnification workflows and suturing' },
      { week: 'Weeks 03–05', title: 'Vascularized Tissue & Nerve Preservation', focus: 'Anatomical danger zones and atraumatic dissection' },
      { week: 'Weeks 06–08', title: '3D Operative Corridor Planning', focus: 'Digital surgical templates and vascular mapping' },
      { week: 'Weeks 09–10', title: 'Complication Management Seminar', focus: 'Case review and reconstructive salvage strategies' },
    ],
  },

  // SCHOOL 02: School of Dentistry & Oral Sciences
  {
    id: 'guided-implantology',
    code: 'VTX-DEN 305',
    title: 'Guided Microsurgical Implantology & 3D CBCT Planning',
    category: 'Clinical & Surgical',
    schoolId: 'school-dentistry',
    specialtyId: 'dentistry',
    instructor: 'Dr. [Placeholder — Implant Surgery Chair]',
    duration: '10 Weeks',
    level: 'Specialist Certificate',
    credits: '30 CE Credits',
    format: 'CBCT Digital Labs + Live Surgical Review',
    description:
      'Teaches digital prosthetic-driven implant placement, guided bone regeneration, and soft-tissue microsurgical preservation.',
    schematicVariant: 'implantology',
    modules: [
      { week: 'Weeks 01–03', title: 'CBCT Segmentation & Sleeve Templates', focus: 'Digital wax-ups and anatomical nerve safety' },
      { week: 'Weeks 04–07', title: 'Sinus Elevation & Ridge Augmentation', focus: 'Biomaterials, membranes & tension-free closure' },
      { week: 'Weeks 08–10', title: 'Immediate Loading & Esthetic Zone', focus: 'Emergence profile design and peri-implant health' },
    ],
  },
  {
    id: 'prosthodontic-biomechanics',
    code: 'VTX-DEN 318',
    title: 'Full-Arch Prosthodontic Biomechanics & Occlusal Rehab',
    category: 'Clinical & Surgical',
    schoolId: 'school-dentistry',
    specialtyId: 'dentistry',
    instructor: 'Prof. [Placeholder — Restorative Chair]',
    duration: '8 Weeks',
    level: 'Advanced Track',
    credits: '24 CE Credits',
    format: 'Digital Articulation + Case Critique',
    description:
      'Focuses on vertical dimension restoration, intraoral photogrammetry, and stress distribution in full-arch zirconia reconstructions.',
    schematicVariant: 'prosthodontics',
    modules: [
      { week: 'Weeks 01–02', title: 'Condylar Kinematics & Occlusal Planes', focus: 'Digital facebow transfer and centric relation' },
      { week: 'Weeks 03–05', title: 'Full-Arch Digital Workflows', focus: 'Photogrammetry scanning and passive fit verification' },
      { week: 'Weeks 06–08', title: 'Long-Term Material Maintenance', focus: 'Equilibration protocols and bruxism protection' },
    ],
  },
  {
    id: 'endodontic-microsurgery',
    code: 'VTX-DEN 324',
    title: 'Endodontic Microsurgery & Biomaterial Aesthetics',
    category: 'Clinical & Surgical',
    schoolId: 'school-dentistry',
    specialtyId: 'dentistry',
    instructor: 'Dr. [Placeholder — Endodontics Lead]',
    duration: '6 Weeks',
    level: 'Practitioner Diploma',
    credits: '18 CE Credits',
    format: 'High-Magnification Video Labs + Seminars',
    description:
      'Covers microscope-assisted retreatment, bioactive calcium silicate sealing, and minimally invasive apicoectomy workflows.',
    schematicVariant: 'endodontics',
    modules: [
      { week: 'Weeks 01–02', title: 'Microscopic Canal Anatomy', focus: 'Ultrasonic troughing and MB2 localization' },
      { week: 'Weeks 03–04', title: 'Bioceramic Obturation & Perforation Repair', focus: 'Moisture-tolerant sealing and dentin preservation' },
      { week: 'Weeks 05–06', title: 'Surgical Apical Micro-Management', focus: 'Piezo osteotomy and retrograde root-end preparation' },
    ],
  },

  // SCHOOL 03: School of Pharmacy & Diagnostic Sciences
  {
    id: 'molecular-diagnostics',
    code: 'VTX-LAB 308',
    title: 'Clinical Molecular Diagnostics & Translational Pathology',
    category: 'Diagnostics & Lab',
    schoolId: 'school-diagnostics',
    specialtyId: 'laboratory',
    instructor: 'Prof. [Placeholder — Pathology Director]',
    duration: '8 Weeks',
    level: 'Specialist Diploma',
    credits: '24 Credits',
    format: 'Virtual Microscopy + Assay Design Labs',
    description:
      'Bridges next-generation sequencing, liquid biopsy interpretation, and ISO 15189 laboratory quality frameworks.',
    image: ACADEMY_IMAGES.programRegenerative,
    imageAlt: 'Laboratory optical microscope and sterile glass slides on a brushed steel and stone bench',
    modules: [
      { week: 'Weeks 01–02', title: 'Genomic Assay Architecture', focus: 'PCR, NGS library prep, and analytical sensitivity' },
      { week: 'Weeks 03–04', title: 'Oncology Biomarker Interpretation', focus: 'Somatic variant curation and tumor boards' },
      { week: 'Weeks 05–06', title: 'Digital Pathology & Quantitative Imaging', focus: 'Standardized histological scoring systems' },
      { week: 'Weeks 07–08', title: 'Accreditation & Proficiency Audits', focus: 'Validation protocols and root-cause CAPA' },
    ],
  },
  {
    id: 'clinical-pharmacogenomics',
    code: 'VTX-PHM 315',
    title: 'Clinical Pharmacogenomics & Precision Therapeutics',
    category: 'Diagnostics & Lab',
    schoolId: 'school-diagnostics',
    specialtyId: 'pharmacy',
    instructor: 'Dr. [Placeholder — Clinical Pharmacology Lead]',
    duration: '8 Weeks',
    level: 'Advanced Certificate',
    credits: '24 CPE Credits',
    format: 'Dosing Simulations + Clinical Consult Seminars',
    description:
      'Applies CPIC guidelines, CYP450 polymorphism profiling, and therapeutic drug monitoring to high-risk patient cohorts.',
    schematicVariant: 'pharmacogenomics',
    modules: [
      { week: 'Weeks 01–02', title: 'Pharmacokinetic Variability & Biomarkers', focus: 'Metabolic phenotypes and transporter pathways' },
      { week: 'Weeks 03–04', title: 'Cardiovascular & Oncology Dosing', focus: 'Anticoagulant and targeted therapy titration' },
      { week: 'Weeks 05–06', title: 'EHR Decision Support Integration', focus: 'Translating lab panels into bedside alerts' },
      { week: 'Weeks 07–08', title: 'Formulary Economics & Stewardship', focus: 'Cost-effectiveness of preemptive genotyping' },
    ],
  },
  {
    id: 'antimicrobial-stewardship',
    code: 'VTX-PHM 329',
    title: 'Hospital Antimicrobial Stewardship & Critical Pharmacotherapy',
    category: 'Diagnostics & Lab',
    schoolId: 'school-diagnostics',
    specialtyId: 'pharmacy',
    instructor: 'Dr. [Placeholder — Infectious Disease Pharmacy Chair]',
    duration: '8 Weeks',
    level: 'Clinical Track',
    credits: '22 CPE Credits',
    format: 'PK/PD Calculators + Susceptibility Boards',
    description:
      'Trains hospital pharmacists and lab directors in rapid resistance diagnostics, Bayesian vancomycin dosing, and ICU antimicrobial optimization.',
    schematicVariant: 'stewardship',
    modules: [
      { week: 'Weeks 01–03', title: 'PK/PD Target Attainment in Sepsis', focus: 'Extended infusions and altered volume of distribution' },
      { week: 'Weeks 04–06', title: 'Rapid Diagnostics & Antibiograms', focus: 'Integrating MALDI-TOF and molecular resistance panels' },
      { week: 'Weeks 07–08', title: 'Institutional Stewardship Audits', focus: 'De-escalation metrics and formulary governance' },
    ],
  },

  // SCHOOL 04: School of Nursing, Rehabilitation & Leadership
  {
    id: 'neuromuscular-rehab',
    code: 'VTX-PHT 290',
    title: 'Applied Biomechanics & Neuromuscular Rehabilitation',
    category: 'Clinical & Surgical',
    schoolId: 'school-leadership',
    specialtyId: 'physiotherapy',
    instructor: 'Dr. [Placeholder — Rehabilitation Sciences Chair]',
    duration: '6 Weeks',
    level: 'Practitioner Track',
    credits: '18 CEU Credits',
    format: 'Kinematic Motion Analysis + Case Clinics',
    description:
      'Evidence-based kinetic assessment, post-arthroplasty progression, and neuro-motor recovery protocols.',
    schematicVariant: 'physiotherapy',
    modules: [
      { week: 'Weeks 01–02', title: 'Clinical Gait & Load Mechanics', focus: 'Joint force vectors and compensatory patterns' },
      { week: 'Weeks 03–04', title: 'Neuroplastic Recovery Protocols', focus: 'High-dosage task-specific motor retraining' },
      { week: 'Weeks 05–06', title: 'Outcome Metrics & Return-to-Function', focus: 'Validated functional milestones and discharge criteria' },
    ],
  },
  {
    id: 'acute-nursing-governance',
    code: 'VTX-NRS 340',
    title: 'Advanced Acute Care Nursing & Perioperative Safety Systems',
    category: 'Leadership & Research',
    schoolId: 'school-leadership',
    specialtyId: 'nursing',
    instructor: 'Dr. [Placeholder — Chief Nursing Education Lead]',
    duration: '8 Weeks',
    level: 'Specialist Track',
    credits: '26 CNE Credits',
    format: 'Clinical Triage Labs + Unit Simulation',
    description:
      'Advances clinical escalation judgment, perioperative safety checklists, and interprofessional coordination for senior acute-care nurses.',
    schematicVariant: 'nursing',
    modules: [
      { week: 'Weeks 01–03', title: 'Early Deterioration & Sepsis Escalation', focus: 'Structured physiological scoring and rapid response' },
      { week: 'Weeks 04–06', title: 'Perioperative & High-Acuity Handoffs', focus: 'Zero-harm surgical transitions and telemetry vigilance' },
      { week: 'Weeks 07–08', title: 'Unit Quality & Magnet Leadership', focus: 'Staffing resilience and bedside outcome dashboards' },
    ],
  },
  {
    id: 'clinical-trials-governance',
    code: 'VTX-RES 502',
    title: 'Clinical Trial Design, Biostatistics & Hospital Governance',
    category: 'Leadership & Research',
    schoolId: 'school-leadership',
    specialtyId: 'research',
    instructor: 'Prof. [Placeholder — Academic Research Dean]',
    duration: '12 Weeks',
    level: 'Executive Fellowship',
    credits: '40 Research Credits',
    format: 'Protocol Workshops + Biostatistics Studio',
    description:
      'Equips principal investigators and medical directors to design multicenter trials, manage IRB governance, and lead quality systems.',
    schematicVariant: 'governance',
    modules: [
      { week: 'Weeks 01–03', title: 'Study Architecture & Sample Power', focus: 'Randomized, adaptive, and pragmatic trial designs' },
      { week: 'Weeks 04–06', title: 'Applied Clinical Biostatistics', focus: 'Regression, competing risks, and interim analysis' },
      { week: 'Weeks 07–09', title: 'ICH-GCP & Ethical Oversight', focus: 'Data safety monitoring boards and audit readiness' },
      { week: 'Weeks 10–12', title: 'Hospital Quality & Executive Synthesis', focus: 'Translating evidence into institutional policy' },
    ],
  },
];

export const INSTRUCTORS: Instructor[] = [
  {
    id: 'dean-cardiology',
    name: 'Dr. [Placeholder Faculty Name 01]',
    placeholderLabel: 'Sample Faculty Profile',
    title: 'Academic Director & Chair of Cardiovascular Education',
    specialization: 'Internal Medicine & Structural Cardiac Imaging',
    background: 'Sample profile: 20+ years in academic tertiary care, curriculum governance, and international fellowship supervision.',
    focusSummary: 'Leads the VERTEX curriculum committee and oversees clinical case standards across postgraduate medicine tracks.',
    initials: 'PF',
    image: ACADEMY_IMAGES.instructorDirector,
  },
  {
    id: 'chair-surgery',
    name: 'Dr. [Placeholder Faculty Name 02]',
    placeholderLabel: 'Sample Faculty Profile',
    title: 'Senior Visiting Lecturer in Microsurgical Anatomy',
    specialization: 'Craniofacial Reconstruction & Restorative Dentistry',
    background: 'Sample profile: Specialist in guided microsurgery, high-resolution CBCT planning, and interdisciplinary surgical training.',
    focusSummary: 'Directs optical magnification workshops and digital surgical planning intensives for dental and surgical cohorts.',
    initials: 'SL',
  },
  {
    id: 'chair-diagnostics',
    name: 'Prof. [Placeholder Faculty Name 03]',
    placeholderLabel: 'Sample Faculty Profile',
    title: 'Director of Molecular Diagnostics & Pharmacogenomics',
    specialization: 'Medical Laboratory Sciences & Clinical Pharmacy',
    background: 'Sample profile: Clinical pathology consultant focused on genomic assay validation and precision therapeutic dosing.',
    focusSummary: 'Chairs interdisciplinary seminars uniting diagnostic laboratories with clinical pharmacology teams.',
    initials: 'MD',
  },
  {
    id: 'chair-research',
    name: 'Dr. [Placeholder Faculty Name 04]',
    placeholderLabel: 'Sample Faculty Profile',
    title: 'Principal Faculty Advisor in Clinical Research & Nursing Systems',
    specialization: 'Clinical Trial Methodology & Healthcare Leadership',
    background: 'Sample profile: Biostatistician and acute-care systems advisor supporting hospital quality and multicenter trial design.',
    focusSummary: 'Mentors fellows on protocol architecture, regulatory ethics, and high-reliability clinical operations.',
    initials: 'CR',
  },
];

export const WHY_VERTEX_PILLARS = [
  {
    index: '01',
    title: 'Expert-Led Education',
    description:
      'Every curriculum is authored and moderated by practicing clinical department leads, principal investigators, and specialty educators.',
  },
  {
    index: '02',
    title: 'Industry-Relevant Knowledge',
    description:
      'Syllabi are updated semi-annually to reflect current international clinical guidelines, diagnostic technologies, and therapeutic protocols.',
  },
  {
    index: '03',
    title: 'Flexible Online Learning',
    description:
      'Structured asynchronous modules paired with scheduled live case conferences designed around active hospital shifts and clinical schedules.',
  },
  {
    index: '04',
    title: 'Professional Development',
    description:
      'Competency-mapped fellowships and continuing education tracks built to support board recertification, subspecialty mastery, and leadership.',
  },
  {
    index: '05',
    title: 'Advanced Learning Resources',
    description:
      'High-definition surgical recordings, calibrated DICOM imaging libraries, interactive 3D anatomical models, and peer-reviewed reading dossiers.',
  },
  {
    index: '06',
    title: 'International Learning Standards',
    description:
      'Academic rigor aligned with global medical education frameworks, structured assessment rubrics, and cross-border clinical perspectives.',
  },
];

export const LEARNING_PHASES: LearningPhase[] = [
  {
    id: 'case-briefing',
    step: '01',
    title: 'Diagnostic Case Briefing',
    duration: 'Asynchronous · 2–3 hrs/week',
    summary:
      'Each module opens with a curated clinical dossier—complete with anonymized imaging, laboratory panels, and differential decision points.',
    deliverable: 'Structured pre-seminar diagnostic formulation submitted prior to live review.',
  },
  {
    id: 'faculty-seminar',
    step: '02',
    title: 'Live Faculty Seminars',
    duration: 'Cohort Session · Weekly 90 min',
    summary:
      'Small-cohort colloquia moderated by specialty faculty to examine clinical reasoning, procedural trade-offs, and recent peer-reviewed evidence.',
    deliverable: 'Direct faculty critique and cross-disciplinary clinical consensus notes.',
  },
  {
    id: 'interactive-labs',
    step: '03',
    title: 'Interactive 3D & Imaging Labs',
    duration: 'Self-Paced Studio · Unlimited Access',
    summary:
      'Explore high-resolution anatomical reconstructions, waveform simulators, and pharmacotherapy calculators inside the VERTEX digital study environment.',
    deliverable: 'Completed procedural planning workbook and calibration benchmarks.',
  },
  {
    id: 'peer-assessment',
    step: '04',
    title: 'Peer-Reviewed Assessment',
    duration: 'Capstone · End of Track',
    summary:
      'Graduating practitioners present an applied clinical or research capstone reviewed against structured international competency rubrics.',
    deliverable: 'VERTEX Certificate of Completion & verified continuing education transcript.',
  },
];

export const SAMPLE_TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'The case-based structure respected my clinical schedule while demanding genuine diagnostic rigor. Moving from guideline memorization to live echocardiographic planning changed how our unit prepares structural heart cases.',
    name: 'Sample Participant A (Placeholder)',
    role: 'Attending Cardiologist · Cardiology Cohort',
    institution: 'Illustrative Regional Heart Center',
    program: 'VTX-MED 401',
  },
  {
    id: 't2',
    quote:
      'Rarely does an online medical program bridge laboratory validation and clinical pharmacy so clearly. The genomic assay workshops gave our hospital committee a practical template we adopted within two months.',
    name: 'Sample Participant B (Placeholder)',
    role: 'Clinical Pharmacist · Diagnostics Cohort',
    institution: 'Illustrative University Teaching Hospital',
    program: 'VTX-PHM 315',
  },
  {
    id: 't3',
    quote:
      'Having biostatistics, regulatory ethics, and operational governance taught in one cohesive fellowship made our transition to leading multicenter clinical studies significantly smoother.',
    name: 'Sample Participant C (Placeholder)',
    role: 'Nurse Director & Investigator · Research Cohort',
    institution: 'Illustrative Medical Research Network',
    program: 'VTX-RES 502',
  },
];
