import type { Language } from '../context/LanguageContext';

export interface JourneyMilestone {
  id: 'enrollment' | 'theoretical' | 'clinical' | 'certification';
  step: string;
  title: string;
  shortLabel: string;
  duration: string;
  summary: string;
  deliverable: string;
  checkpoints: string[];
}

export interface EditorialServiceRow {
  number: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  ctaLabel: string;
  href: string;
  visualType: 'calendar' | 'anatomical' | 'network' | 'pathway' | 'studio';
}

export const EDITORIAL_SERVICES: Record<Language, EditorialServiceRow[]> = {
  en: [
    {
      number: '01',
      category: 'MEDICAL PROGRAMS',
      title: 'Advance Your Medical Career',
      subtitle: 'Knowledge that moves you forward.',
      description:
        'Explore professionally designed educational programs developed to expand your medical knowledge and strengthen your clinical expertise.',
      features: [
        'Cohort-structured fellowships from 6 to 12 weeks',
        'Accredited CME & CE continuing credit pathways',
        'Semi-annually updated clinical guidelines',
        'Structured weekly diagnostic case milestones',
      ],
      ctaLabel: 'Explore Programs',
      href: '#programs',
      visualType: 'calendar',
    },
    {
      number: '02',
      category: 'SPECIALIZED EDUCATION',
      title: 'Master Your Specialty',
      subtitle: 'Focused learning. Deeper expertise.',
      description:
        'Discover specialized educational pathways across medicine, dentistry, pharmacy, nursing, and other healthcare disciplines.',
      features: [
        'Eight dedicated clinical & academic faculties',
        'Subspecialty surgical, diagnostic & therapeutic tracks',
        'Competency-mapped clinical decision frameworks',
        'Cross-disciplinary case integration',
      ],
      ctaLabel: 'Discover Specialties',
      href: '#specialties',
      visualType: 'anatomical',
    },
    {
      number: '03',
      category: 'EXPERT INSTRUCTORS',
      title: 'Learn From Experience',
      subtitle: 'Expertise behind every lesson.',
      description:
        'Connect with experienced medical educators and professionals who bring practical knowledge and academic excellence into every learning experience.',
      features: [
        'Moderated by practicing clinical department leads',
        'Live weekly case defense & peer colloquia',
        'Direct faculty critique on diagnostic reasoning',
        'International academic board standards',
      ],
      ctaLabel: 'Meet Our Instructors',
      href: '#instructors',
      visualType: 'network',
    },
    {
      number: '04',
      category: 'PROFESSIONAL DEVELOPMENT',
      title: 'Build Your Future',
      subtitle: 'Your next level starts here.',
      description:
        'Develop the knowledge, confidence, and professional skills needed to advance in today’s evolving healthcare environment.',
      features: [
        'Board recertification & subspecialty readiness',
        'Clinical leadership & hospital governance skills',
        'Evidence-based protocol implementation',
        'Verified continuing education transcripts',
      ],
      ctaLabel: 'Start Your Journey',
      href: '#contact',
      visualType: 'pathway',
    },
    {
      number: '05',
      category: 'ONLINE LEARNING EXPERIENCE',
      title: 'Education Without Limits',
      subtitle: 'Learn at your own pace.',
      description:
        'Experience flexible online learning through structured programs, educational resources, and interactive learning experiences.',
      features: [
        'Calibrated DICOM & imaging study dossiers',
        'Asynchronous lectures engineered for hospital shifts',
        'Interactive 3D anatomical & clinical modules',
        'Dedicated digital academic library access',
      ],
      ctaLabel: 'Explore Learning',
      href: '#resources',
      visualType: 'studio',
    },
  ],
  ar: [
    {
      number: '01',
      category: 'البرامج الطبية',
      title: 'ارتقِ بمسيرتك الطبية',
      subtitle: 'معرفة تدفعك نحو الأمام.',
      description:
        'استكشف برامج تعليمية مصممة باحترافية لتوسيع معرفتك الطبية وترسيخ كفاءتك السريرية وفق أحدث المعايير.',
      features: [
        'زمالات بنظام الدفعات تمتد من 6 إلى 12 أسبوعاً',
        'مسارات ساعات تعليم طبي مستمر معتمدة',
        'تحديث نصف سنوي وفق أحدث الإرشادات العالمية',
        'محطات أسبوعية منظمة لتحليل الحالات التشخيصية',
      ],
      ctaLabel: 'استكشف البرامج',
      href: '#programs',
      visualType: 'calendar',
    },
    {
      number: '02',
      category: 'التعليم التخصصي',
      title: 'أتقن تخصصك الدقيق',
      subtitle: 'تعلم مركّز. خبرة أعمق.',
      description:
        'تعرّف على مسارات تعليمية متخصصة عبر الطب البشري، وطب الأسنان، والصيدلة، والتمريض، والتخصصات الصحية المساندة.',
      features: [
        'ثماني كليات ومسارات أكاديمية متخصصة',
        'مسارات دقيقة في الجراحة والتشخيص والعلاج',
        'أطر اتخاذ القرار السريري المرتبط بالكفاءات',
        'تكامل الحالات عبر التخصصات الصحية المتعددة',
      ],
      ctaLabel: 'اكتشف التخصصات',
      href: '#specialties',
      visualType: 'anatomical',
    },
    {
      number: '03',
      category: 'نخبة المحاضرين',
      title: 'تعلّم من أصحاب الخبرة',
      subtitle: 'خبرة سريرية خلف كل درس.',
      description:
        'تواصل مع أساتذة واستشاريين ممارسين ينقلون الخبرة العملية والتميز الأكاديمي إلى كل تجربة تعليمية.',
      features: [
        'إشراف مباشر من رؤساء أقسام سريرية ممارسين',
        'حلقات نقاش أسبوعية حية للدفاع عن التشخيص',
        'توجيه علمي مباشر لتطوير الاستدلال السريري',
        'معايير مجالس علمية وأكاديمية دولية',
      ],
      ctaLabel: 'تعرّف على الهيئة التدريسية',
      href: '#instructors',
      visualType: 'network',
    },
    {
      number: '04',
      category: 'التطوير المهني',
      title: 'ابنِ مستقبلك المهني',
      subtitle: 'مرحلتك القادمة تبدأ هنا.',
      description:
        'طوّر المعرفة والثقة والمهارات المهنية اللازمة للتقدم في بيئة الرعاية الصحية المتسارعة اليوم.',
      features: [
        'الجاهزية للتخصصات الدقيقة وتجديد الاعتماد',
        'مهارات القيادة السريرية وحوكمة المستشفيات',
        'تطبيق البروتوكولات الطبية المبنية على البراهين',
        'سجلات معتمدة وموثقة للتعليم الطبي المستمر',
      ],
      ctaLabel: 'ابدأ رحلتك',
      href: '#contact',
      visualType: 'pathway',
    },
    {
      number: '05',
      category: 'تجربة التعلم الرقمية',
      title: 'تعليم بلا حدود',
      subtitle: 'تعلّم بالوتيرة التي تناسبك.',
      description:
        'اختبر مرونة التعليم الإلكتروني عبر برامج مهيكلة وموارد علمية متقدمة وتجارب تفاعلية حديثة.',
      features: [
        'ملفات دراسة تصوير طبي DICOM عالية المعايرة',
        'محاضرات غير متزامنة تراعي جدول المناوبات',
        'وحدات تشريحية وسريرية تفاعلية ثلاثية الأبعاد',
        'وصول دائم إلى المكتبة الأكاديمية الرقمية',
      ],
      ctaLabel: 'استكشف تجربة التعلم',
      href: '#resources',
      visualType: 'studio',
    },
  ],
};

export const JOURNEY_MILESTONES: Record<Language, JourneyMilestone[]> = {
  en: [
    {
      id: 'enrollment',
      step: '01',
      title: 'Enrollment',
      shortLabel: 'Enrollment',
      duration: 'Week 01 · Onboarding',
      summary:
        'Applicants verify clinical credentials, complete baseline diagnostic benchmarking, and receive personalized study schedules tailored to their specialty and hospital rota.',
      deliverable: 'Verified Cohort Seat & Personalized Clinical Learning Plan',
      checkpoints: [
        'Academic credential verification & specialty placement',
        'Digital imaging studio & resource library orientation',
        'Cohort faculty advisor introduction',
      ],
    },
    {
      id: 'theoretical',
      step: '02',
      title: 'Theoretical Phase',
      shortLabel: 'Theoretical Phase',
      duration: 'Weeks 02–05 · Foundations',
      summary:
        'Structured asynchronous dossiers, high-definition anatomical dissections, and peer-reviewed evidence syntheses establish deep conceptual command of current clinical guidelines.',
      deliverable: 'Annotated Diagnostic Dossiers & Evidence Review Briefs',
      checkpoints: [
        'Modular recorded masterclasses & reading dossiers',
        'Interactive 3D anatomical & physiological modeling',
        'Formative clinical reasoning checkpoints',
      ],
    },
    {
      id: 'clinical',
      step: '03',
      title: 'Clinical Rotation',
      shortLabel: 'Clinical Rotation',
      duration: 'Weeks 06–10 · Applied Practice',
      summary:
        'Practitioners transition into live faculty-moderated case conferences, virtual diagnostic rotations, and structured multidisciplinary treatment planning simulations.',
      deliverable: 'Live Case Defense & Multidisciplinary Treatment Plans',
      checkpoints: [
        'Weekly live specialty seminars with clinical chairs',
        'Anonymized DICOM imaging & surgical planning labs',
        'Peer-reviewed differential diagnosis workshops',
      ],
    },
    {
      id: 'certification',
      step: '04',
      title: 'Certification',
      shortLabel: 'Certification',
      duration: 'Weeks 11–12 · Capstone',
      summary:
        'Graduating fellows present an applied clinical capstone evaluated against international competency rubrics to earn accredited continuing medical education recognition.',
      deliverable: 'VERTEX Accredited Certificate & CME/CE Transcript',
      checkpoints: [
        'Final oral & written clinical competency evaluation',
        'Formal feedback dossier from program faculty',
        'Verified digital credential & continuing education transcript',
      ],
    },
  ],
  ar: [
    {
      id: 'enrollment',
      step: '01',
      title: 'التسجيل والقبول',
      shortLabel: 'التسجيل والقبول',
      duration: 'الأسبوع 01 · التهيئة الأكاديمية',
      summary:
        'يتحقق المتقدمون من المؤهلات السريرية، ويجتازون التقييم التشخيصي المبدئي، ويتسلمون خطة دراسية مرنة تتوافق مع جداول المناوبات والعمل السريري.',
      deliverable: 'تأكيد المقعد الأكاديمي وخطة التعلم السريري المخصصة',
      checkpoints: [
        'توثيق الشهادات الطبية وتحديد المسار التخصصي',
        'التعريف باستوديو التصوير الطبي والمكتبة الرقمية',
        'جلسة تمهيدية مع المرشد الأكاديمي للدفعة',
      ],
    },
    {
      id: 'theoretical',
      step: '02',
      title: 'المرحلة النظرية',
      shortLabel: 'المرحلة النظرية',
      duration: 'الأسابيع 02–05 · التأصيل العلمي',
      summary:
        'دراسة ملفات علمية محكّمة، ومحاضرات تشريحية عالية الدقة، ومراجعات بحثية محدثة لترسيخ الإلمام المنهجي بأحدث الأدلة الإرشادية الطبية العالمية.',
      deliverable: 'ملفات تحليل تشخيصي وموجزات مراجعة الأدلة السريرية',
      checkpoints: [
        'وحدات تعليمية مسجلة ومراجع علمية محكّمة',
        'نماذج تفاعلية ثلاثية الأبعاد للتشريح والوظائف الحيوية',
        'تقييمات مرحلية لقياس الاستدلال السريري',
      ],
    },
    {
      id: 'clinical',
      step: '03',
      title: 'التدريب السريري التطبيقي',
      shortLabel: 'التدريب السريري',
      duration: 'الأسابيع 06–10 · التطبيق العملي',
      summary:
        'ينتقل المتدربون إلى حلقات نقاش الحالات السريرية المباشرة مع الأساتذة، ومحاكاة التخطيط العلاجي متعدد التخصصات وتحليل الأشعة والفحوصات المخبرية.',
      deliverable: 'مناقشة الحالات المباشرة وخطط التدخل العلاجي المعتمدة',
      checkpoints: [
        'ندوات سريرية أسبوعية مباشرة مع رؤساء الأقسام',
        'معامل افتراضية لتحليل الأشعة والتخطيط الجراحي',
        'ورش عمل لمناقشة التشخيص التفريقي مع الزملاء',
      ],
    },
    {
      id: 'certification',
      step: '04',
      title: 'الاعتماد والشهادة',
      shortLabel: 'الاعتماد والشهادة',
      duration: 'الأسابيع 11–12 · التقييم النهائي',
      summary:
        'يقدّم الخريجون مشروع التخرج السريري للتقييم وفق معايير الكفاءة الدولية للحصول على شهادة VERTEX المعتمدة وسجل ساعات التعليم الطبي المستمر.',
      deliverable: 'شهادة VERTEX المعتمدة وسجل ساعات التعليم المستمر',
      checkpoints: [
        'التقييم النهائي الشفهي والتحريري للكفاءة السريرية',
        'تقرير تقييم تفصيلي من اللجنة العلمية للبرنامج',
        'إصدار الشهادة الرقمية الموثقة وسجل الساعات المعتمدة',
      ],
    },
  ],
};

export const UI_COPY = {
  en: {
    nav: {
      home: 'Home',
      aboutUs: 'About Us',
      courses: 'Educational Courses',
      webinars: 'Free Webinars',
      guidelines: 'Guidelines',
      evaluation: 'Evaluation',
      programs: 'Programs',
      specialties: 'Specialties',
      about: 'About',
      instructors: 'Instructors',
      resources: 'Resources',
      contact: 'Contact',
      applyNow: 'Apply Now',
      langSwitch: 'العربية',
      langAria: 'Switch website language to Arabic',
      themeToLight: 'Switch to light mode',
      themeToDark: 'Switch to dark mode',
    },
    hero: {
      kicker: 'International Medical Education Academy',
      headlineLine1: 'Beyond',
      headlineLine2: 'Medical',
      headlineLine3: 'Education.',
      subtitle:
        'An advanced medical learning destination bringing together expert educators, specialized programs, and innovative learning experiences to empower the next generation of healthcare professionals.',
      primaryCta: 'Explore Programs',
      secondaryCta: 'Discover VERTEX',
      specialtiesPreview: [
        'Medicine',
        'Dentistry',
        'Pharmacy',
        'Nursing',
        'Clinical Research',
        'Healthcare',
      ],
    },
    heroEmblem: {
      headerLabel: 'Official Institutional Crest',
      sealCode: 'EST · INTL',
      academyName: 'VERTEX International Academy',
      motto: 'Educate · Innovate · Excel',
    },
    orbitalShowcase: {
      kicker: 'Scientific Architecture · 3D Specimen',
      title: 'Interactive Molecular & Orbital Centerpiece.',
      description:
        'Our curriculum mirrors living biomedical systems—integrating structural molecular precision, cross-specialty synchronization, and continuous clinical calibration across every fellowship track.',
      specs: [
        {
          code: '01.',
          label: 'Helical Translational Core',
          detail: 'Represents foundational pathophysiology bridged directly to operative and diagnostic reasoning.',
        },
        {
          code: '02.',
          label: 'Concentric Calibration Orbits',
          detail: 'Three precision orbital planes reflecting theoretical mastery, clinical rotation, and board readiness.',
        },
        {
          code: '03.',
          label: 'Direct 3D Inspection',
          detail: 'Rotate the model freely or switch between Overview, Core, and Orbits camera views.',
        },
      ],
    },
    scene3d: {
      title: 'Scientific Orbital Centerpiece',
      hint: 'Drag to inspect',
      overview: 'Overview',
      helix: 'Core',
      gimbal: 'Orbits',
      pause: 'Pause',
      resume: 'Resume',
      reset: 'Reset',
    },
    services: {
      kicker: 'Institutional Architecture',
      title: 'Pillars of Clinical & Academic Excellence.',
    },
    about: {
      kicker: 'About VERTEX',
      title: 'An Independent Institution Built for Continuing Clinical Mastery.',
      caption:
        'Fig. 01 — Academic environment philosophy: calm architectural clarity supporting focused clinical scholarship.',
      p1: 'VERTEX was founded to bridge the widening gap between rapid biomedical discovery and everyday clinical decision-making. Operating as an international online academy, we convene senior specialists, diagnostic researchers, and healthcare executives to teach structured, subspecialty-level curricula.',
      p2: 'Rather than offering broad introductory summaries, our academy focuses on the critical analytical skills required in contemporary hospital wards, surgical suites, diagnostic laboratories, and clinical trial centers.',
      principles: [
        {
          index: '01.',
          title: 'Clinical Rigor Without Geographic Boundaries',
          text: 'Specialist medical education should not remain confined to a handful of tertiary university campuses. VERTEX brings structured diagnostic fellowships directly to practicing clinicians worldwide.',
        },
        {
          index: '02.',
          title: 'Translational Practice Over Passive Lectures',
          text: 'Each syllabus prioritizes real anonymized imaging, operative decision trees, and faculty-moderated case defense rather than static slide decks.',
        },
        {
          index: '03.',
          title: 'Interprofessional Academic Standards',
          text: 'Modern healthcare outcomes depend on alignment across physicians, dentists, pharmacists, nurses, laboratory scientists, and clinical leaders.',
        },
      ],
    },
    specialties: {
      kicker: 'Academic Faculties',
      title: 'Eight Core Medical & Healthcare Disciplines.',
      subtitle:
        'Select a faculty below to inspect its core clinical competencies, credit framework, and structured curriculum pathways.',
      dossierLabel: 'Faculty Dossier',
      competenciesLabel: 'Core Curriculum Competencies',
      activeTracks: 'Active Tracks',
      browse: 'Browse',
      programsUnit: 'Programs',
    },
    programs: {
      kicker: 'Academic Schools & Courses',
      title: 'Four Specialized Schools. Dedicated Clinical Courses.',
      subtitle:
        'Select any of the four VERTEX schools below to inspect its specialized division and dedicated courses.',
      coursesUnit: 'Courses',
      selectedSchoolLabel: 'Selected School',
      showingCourses: 'Showing dedicated courses in',
      filteredBy: 'Matched from faculty:',
      resetFilter: 'Clear faculty link',
      explore: 'Explore Course Syllabus',
      closeSyllabus: 'Close Syllabus',
      applyProgram: 'Apply for This Course',
      modulesTitle: 'Curriculum Modules',
      ledBy: 'Led by',
    },
    instructors: {
      kicker: 'Academic Faculty',
      title: 'Led by Practicing Clinical Chairs & Investigators.',
      notice:
        'Illustrative faculty structure — confirmed clinical chairs and verified academic biographies are published with each cohort syllabus prior to enrollment.',
      viewBio: 'View Academic Profile',
      hideBio: 'Hide Academic Profile',
    },
    whyVertex: {
      kicker: 'Why VERTEX',
      title: 'Designed Around Clinical Credibility, Precision, and Practitioner Schedules.',
      subtitle:
        'Every aspect of our academic platform—from diagnostic case curation to faculty feedback—is calibrated to the real demands of hospital practice and clinical investigation.',
    },
    learning: {
      kicker: 'Learning Experience',
      title: 'A Four-Stage Clinical Study Architecture.',
      subtitle:
        'Follow the structured student journey from initial enrollment through theoretical grounding, clinical rotation, and final certification.',
      caption:
        'Fig. 02 — High-resolution imaging dossier review and structured asynchronous case preparation.',
      progressionLabel: 'Student Journey Progression',
      stageOf: 'Stage',
      ofTotal: 'of',
      milestoneSuffix: 'Milestone Complete',
      prevBtn: 'Previous',
      nextBtn: 'Next Milestone',
      completed: 'Completed',
      current: 'Current Milestone',
      upcoming: 'Upcoming',
      overviewSuffix: 'OVERVIEW',
      deliverableLabel: 'Academic Deliverable',
      checkpointsLabel: 'Key Milestone Activities',
      completionLabel: 'Program Journey Progress',
    },
    testimonials: {
      kicker: 'Participant Perspectives',
      title: 'Built for Clinicians Who Demand Substance.',
      notice:
        'Illustrative sample perspectives demonstrating expected participant outcomes across clinical, laboratory, and research cohorts.',
    },
    contact: {
      kicker: 'Admissions & Academic Advising',
      title: 'Your Next Chapter in Medical Excellence Starts Here.',
      subtitle:
        'Whether you are evaluating a subspecialty fellowship for individual continuing development or coordinating cohort enrollment for a hospital department, our admissions team provides direct syllabus guidance.',
      exploreBtn: 'Explore Programs',
      applyBtn: 'Start Application',
      deskTitle: 'Academic Admissions Desk',
      hoursTitle: 'Cohort Advisory Hours',
      hoursText: 'Monday – Friday · 08:30 – 18:00 CET',
      formTitle: 'Request Program Prospectus',
      formSubtitle:
        'Receive upcoming cohort dates, credit accreditation details, and tuition schedules.',
      nameLabel: 'Full Name & Credentials',
      namePlaceholder: 'e.g., Dr. Elena Vance, MD',
      emailLabel: 'Institutional Email',
      emailPlaceholder: 'name@hospital.org',
      disciplineLabel: 'Primary Clinical Discipline',
      messageLabel: 'Academic Objectives (Optional)',
      messagePlaceholder:
        'Specify any programs, CME requirements, or departmental group inquiries.',
      submitBtn: 'Request Prospectus & Advising',
      receivedTitle: 'Inquiry Received',
      anotherBtn: 'Submit Another Inquiry',
      nameError: 'Please enter your full name.',
      emailError: 'Please provide a valid institutional or professional email address.',
    },
    footer: {
      description:
        'An international online medical education academy dedicated to clinical precision, evidence-based fellowships, and continuing healthcare development.',
      secretariat: 'Academic Secretariat · Geneva / London',
      academyHeading: 'Academy',
      programsHeading: 'Programs',
      dispatchHeading: 'Academic Dispatch',
      dispatchText:
        'Receive quarterly clinical briefings, cohort announcements, and faculty colloquia notices.',
      emailPlaceholder: 'Professional email',
      subscribedMsg: 'Subscribed to the VERTEX Academic Dispatch.',
      invalidEmail: 'Please enter a valid email address.',
      copyright: '© 2026 VERTEX Medical Education Academy. All rights reserved.',
      charter: 'Academic Charter',
      privacy: 'Privacy & Data Notice',
    },
    modal: {
      kicker: 'VERTEX Admissions',
      title: 'Cohort Enrollment Application',
      nameLabel: 'Applicant Name',
      namePlaceholder: 'Dr. / Prof. Full Name',
      emailLabel: 'Professional Email',
      emailPlaceholder: 'clinician@institution.org',
      facultyLabel: 'Clinical Faculty',
      appointmentLabel: 'Current Appointment',
      programLabel: 'Selected Program Track',
      cancelBtn: 'Cancel',
      submitBtn: 'Submit Application',
      loggedTitle: 'Application Logged',
      returnBtn: 'Return to VERTEX',
    },
    homeIdentity: {
      kicker: 'Institutional Identity & Purpose',
      title: 'Who We Are, What We Do, and Where Healthcare Education Leads.',
      whatWeDoTitle: 'What We Do',
      whatWeDoText:
        'We design and deliver structured online medical, laboratory quality, health informatics, and health economics training across specialized Schools, focused Short Courses, and open Free Webinars.',
      whoWeAreTitle: 'Who We Are',
      whoWeAreText:
        'VERTEX International Academy is an independent online medical and professional education academy uniting practicing clinical educators, laboratory quality specialists, health IT architects, and healthcare leaders.',
      missionTitle: 'Our Educational Mission',
      missionText:
        'To translate complex clinical standards, ISO quality workflows, diagnostic innovation, and health economics into clear, accessible, practitioner-ready online education.',
      visionTitle: 'Our Academic Vision',
      visionText:
        'To cultivate an international community of healthcare and laboratory professionals equipped with rigorous, up-to-date competencies that raise diagnostic reliability and patient care quality.',
      servicesTitle: 'Our Main Educational Services',
      servicesItems: [
        {
          code: '01',
          name: 'Four Official Specialized Schools',
          desc: 'Laboratory Medicine (5 divisions), Quality & Patient Safety, Healthcare Informatics & Digital Health, and Management, Leadership & Governance.',
          action: 'Explore Schools',
        },
        {
          code: '02',
          name: 'Modular Short Courses (4 Tracks)',
          desc: 'Focused training in Laboratory Science, Quality (ISO 15189, QC, PT, Verification), IT, and Health Economics.',
          action: 'Browse Short Courses',
        },
        {
          code: '03',
          name: 'Additional Educational Services',
          desc: 'Hands-on Workshops, Experts Free Webinars, Scientific Materials Library, and Accreditation Technical Support.',
          action: 'Open Services Hub',
        },
        {
          code: '04',
          name: 'Guidelines & Academic Evaluation',
          desc: 'Transparent student onboarding instructions, certificate policies, and continuous feedback channels.',
          action: 'Open Guidelines',
        },
      ],
    },
    aboutPage: {
      kicker: 'About VERTEX International Academy',
      title: 'Structured Medical & Laboratory Scholarship Engineered for Modern Practice.',
      lead: 'VERTEX connects evidence-based diagnostic science, quality management standards, health technology, and healthcare economics inside one cohesive online academic platform.',
      overviewHeading: 'Academy Overview',
      overviewP1:
        'VERTEX International Academy operates as a specialized online academy serving physicians, medical laboratory scientists, quality officers, healthcare IT practitioners, and hospital decision-makers.',
      overviewP2:
        'Rather than generic overview lectures, every curriculum is organized around real operational responsibilities—ranging from molecular genetics and ISO 15189 readiness to Laboratory Information Systems (LIS) and Health Technology Assessment.',
      missionHeading: 'Our Mission',
      missionBody:
        'To empower medical, laboratory, and healthcare professionals with applied, rigorously organized online education that closes the gap between international guidelines and everyday institutional execution.',
      visionHeading: 'Our Vision',
      visionBody:
        'To stand as a trusted international reference for specialized continuing medical and laboratory education where scientific rigor, operational quality, and educational clarity reinforce one another.',
      philosophyHeading: 'Educational Philosophy',
      philosophyPoints: [
        {
          index: '01',
          title: 'Practice-Anchored Curriculum',
          text: 'Every module pairs foundational theory with applied bench protocols, quality charts, architectural blueprints, or real decision models.',
        },
        {
          index: '02',
          title: 'Cross-Disciplinary Coherence',
          text: 'Modern diagnostics require alignment across laboratory science, quality assurance, health IT systems, and sustainable economics.',
        },
        {
          index: '03',
          title: 'Transparency & Continuous Evaluation',
          text: 'We publish clear registration guidelines, candidly label provisional elements, and continuously refine courses through structured student feedback.',
        },
      ],
      expertiseHeading: 'Our Expertise',
      expertiseAreas: [
        'Clinical Laboratory Sciences & Biosafety Facility Design',
        'ISO 15189 Quality Systems, Statistical QC, PT & Method Verification',
        'Healthcare & Laboratory Information Systems (ITI) & Analytics',
        'Health Economics, Hospital Costing & Value-Based Care Modeling',
      ],
      certificationHeading: 'Certification & Academic Affiliation Framework',
      certificationBody:
        'VERTEX maintains a flexible certification structure across its Schools and Short Courses. Official accreditation partnerships, external university endorsements, and final credit designations are displayed only once formally verified and approved.',
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      aboutUs: 'من نحن',
      courses: 'الدورات التعليمية',
      webinars: 'الندوات المجانية',
      guidelines: 'الإرشادات',
      evaluation: 'التقييم',
      programs: 'البرامج',
      specialties: 'التخصصات',
      about: 'عن الأكاديمية',
      instructors: 'الهيئة التدريسية',
      resources: 'تجربة التعلم',
      contact: 'تواصل معنا',
      applyNow: 'قدّم الآن',
      langSwitch: 'English',
      langAria: 'التبديل إلى اللغة الإنجليزية',
      themeToLight: 'التبديل إلى الوضع الفاتح',
      themeToDark: 'التبديل إلى الوضع الداكن',
    },
    hero: {
      kicker: 'أكاديمية دولية للتعليم الطبي المستمر',
      headlineLine1: 'ما وراء',
      headlineLine2: 'التعليم',
      headlineLine3: 'الطبي.',
      subtitle:
        'وجهة تعليمية طبية متقدمة تجمع نخبة المحاضرين، والبرامج المتخصصة، وتجارب التعلم المبتكرة لتمكين الجيل القادم من الكوادر الصحية.',
      primaryCta: 'استكشف البرامج',
      secondaryCta: 'تعرّف على VERTEX',
      specialtiesPreview: [
        'الطب البشري',
        'طب الأسنان',
        'الصيدلة',
        'التمريض',
        'الأبحاث السريرية',
        'الإدارة الصحية',
      ],
    },
    heroEmblem: {
      headerLabel: 'الشعار المؤسسي الرسمي',
      sealCode: 'أكاديمية دولية',
      academyName: 'أكاديمية VERTEX الدولية',
      motto: 'تعليم · ابتكار · تميّز',
    },
    orbitalShowcase: {
      kicker: 'البنية العلمية · نموذج ثلاثي الأبعاد',
      title: 'النموذج العلمي المداري التفاعلي.',
      description:
        'يعكس هذا النموذج ثلاثي الأبعاد فلسفة مناهجنا الطبية: نواة علمية متماسكة محاطة بمدارات دقيقة ترمز إلى التكامل بين التأصيل النظري والممارسة السريرية والبحث المتقدم.',
      specs: [
        {
          code: '01.',
          label: 'النواة الجزيئية المتكاملة',
          detail: 'تمثل ربط العلوم الطبية الأساسية باتخاذ القرار التشخيصي والجراحي الدقيق.',
        },
        {
          code: '02.',
          label: 'المدارات العلمية متحدة المركز',
          detail: 'ثلاثة مسارات مترابطة تعكس المرحلة النظرية والتدريب السريري والاعتماد الدولي.',
        },
        {
          code: '03.',
          label: 'معاينة تفاعلية مباشرة',
          detail: 'اسحب لتدوير النموذج أو بدّل بين زوايا العرض: نظرة عامة، النواة، والمدارات.',
        },
      ],
    },
    scene3d: {
      title: 'النموذج العلمي المداري',
      hint: 'اسحب للاستكشاف',
      overview: 'نظرة عامة',
      helix: 'النواة',
      gimbal: 'المدارات',
      pause: 'إيقاف',
      resume: 'استئناف',
      reset: 'إعادة ضبط',
    },
    services: {
      kicker: 'الهيكل الأكاديمي',
      title: 'ركائز التميز السريري والأكاديمي.',
    },
    about: {
      kicker: 'عن VERTEX',
      title: 'مؤسسة أكاديمية مستقلة مكرسة للإتقان السريري المستمر.',
      caption:
        'شكل 01 — فلسفة البيئة الأكاديمية: وضوح معماري هادئ يدعم البحث السريري المركّز.',
      p1: 'تأسست VERTEX لسد الفجوة المتسارعة بين الاكتشافات الطبية الحيوية الحديثة واتخاذ القرار السريري اليومي. نعمل كأكاديمية دولية عبر الإنترنت تجمع نخبة الاستشاريين والباحثين ومديري النظم الصحية لتقديم مناهج تخصصية دقيقة.',
      p2: 'بدلاً من الاكتفاء بالملخصات التمهيدية العامة، تركز برامجنا على المهارات التحليلية الدقيقة المطلوبة في أقسام المستشفيات وغرف العمليات ومختبرات التشخيص ومراكز الأبحاث السريرية.',
      principles: [
        {
          index: '01.',
          title: 'صرامة سريرية تتجاوز الحدود الجغرافية',
          text: 'ينبغي ألا يظل التعليم الطبي المتخصص حكراً على عدد محدود من الجامعات؛ لذا تنقل VERTEX الزمالات التشخيصية مباشرة إلى الممارسين حول العالم.',
        },
        {
          index: '02.',
          title: 'التطبيق العملي بدلاً من التلقين النظري',
          text: 'يرتكز كل منهج على صور أشعة حقيقية مجهولة الهوية، وشجرات قرار جراحي، ومناقشة الحالات تحت إشراف مباشر من أعضاء هيئة التدريس.',
        },
        {
          index: '03.',
          title: 'معايير أكاديمية عابرة للتخصصات',
          text: 'تعتمد جودة الرعاية الصحية الحديثة على التكامل بين الأطباء، وأطباء الأسنان، والصيادلة، والتمريض، وعلماء المختبرات، والقيادات الصحية.',
        },
      ],
    },
    specialties: {
      kicker: 'الكليات والمسارات الأكاديمية',
      title: 'ثمانية تخصصات طبية وصحية رئيسية.',
      subtitle:
        'اختر أحد التخصصات أدناه لاستعراض الكفاءات السريرية، ونظام الساعات المعتمدة، والمسارات التعليمية المتاحة.',
      dossierLabel: 'ملف التخصص',
      competenciesLabel: 'الكفاءات الأساسية في المنهج',
      activeTracks: 'مسارات نشطة',
      browse: 'استعرض برامج',
      programsUnit: 'برامج',
    },
    programs: {
      kicker: 'المدارس الأكاديمية والكورسات',
      title: 'أربع مدارس متخصصة. كورسات طبية مخصصة لكل مدرسة.',
      subtitle:
        'اختر أي مدرسة من المدارس الأربع أدناه لاستعراض قسمها الأكاديمي والكورسات التدريبية الخاصة بها.',
      coursesUnit: 'كورسات',
      selectedSchoolLabel: 'المدرسة المختارة',
      showingCourses: 'عرض الكورسات المتخصصة داخل',
      filteredBy: 'مرتبطة بالتخصص:',
      resetFilter: 'مسح التحديد',
      explore: 'استكشف محتوى الكورس',
      closeSyllabus: 'إغلاق الخطة',
      applyProgram: 'التقديم على هذا الكورس',
      modulesTitle: 'الوحدات الدراسية في المنهج',
      ledBy: 'بإشراف',
    },
    instructors: {
      kicker: 'الهيئة التدريسية',
      title: 'بقيادة رؤساء أقسام سريرية وباحثين ممارسين.',
      notice:
        'هيكل تعريفي استرشادي لأعضاء هيئة التدريس — تُنشر الأسماء والسير الأكاديمية المعتمدة مع الخطة التفصيلية لكل دفعة قبل بدء التسجيل.',
      viewBio: 'عرض السيرة الأكاديمية',
      hideBio: 'إخفاء السيرة الأكاديمية',
    },
    whyVertex: {
      kicker: 'لماذا VERTEX',
      title: 'مصممة حول المصداقية السريرية والدقة ومرونة جداول الممارسين.',
      subtitle:
        'تمت معايرة كل عنصر في منصتنا الأكاديمية — من إعداد الحالات التشخيصية إلى التوجيه المباشر — ليناسب واقع العمل في المستشفيات والمراكز البحثية.',
    },
    learning: {
      kicker: 'تجربة التعلم',
      title: 'بنية دراسية سريرية من أربع مراحل متكاملة.',
      subtitle:
        'تابع رحلة المتدرب النموذجية من مرحلة التسجيل والقبول مروراً بالتأصيل النظري والتدريب السريري وحتى نيل الاعتماد النهائي.',
      caption:
        'شكل 02 — مراجعة ملفات التصوير الطبي عالي الدقة والتحضير المنهجي للحالات السريرية.',
      progressionLabel: 'مسار تقدم المتدرب في البرنامج',
      stageOf: 'المرحلة',
      ofTotal: 'من',
      milestoneSuffix: 'من مراحل المسار',
      prevBtn: 'السابق',
      nextBtn: 'المرحلة التالية',
      completed: 'مكتملة',
      current: 'المرحلة الحالية',
      upcoming: 'قادمة',
      overviewSuffix: 'نظرة تفصيلية',
      deliverableLabel: 'المخرج الأكاديمي المطلوب',
      checkpointsLabel: 'أبرز الأنشطة والمحطات',
      completionLabel: 'نسبة التقدم في المسار',
    },
    testimonials: {
      kicker: 'آراء المشاركين',
      title: 'مصممة للممارسين الباحثين عن العمق العلمي.',
      notice:
        'نماذج استرشادية توضح النتائج المتوقعة لتجربة المشاركين عبر المسارات السريرية والمخبرية والبحثية.',
    },
    contact: {
      kicker: 'القبول والإرشاد الأكاديمي',
      title: 'فصلك القادم في التميز الطبي يبدأ من هنا.',
      subtitle:
        'سواء كنت تقيّم زمالة تخصصية لتطويرك المهني الفردي أو تنسّق التحاق فريق طبي من مستشفى، يقدم مستشارونا الأكاديميون توجيهاً مباشراً حول الخطط الدراسية.',
      exploreBtn: 'استكشف البرامج',
      applyBtn: 'ابدأ طلب الالتحاق',
      deskTitle: 'مكتب القبول الأكاديمي',
      hoursTitle: 'ساعات الإرشاد الأكاديمي',
      hoursText: 'الإثنين – الجمعة · 08:30 – 18:00 بتوقيت وسط أوروبا',
      formTitle: 'طلب الدليل التفصيلي للبرامج',
      formSubtitle: 'احصل على مواعيد الدفعات القادمة، وتفاصيل الساعات المعتمدة، والرسوم.',
      nameLabel: 'الاسم الكامل واللقب العلمي',
      namePlaceholder: 'مثال: د. سارة المنصور',
      emailLabel: 'البريد الإلكتروني المؤسسي',
      emailPlaceholder: 'name@hospital.org',
      disciplineLabel: 'التخصص الطبي الرئيسي',
      messageLabel: 'الأهداف الأكاديمية (اختياري)',
      messagePlaceholder: 'اذكر البرامج المطلوبة أو متطلبات الساعات المعتمدة أو استفسارات المجموعات.',
      submitBtn: 'إرسال طلب الدليل والاستشارة',
      receivedTitle: 'تم استلام طلبك بنجاح',
      anotherBtn: 'إرسال استفسار آخر',
      nameError: 'يرجى إدخال الاسم الكامل.',
      emailError: 'يرجى إدخال بريد إلكتروني مهني صحيح.',
    },
    footer: {
      description:
        'أكاديمية دولية للتعليم الطبي عبر الإنترنت تكرّس جهودها للدقة السريرية، والزمالات المبنية على البراهين، والتطوير الصحي المستمر.',
      secretariat: 'الأمانة الأكاديمية · جنيف / لندن',
      academyHeading: 'الأكاديمية',
      programsHeading: 'البرامج',
      dispatchHeading: 'النشرة الأكاديمية',
      dispatchText: 'اشترك لتصلك الموجزات السريرية الفصلية ومواعيد فتح التسجيل للدفعات الجديدة.',
      emailPlaceholder: 'البريد الإلكتروني المهني',
      subscribedMsg: 'تم الاشتراك بنجاح في النشرة الأكاديمية لـ VERTEX.',
      invalidEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
      copyright: '© 2026 أكاديمية VERTEX للتعليم الطبي. جميع الحقوق محفوظة.',
      charter: 'الميثاق الأكاديمي',
      privacy: 'سياسة الخصوصية والبيانات',
    },
    modal: {
      kicker: 'القبول والتسجيل — VERTEX',
      title: 'طلب الالتحاق بالدفعة الأكاديمية',
      nameLabel: 'اسم المتقدم',
      namePlaceholder: 'د. / أ.د. الاسم الكامل',
      emailLabel: 'البريد الإلكتروني المهني',
      emailPlaceholder: 'clinician@institution.org',
      facultyLabel: 'التخصص السريري',
      appointmentLabel: 'المسمى الوظيفي الحالي',
      programLabel: 'البرنامج المختار',
      cancelBtn: 'إلغاء',
      submitBtn: 'تقديم الطلب',
      loggedTitle: 'تم تسجيل الطلب',
      returnBtn: 'العودة إلى VERTEX',
    },
    homeIdentity: {
      kicker: 'الهوية المؤسسية والرسالة الأكاديمية',
      title: 'من نحن، وماذا نقدم، وأين تتجه منظومتنا التعليمية.',
      whatWeDoTitle: 'ماذا نقدم',
      whatWeDoText:
        'نصمم ونقدم تعليماً طبياً ومهنياً منظماً عبر الإنترنت في علوم المختبرات، وإدارة الجودة، والمعلوماتية الصحية، واقتصاديات الصحة من خلال المدارس المتخصصة، والدورات القصيرة، والندوات المجانية.',
      whoWeAreTitle: 'من نحن',
      whoWeAreText:
        'أكاديمية VERTEX الدولية مؤسسة تعليمية مستقلة عبر الإنترنت تجمع خبراء التعليم الطبي، وأخصائيي جودة المختبرات، ومهندسي التقنية الصحية، والقيادات الصحية.',
      missionTitle: 'رسالتنا التعليمية',
      missionText:
        'تحويل المعايير السريرية الدقيقة، ونظم الجودة ISO، والابتكار التشخيصي، واقتصاديات الصحة إلى مناهج تطبيقية واضحة وميسّرة للممارسين.',
      visionTitle: 'رؤيتنا الأكاديمية',
      visionText:
        'بناء مجتمع دولي من الكوادر الصحية والمخبرية المزوّدة بكفاءات علمية محدثة ترفع موثوقية التشخيص وجودة الرعاية الصحية.',
      servicesTitle: 'خدماتنا التعليمية الرئيسية',
      servicesItems: [
        {
          code: '01',
          name: 'المدارس الأكاديمية الأربع المستقلة',
          desc: 'الطب المخبري (5 أقسام)، الجودة وسلامة المرضى والاعتماد، المعلوماتية الصحية والصحة الرقمية، والإدارة والقيادة والحوكمة.',
          action: 'استكشف المدارس',
        },
        {
          code: '02',
          name: 'الدورات القصيرة المركّزة (4 مسارات)',
          desc: 'مسارات المختبرات، والجودة (ISO 15189, QC, PT, التحقق)، وتقنية المعلومات، واقتصاديات الصحة.',
          action: 'تصفح الدورات القصيرة',
        },
        {
          code: '03',
          name: 'الخدمات التعليمية الإضافية',
          desc: 'ورش العمل التطبيقية، ندوات الخبراء المجانية، المكتبة والأدلة العلمية، والدعم الفني للاعتماد.',
          action: 'فتح بوابة الخدمات',
        },
        {
          code: '04',
          name: 'الإرشادات ومنظومة التقييم',
          desc: 'دليل واضح لتعليمات التسجيل والدراسة والشهادات وقنوات تقييم التجربة التعليمية.',
          action: 'فتح الإرشادات',
        },
      ],
    },
    aboutPage: {
      kicker: 'عن أكاديمية VERTEX الدولية',
      title: 'منظومة تعليمية طبية ومخبرية مصممة لمتطلبات الممارسة المعاصرة.',
      lead: 'تجمع VERTEX بين العلوم التشخيصية المبنية على الأدلة، ومعايير الجودة، وتقنية المعلومات الصحية، واقتصاديات الصحة ضمن منصة أكاديمية واحدة متماسكة.',
      overviewHeading: 'نبذة عن الأكاديمية',
      overviewP1:
        'تعمل أكاديمية VERTEX الدولية كمنصة تعليمية متخصصة عبر الإنترنت تخدم الأطباء، وأخصائيي المختبرات الطبية، ومسؤولي الجودة، وكوادر تقنية المعلومات الصحية، وصناع القرار في المستشفيات.',
      overviewP2:
        'بدلاً من المحاضرات التمهيدية العامة، يُبنى كل منهج حول المهام التشغيلية الفعلية: من الوراثة الجزيئية ومعيار ISO 15189 إلى أنظمة معلومات المختبرات وتقييم التكنولوجيا الصحية.',
      missionHeading: 'رسالتنا',
      missionBody:
        'تمكين الكوادر الطبية والمخبرية والصحية عبر تعليم إلكتروني تطبيقي منظم يردم الفجوة بين الإرشادات الدولية والتنفيذ اليومي داخل المؤسسات.',
      visionHeading: 'رؤيتنا',
      visionBody:
        'أن نكون مرجعاً دولياً موثوقاً في التعليم الطبي والمخبري المستمر حيث تتكامل الصرامة العلمية وجودة التشغيل ووضوح التجربة التعليمية.',
      philosophyHeading: 'فلسفتنا التعليمية',
      philosophyPoints: [
        {
          index: '01',
          title: 'مناهج مرتبطة بواقع الممارسة',
          text: 'تمزج كل وحدة بين التأصيل العلمي وبروتوكولات المختبر ومخططات ضبط الجودة ونماذج اتخاذ القرار.',
        },
        {
          index: '02',
          title: 'تكامل بين التخصصات',
          text: 'يتطلب التشخيص الحديث تناغماً بين علوم المختبرات، وضمان الجودة، والأنظمة الرقمية، والاستدامة الاقتصادية.',
        },
        {
          index: '03',
          title: 'الشفافية والتقييم المستمر',
          text: 'نلتزم بنشر إرشادات واضحة، وتمييز أي مسميات قيد التأكيد بوضوح، وتطوير الدورات باستمرار استناداً إلى تقييمات المتدربين.',
        },
      ],
      expertiseHeading: 'مجالات خبرتنا',
      expertiseAreas: [
        'علوم المختبرات السريرية وتصميم المنشآت والسلامة الحيوية',
        'نظم الجودة ISO 15189 وضبط الجودة واختبارات الكفاءة والتحقق من الطرق',
        'أنظمة المعلومات الصحية والمخبرية (ITI) وتحليلات البيانات',
        'اقتصاديات الصحة وتسعير الخدمات وتقييم التكنولوجيا الصحية',
      ],
      certificationHeading: 'إطار الشهادات والارتباطات الأكاديمية',
      certificationBody:
        'تعتمد VERTEX إطاراً مرناً للشهادات عبر المدارس والدورات القصيرة، وتُعرض الشراكات الجامعية أو الاعتمادات الخارجية الرسمية فقط بعد توثيقها واعتمادها رسمياً.',
    },
  },
} as const;

export const SPECIALTIES_AR: Record<
  string,
  { name: string; summary: string; competencies: string[]; creditRange: string }
> = {
  medicine: {
    name: 'الطب البشري',
    summary:
      'الطب الباطني المتقدم، وتصوير القلب والأوعية الدموية، والاستدلال التشخيصي المبني على البراهين للأطباء الممارسين والزملاء.',
    competencies: [
      'تخطيط صدى القلب متعدد الأبعاد والديناميكا الدموية',
      'إدارة الحالات المرضية المركبة والمتعددة',
      'خوارزميات التشخيص السريري الدقيق',
    ],
    creditRange: '24–48 ساعة معتمدة',
  },
  dentistry: {
    name: 'طب الأسنان',
    summary:
      'زراعة الأسنان المجهرية، وميكانيكا التعويضات السنية، وتخطيط إعادة بناء الوجه والفكين رقمياً بإشراف مختصين.',
    competencies: [
      'غرس الزرعات الموجّهة بالجراحة المجهرية',
      'التخطيط ثلاثي الأبعاد عبر الأشعة المقطعية CBCT',
      'بروتوكولات إعادة تأهيل الإطباق الفكي',
    ],
    creditRange: '18–36 ساعة معتمدة',
  },
  pharmacy: {
    name: 'الصيدلة السريرية',
    summary:
      'علم الصيدلة الجيني، وترشيد استخدام المضادات الحيوية، ومراقبة مستويات الأدوية العلاجية في الرعاية الحادة.',
    competencies: [
      'معايرة الجرعات الدوائية وفق البصمة الوراثية',
      'استراتيجيات العلاجات البيولوجية والأورام',
      'حوكمة المضادات الحيوية داخل المستشفيات',
    ],
    creditRange: '20–32 ساعة معتمدة',
  },
  nursing: {
    name: 'التمريض المتقدم',
    summary:
      'قيادة وحدات العناية المركزة، والتقييم السريري المتقدم، وأنظمة سلامة المرضى في غرف العمليات.',
    competencies: [
      'مراقبة الدورة الدموية وأجهزة التنفس بالعناية الحرجة',
      'الفرز المتقدم والحوكمة السريرية التمريضية',
      'تنسيق الرعاية الصحية متعددة التخصصات',
    ],
    creditRange: '20–40 ساعة معتمدة',
  },
  laboratory: {
    name: 'علوم المختبرات الطبية',
    summary:
      'التشخيص الجزيئي، والتحقق من اختبارات التسلسل الجيني الحديث، وضمان جودة تحاليل أمراض الدم.',
    competencies: [
      'التحقق من دقة الفحوصات ومعايير ISO 15189',
      'تفسير نتائج التدفق الخلوي السريري',
      'مؤشرات الأورام الحيوية والتشخيص الجزيئي',
    ],
    creditRange: '18–30 ساعة معتمدة',
  },
  physiotherapy: {
    name: 'العلاج الطبيعي والتأهيل',
    summary:
      'إعادة التأهيل العصبي العضلي، والميكانيكا الحيوية للعظام، واستعادة الوظائف الحركية بعد العمليات الجراحية.',
    competencies: [
      'التدرج التأهيلي بعد جراحات العظام والمفاصل',
      'المرونة العصبية وتحليل ميكانيكا المشي',
      'بروتوكولات التأهيل القلبي والرئوي',
    ],
    creditRange: '16–28 ساعة معتمدة',
  },
  management: {
    name: 'إدارة الرعاية الصحية',
    summary:
      'هندسة تشغيل المستشفيات، واعتماد الجودة السريرية، واقتصاديات الصحة القائمة على القيمة للمديرين الطبيين.',
    competencies: [
      'تصميم المسارات السريرية ونمذجة الطاقة الاستيعابية',
      'حوكمة الاعتماد الطبي الدولي',
      'تكامل البنية التحتية للتحول الصحي الرقمي',
    ],
    creditRange: '24–42 ساعة تنفيذية',
  },
  research: {
    name: 'الأبحاث السريرية',
    summary:
      'منهجية التجارب السريرية العشوائية، والإحصاء الحيوي، وأخلاقيات البحث التنظيمي، وإعداد الأبحاث للنشر العلمي.',
    competencies: [
      'تصميم بروتوكولات التجارب السريرية التكيفية',
      'النمذجة الإحصائية الحيوية وتحليل البقاء',
      'معايير الممارسة السريرية الجيدة ICH-GCP',
    ],
    creditRange: '24–40 ساعة بحثية',
  },
};

export const SCHOOLS_AR: Record<
  string,
  { name: string; shortTitle: string; deanTitle: string; focus: string; summary: string }
> = {
  'school-medicine': {
    name: 'كلية الطب السريري والجراحة',
    shortTitle: 'الطب السريري والجراحة',
    deanTitle: 'قسم أمراض القلب والرعاية الحرجة والجراحة المجهرية',
    focus: 'تصوير القلب · العناية المركزة · الجراحة المجهرية',
    summary:
      'تختص بالطب الباطني المتقدم، وتشخيص أمراض القلب الهيكلية، وإدارة أجهزة التنفس والديناميكا الدموية في العناية الحرجة، والتشريح الجراحي المجهري.',
  },
  'school-dentistry': {
    name: 'كلية طب الأسنان وعلوم الفم',
    shortTitle: 'طب الأسنان وعلوم الفم',
    deanTitle: 'قسم زراعة الأسنان والتركيبات وعلاج الجذور المجهري',
    focus: 'زراعة CBCT · إطباق الفكين · جراحة الجذور المجهرية',
    summary:
      'تركز على التخطيط الجراحي الرقمي للوجه والفكين، وميكانيكا التركيبات السنية الكاملة، وعلاج الجذور المجهري عالي التكبير.',
  },
  'school-diagnostics': {
    name: 'كلية الصيدلة والعلوم التشخيصية',
    shortTitle: 'الصيدلة والعلوم التشخيصية',
    deanTitle: 'قسم علم الأمراض الجزيئي والصيدلة الجينية والترشيد الدوائي',
    focus: 'التشخيص الجزيئي · الصيدلة الجينية · المضادات الحيوية',
    summary:
      'تربط بين فحوصات المختبرات الجزيئية ومعايير الجودة وبين معايرة الأدوية وفق البصمة الوراثية وترشيد المضادات الحيوية بالمستشفيات.',
  },
  'school-leadership': {
    name: 'كلية التمريض والتأهيل والقيادة الصحية',
    shortTitle: 'التمريض والتأهيل والقيادة',
    deanTitle: 'قسم التمريض المتقدم والميكانيكا الحيوية وحوكمة الأبحاث',
    focus: 'تمريض الرعاية الحادة · التأهيل العصبي · التجارب السريرية',
    summary:
      'تؤهل القيادات التمريضية وأخصائيي التأهيل الحركي والباحثين السريريين في نظم سلامة المرضى والتجارب السريرية وحوكمة المستشفيات.',
  },
};

export const PROGRAMS_AR: Record<
  string,
  {
    title: string;
    category: string;
    instructor: string;
    duration: string;
    level: string;
    credits: string;
    format: string;
    description: string;
  }
> = {
  'cardiovascular-imaging': {
    title: 'تصوير القلب المتقدم وتشخيص أمراض القلب الهيكلية',
    category: 'السريرية والجراحية',
    instructor: 'أ.د. [اسم تعريفي — رئيس قسم أمراض القلب]',
    duration: '12 أسبوعاً',
    level: 'مسار الزمالة',
    credits: '36 ساعة تعليم طبي مستمر',
    format: 'مؤتمرات حالات حية + معمل إيكو ثلاثي الأبعاد',
    description:
      'يدمج بين تخطيط صدى القلب عبر المريء ثلاثي الأبعاد، وتوصيف الأنسجة بالرنين المغناطيسي، وتخطيط تدخلات الصمامات.',
  },
  'critical-care-hemodynamics': {
    title: 'الديناميكا الدموية للعناية المركزة وإتقان التنفس الصناعي',
    category: 'السريرية والجراحية',
    instructor: 'د. [اسم تعريفي — مدير العناية الحرجة]',
    duration: '10 أسابيع',
    level: 'زمالة متقدمة',
    credits: '32 ساعة تعليم طبي مستمر',
    format: 'محاكاة المنحنيات + جولات حالات العناية المركزة',
    description:
      'يغطي التزامن المتقدم مع أجهزة التنفس الصناعي، وتنميط الصدمة بالموجات فوق الصوتية، ودعم الأعضاء الحرجة.',
  },
  'microsurgical-anatomy': {
    title: 'التشريح الجراحي المجهري الدقيق وتقنيات الوجه والفكين',
    category: 'السريرية والجراحية',
    instructor: 'د. [اسم تعريفي — استشاري الجراحة المجهرية]',
    duration: '10 أسابيع',
    level: 'شهادة متقدمة',
    credits: '30 ساعة معتمدة',
    format: 'تشريح مرئي عالي التكبير + إشراف مباشر',
    description:
      'إتقان تشريحي ممنهج للممرات الجراحية الدقيقة وإعادة البناء المجهري للأوعية والأعصاب.',
  },
  'guided-implantology': {
    title: 'زراعة الأسنان المجهرية الموجّهة والتخطيط ثلاثي الأبعاد CBCT',
    category: 'السريرية والجراحية',
    instructor: 'د. [اسم تعريفي — رئيس قسم زراعة الأسنان]',
    duration: '10 أسابيع',
    level: 'شهادة تخصصية',
    credits: '30 ساعة معتمدة',
    format: 'معامل التخطيط الرقمي CBCT + مراجعة جراحية حية',
    description:
      'يدرّس الغرس الرقمي الموجّه للزرعات، وتطعيم العظام، والحفاظ المجهري على الأنسجة الرخوة المحيطة بالزرعات.',
  },
  'prosthodontic-biomechanics': {
    title: 'ميكانيكا التركيبات السنية الكاملة وإعادة تأهيل الإطباق',
    category: 'السريرية والجراحية',
    instructor: 'أ.د. [اسم تعريفي — رئيس قسم الاستعاضة السنية]',
    duration: '8 أسابيع',
    level: 'مسار متقدم',
    credits: '24 ساعة معتمدة',
    format: 'تخطيط الإطباق الرقمي + مناقشة الحالات',
    description:
      'يركز على استعادة البعد العمودي، والتصوير الفوتوغرامتري داخل الفم، وتوزيع الإجهاد في التركيبات الكاملة.',
  },
  'endodontic-microsurgery': {
    title: 'جراحة الجذور المجهرية وتطبيقات المواد الحيوية التجميلية',
    category: 'السريرية والجراحية',
    instructor: 'د. [اسم تعريفي — استشاري علاج الجذور]',
    duration: '6 أسابيع',
    level: 'دبلوم للممارسين',
    credits: '18 ساعة معتمدة',
    format: 'مختبرات مجهرية مسجلة + ندوات حالات',
    description:
      'يغطي إعادة المعالجة تحت المجهر الجراحي، والسد الحيوي بسيليكات الكالسيوم، واستئصال الذروة المجهري.',
  },
  'molecular-diagnostics': {
    title: 'التشخيص الجزيئي السريري وعلم الأمراض التطبيقي',
    category: 'التشخيص والمختبرات',
    instructor: 'أ.د. [اسم تعريفي — مدير علم الأمراض الجزيئي]',
    duration: '8 أسابيع',
    level: 'دبلوم تخصصي',
    credits: '24 ساعة معتمدة',
    format: 'مجهر افتراضي + معامل تصميم الفحوصات',
    description:
      'يربط بين تقنيات التسلسل الجيني الحديث، وتحليل الخزعات السائلة، ومعايير ضبط الجودة المخبرية ISO 15189.',
  },
  'clinical-pharmacogenomics': {
    title: 'علم الصيدلة الجيني السريري والعلاجات الدقيقة',
    category: 'التشخيص والمختبرات',
    instructor: 'د. [اسم تعريفي — استشاري الصيدلة السريرية]',
    duration: '8 أسابيع',
    level: 'شهادة متقدمة',
    credits: '24 ساعة معتمدة',
    format: 'محاكاة الجرعات + حلقات استشارية سريرية',
    description:
      'تطبيق إرشادات CPIC وتحليل تعدد الأشكال الجينية ومراقبة مستويات الأدوية في الفئات المرضية عالية الخطورة.',
  },
  'antimicrobial-stewardship': {
    title: 'حوكمة المضادات الحيوية بالمستشفيات والعلاج الدوائي الحرج',
    category: 'التشخيص والمختبرات',
    instructor: 'د. [اسم تعريفي — رئيس صيدلة الأمراض المعدية]',
    duration: '8 أسابيع',
    level: 'مسار سريري',
    credits: '22 ساعة معتمدة',
    format: 'حاسبات الحركية الدوائية + مجالس المقاومة الميكروبية',
    description:
      'يؤهل صيادلة المستشفيات ومديري المختبرات لتوظيف التشخيص السريع ومعايرة المضادات الحيوية في العناية الحرجة.',
  },
  'neuromuscular-rehab': {
    title: 'الميكانيكا الحيوية التطبيقية وإعادة التأهيل العصبي العضلي',
    category: 'السريرية والجراحية',
    instructor: 'د. [اسم تعريفي — رئيس علوم التأهيل]',
    duration: '6 أسابيع',
    level: 'مسار الممارسين',
    credits: '18 ساعة معتمدة',
    format: 'تحليل الحركة الكينماتيكي + عيادات الحالات',
    description:
      'التقييم الحركي القائم على الأدلة، وبروتوكولات التعافي بعد استبدال المفاصل وإعادة التأهيل العصبي الحركي.',
  },
  'acute-nursing-governance': {
    title: 'تمريض الرعاية الحادة المتقدم وأنظمة السلامة الجراحية',
    category: 'القيادة والأبحاث',
    instructor: 'د. [اسم تعريفي — قائدة تعليم التمريض]',
    duration: '8 أسابيع',
    level: 'مسار تخصصي',
    credits: '26 ساعة معتمدة',
    format: 'مختبرات الفرز السريري + محاكاة الوحدات الحرجة',
    description:
      'يعزز سرعة التصعيد السريري، وبروتوكولات التسليم الجراحي الآمن، وتنسيق الفرق متعددة التخصصات.',
  },
  'clinical-trials-governance': {
    title: 'تصميم التجارب السريرية والإحصاء الحيوي وحوكمة المستشفيات',
    category: 'القيادة والأبحاث',
    instructor: 'أ.د. [اسم تعريفي — عميد الأبحاث الأكاديمية]',
    duration: '12 أسبوعاً',
    level: 'زمالة تنفيذية',
    credits: '40 ساعة بحثية',
    format: 'ورش بروتوكولات + استوديو الإحصاء الحيوي',
    description:
      'يؤهل الباحثين الرئيسيين والمديرين الطبيين لتصميم الدراسات متعددة المراكز وإدارة اللجان الأخلاقية ونظم الجودة.',
  },
};

export const WHY_VERTEX_AR = [
  {
    index: '01',
    title: 'تعليم يقوده خبراء التخصص',
    description:
      'يُعد كل منهج ويُشرف عليه رؤساء أقسام سريرية ممارسون وباحثون رئيسيون وأساتذة متخصصون.',
  },
  {
    index: '02',
    title: 'معرفة متصلة بواقع الممارسة',
    description:
      'تُحدّث الخطط الدراسية كل ستة أشهر لتواكب أحدث الإرشادات الطبية العالمية والتقنيات التشخيصية.',
  },
  {
    index: '03',
    title: 'مرونة التعلم الإلكتروني المنظم',
    description:
      'وحدات غير متزامنة مدعومة بندوات حالات حية مجدولة تراعي ساعات المناوبات السريرية.',
  },
  {
    index: '04',
    title: 'تطوير مهني مستمر',
    description:
      'مسارات زمالة مرتبطة بالكفاءات تدعم تجديد التراخيص المهنية والتعمق في التخصصات الدقيقة.',
  },
  {
    index: '05',
    title: 'موارد ومكتبات علمية متقدمة',
    description:
      'تسجيلات جراحية عالية الدقة، ومكتبات أشعة DICOM معايرة، ونماذج تشريحية ثلاثية الأبعاد.',
  },
  {
    index: '06',
    title: 'معايير تعليمية دولية',
    description:
      'صرامة أكاديمية متوافقة مع الأطر العالمية للتعليم الطبي ومعايير التقييم المهني العابرة للحدود.',
  },
];

export const INSTRUCTORS_AR: Record<
  string,
  { name: string; label: string; title: string; specialization: string; background: string; focus: string }
> = {
  'dean-cardiology': {
    name: 'د. [اسم عضو هيئة تدريس تعريفي 01]',
    label: 'ملف عضو هيئة تدريس تعريفي',
    title: 'المدير الأكاديمي ورئيس مسار تعليم أمراض القلب',
    specialization: 'الطب الباطني وتصوير القلب الهيكلي',
    background: 'ملف استرشادي: خبرة تتجاوز 20 عاماً في الرعاية التخصصية وإدارة الزمالات الطبية الدولية.',
    focus: 'يرأس اللجنة العلمية في VERTEX ويشرف على معايير الحالات السريرية في مسارات الدراسات العليا.',
  },
  'chair-surgery': {
    name: 'د. [اسم عضو هيئة تدريس تعريفي 02]',
    label: 'ملف عضو هيئة تدريس تعريفي',
    title: 'محاضر زائر أول في التشريح الجراحي المجهري',
    specialization: 'جراحة الوجه والفكين وطب الأسنان الترميمي',
    background: 'ملف استرشادي: مختص في الجراحة المجهرية الموجّهة والتخطيط الرقمي ثلاثي الأبعاد.',
    focus: 'يدير ورش العمل المجهرية ومختبرات التخطيط الجراحي الرقمي لفرق الجراحة وطب الأسنان.',
  },
  'chair-diagnostics': {
    name: 'أ.د. [اسم عضو هيئة تدريس تعريفي 03]',
    label: 'ملف عضو هيئة تدريس تعريفي',
    title: 'مدير مسار التشخيص الجزيئي والصيدلة الجينية',
    specialization: 'علوم المختبرات الطبية والصيدلة السريرية',
    background: 'ملف استرشادي: استشاري علم أمراض سريري يركز على الفحوصات الجينومية ومعايرة الدواء.',
    focus: 'يرأس الندوات المشتركة التي تربط مختبرات التشخيص الجزيئي بفرق الصيدلة السريرية.',
  },
  'chair-research': {
    name: 'د. [اسم عضو هيئة تدريس تعريفي 04]',
    label: 'ملف عضو هيئة تدريس تعريفي',
    title: 'المستشار الأكاديمي الرئيسي للأبحاث السريرية ونظم التمريض',
    specialization: 'منهجية التجارب السريرية والقيادة الصحية',
    background: 'ملف استرشادي: مختص في الإحصاء الحيوي وتطوير أنظمة الجودة والسلامة في الرعاية الحرجة.',
    focus: 'يوجه المتدربين في تصميم البروتوكولات البحثية وأخلاقيات الدراسات السريرية.',
  },
};

export const TESTIMONIALS_AR = [
  {
    id: 't1',
    quote:
      'احترم النظام القائم على دراسة الحالات جدول عملي السريري مع الحفاظ على عمق علمي حقيقي. الانتقال من حفظ الإرشادات إلى تخطيط حالات القلب بتقنية الإيكو المباشر غيّر آلية عمل فريقنا.',
    name: 'مشارك نموذجي أ (بيانات تعريفية)',
    role: 'استشاري قلب · دفعة تصوير القلب',
    institution: 'مركز قلب إقليمي (نموذج تعريفي)',
    program: 'VTX-MED 401',
  },
  {
    id: 't2',
    quote:
      'نادراً ما يجمع برنامج إلكتروني بين ضبط جودة المختبرات الجزيئية والصيدلة السريرية بهذا الوضوح. وفرت ورش الفحوصات الجينومية نموذجاً عملياً اعتمدناه في لجنتنا الطبية.',
    name: 'مشارك نموذجي ب (بيانات تعريفية)',
    role: 'صيدلي سريري · دفعة التشخيص الدقيق',
    institution: 'مستشفى جامعي تعليمي (نموذج تعريفي)',
    program: 'VTX-PHM 315',
  },
  {
    id: 't3',
    quote:
      'إن دراسة الإحصاء الحيوي وأخلاقيات البحث وحوكمة التشغيل في زمالة متكاملة جعلت انتقالنا لقيادة الدراسات السريرية متعددة المراكز أكثر سلاسة وانضباطاً.',
    name: 'مشارك نموذجي ج (بيانات تعريفية)',
    role: 'مدير تمريض وباحث رئيسي · دفعة الأبحاث',
    institution: 'شبكة أبحاث طبية (نموذج تعريفي)',
    program: 'VTX-RES 502',
  },
];
