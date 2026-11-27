import type {
  AcademySchool,
  EvaluationTrack,
  FaqItem,
  GuidelineCategory,
  LeadershipProfile,
  ScientificResourceItem,
  ShortCourse,
  WebinarItem,
  WorkshopItem,
} from '../types/academy';

import architectureImg from '../assets/images/about_academy_architecture_1795813259166.jpg';
import studioImg from '../assets/images/learning_experience_studio_1795813261962.jpg';
import labImg from '../assets/images/program_regenerative_1795813260768.jpg';
import cardiologyImg from '../assets/images/program_cardiology_1795813260428.jpg';
import directorImg from '../assets/images/instructor_portrait_director_1795813262118.jpg';

export const LEADERSHIP_PROFILES: LeadershipProfile[] = [
  {
    id: 'prof-dr-rania',
    group: 'executive',
    fullName: { en: 'Prof. Dr. Rania', ar: 'أ.د. رانيا' },
    academicTitle: { en: 'Professor · Founder & Chairman', ar: 'أستاذ دكتور · المؤسس ورئيس مجلس الإدارة' },
    position: { en: 'Founder & Chairman of VERTEX International Academy', ar: 'المؤسس ورئيس مجلس إدارة أكاديمية VERTEX الدولية' },
    biography: {
      en: 'Official academic biography, full institutional credentials, and leadership statement are awaiting direct confirmation from Prof. Dr. Rania and the academy secretariat.',
      ar: 'السيرة الذاتية الأكاديمية الكاملة والدرجات العلمية ورسالة القيادة الرسمية بانتظار التزويد المباشر والاعتماد من أ.د. رانيا وأمانة الأكاديمية.',
    },
    expertise: {
      en: [
        'Academic Vision & Institutional Governance (To Be Confirmed)',
        'Medical & Laboratory Curriculum Oversight (To Be Confirmed)',
      ],
      ar: [
        'الرؤية الأكاديمية والحوكمة المؤسسية (بانتظار التأكيد الرسمي)',
        'الإشراف على المناهج الطبية والمخبرية (بانتظار التأكيد الرسمي)',
      ],
    },
    portraitUrl: directorImg,
    statusNote: {
      en: 'Official biography & full name awaiting academy confirmation',
      ar: 'السيرة التفصيلية والاسم الكامل بانتظار التزويد الرسمي',
    },
  },
  {
    id: 'dr-amira',
    group: 'executive',
    fullName: { en: 'Dr. Amira', ar: 'د. أميرة' },
    academicTitle: { en: 'Doctor · Chief Executive Officer (CEO)', ar: 'دكتورة · الرئيس التنفيذي (CEO)' },
    position: { en: 'Chief Executive Officer, VERTEX International Academy', ar: 'الرئيس التنفيذي لأكاديمية VERTEX الدولية' },
    biography: {
      en: 'Official executive biography, operational track record, and full credentials are awaiting direct submission from Dr. Amira and the executive office.',
      ar: 'السيرة التنفيذية الكاملة والمسيرة المهنية والدرجات العلمية بانتظار التزويد الرسمي من د. أميرة والمكتب التنفيذي.',
    },
    expertise: {
      en: [
        'Academy Operations & Strategic Partnerships (To Be Confirmed)',
        'Digital Learning Delivery & Quality Execution (To Be Confirmed)',
      ],
      ar: [
        'إدارة العمليات الأكاديمية والشراكات الاستراتيجية (بانتظار التأكيد)',
        'تطوير التعليم الرقمي وجودة التنفيذ (بانتظار التأكيد)',
      ],
    },
    statusNote: {
      en: 'Official biography & portrait awaiting academy confirmation',
      ar: 'السيرة التفصيلية والصورة الرسمية بانتظار التزويد',
    },
  },
  {
    id: 'adv-board-01',
    group: 'advisory',
    fullName: { en: 'Advisory Board Member [Slot 01 — Pending]', ar: 'عضو المجلس الاستشاري [مقعد 01 — قيد التأكيد]' },
    academicTitle: { en: 'Academic Advisor · Laboratory & Clinical Quality', ar: 'مستشار أكاديمي · جودة المختبرات والطب المخبري' },
    position: { en: 'Member, VERTEX Advisory Board', ar: 'عضو المجلس الاستشاري لأكاديمية VERTEX' },
    biography: {
      en: 'Reserved profile slot for confirmed national and regional Advisory Board appointments.',
      ar: 'ملف مخصص للأعضاء المعتمدين في المجلس الاستشاري فور اعتمادهم وإعلان أسمائهم رسمياً.',
    },
    expertise: {
      en: ['Laboratory Medicine Standards', 'National Accreditation Readiness'],
      ar: ['معايير الطب المخبري', 'جاهزية الاعتماد الوطني'],
    },
    statusNote: { en: 'Placeholder pending official board roster', ar: 'خانة تعريفية بانتظار القائمة الرسمية' },
  },
  {
    id: 'adv-board-02',
    group: 'advisory',
    fullName: { en: 'Advisory Board Member [Slot 02 — Pending]', ar: 'عضو المجلس الاستشاري [مقعد 02 — قيد التأكيد]' },
    academicTitle: { en: 'Academic Advisor · Health Informatics & Governance', ar: 'مستشار أكاديمي · المعلوماتية الصحية والحوكمة' },
    position: { en: 'Member, VERTEX Advisory Board', ar: 'عضو المجلس الاستشاري لأكاديمية VERTEX' },
    biography: {
      en: 'Reserved profile slot for confirmed Advisory Board expertise in digital health and management.',
      ar: 'ملف مخصص لخبراء المجلس الاستشاري في الصحة الرقمية والإدارة القيادية فور تأكيد الأسماء.',
    },
    expertise: {
      en: ['Healthcare Informatics', 'Hospital Governance Frameworks'],
      ar: ['المعلوماتية الصحية', 'أطر حوكمة المستشفيات'],
    },
    statusNote: { en: 'Placeholder pending official board roster', ar: 'خانة تعريفية بانتظار القائمة الرسمية' },
  },
  {
    id: 'intl-adv-01',
    group: 'international-advisory',
    fullName: { en: 'International Advisor [Slot 01 — Pending]', ar: 'مستشار دولي [مقعد 01 — قيد التأكيد]' },
    academicTitle: { en: 'International Faculty Advisor', ar: 'مستشار أكاديمي دولي' },
    position: { en: 'Member, International Advisory Board', ar: 'عضو المجلس الاستشاري الدولي' },
    biography: {
      en: 'Reserved slot for verified international academic and diagnostic specialists supporting cross-border curriculum alignment.',
      ar: 'ملف مخصص للخبراء الدوليين المعتمدين لدعم مواءمة المناهج مع المعايير العالمية.',
    },
    expertise: {
      en: ['International Quality Benchmarks', 'Cross-Border Clinical Education'],
      ar: ['معايير الجودة الدولية', 'التعليم السريري العابر للحدود'],
    },
    statusNote: { en: 'Placeholder pending international board confirmation', ar: 'خانة تعريفية بانتظار تأكيد المجلس الدولي' },
  },
  {
    id: 'intl-adv-02',
    group: 'international-advisory',
    fullName: { en: 'International Advisor [Slot 02 — Pending]', ar: 'مستشار دولي [مقعد 02 — قيد التأكيد]' },
    academicTitle: { en: 'International Scientific Advisor', ar: 'مستشار علمي دولي' },
    position: { en: 'Member, International Advisory Board', ar: 'عضو المجلس الاستشاري الدولي' },
    biography: {
      en: 'Reserved slot for international partner faculty and scientific governance review.',
      ar: 'ملف مخصص لأعضاء الهيئة الاستشارية الدولية والمراجعة العلمية للمناهج.',
    },
    expertise: {
      en: ['Diagnostic Microbiology & Molecular Innovation', 'Patient Safety Systems'],
      ar: ['الميكروبيولوجيا التشخيصية والابتكار الجزيئي', 'نظم سلامة المرضى'],
    },
    statusNote: { en: 'Placeholder pending international board confirmation', ar: 'خانة تعريفية بانتظار تأكيد المجلس الدولي' },
  },
];

export const HOME_MESSAGES = {
  founder: {
    speaker: { en: 'Prof. Dr. Rania', ar: 'أ.د. رانيا' },
    role: { en: 'Founder & Chairman · VERTEX International Academy', ar: 'المؤسس ورئيس مجلس الإدارة · أكاديمية VERTEX الدولية' },
    heading: { en: "Founder's Message — Prof. Dr. Rania's Talk", ar: 'رسالة المؤسس — كلمة أ.د. رانيا' },
    quote: {
      en: '[Official Founder’s Talk Space — Reserved for Prof. Dr. Rania’s verified address introducing VERTEX International Academy’s academic vision, commitment to clinical laboratory excellence, and dedication to empowering healthcare specialists across borders.]',
      ar: '[مساحة مخصصة لكلمة المؤسس الرسمية — بانتظار النص المعتمد من أ.د. رانيا حول رؤية أكاديمية VERTEX الدولية والتزامها بالتميز في الطب المخبري وجودة الرعاية وتمكين الكوادر الصحية.]',
    },
    status: { en: 'Official text awaiting founder confirmation', ar: 'النص الرسمي بانتظار الاعتماد من المؤسس' },
  },
  ceo: {
    speaker: { en: 'Dr. Amira', ar: 'د. أميرة' },
    role: { en: 'Chief Executive Officer (CEO) · VERTEX International Academy', ar: 'الرئيس التنفيذي (CEO) · أكاديمية VERTEX الدولية' },
    heading: { en: "CEO's Message — Dr. Amira's Talk", ar: 'رسالة الرئيس التنفيذي — كلمة د. أميرة' },
    quote: {
      en: '[Official CEO’s Talk Space — Reserved for Dr. Amira’s verified address highlighting operational excellence, digital learning innovation across our four Schools, hands-on workshops, and sustainable institutional partnerships.]',
      ar: '[مساحة مخصصة لكلمة الرئيس التنفيذي الرسمية — بانتظار النص المعتمد من د. أميرة حول التميز التشغيلي والابتكار في التعليم الرقمي عبر المدارس الأربع وورش العمل والشراكات المؤسسية.]',
    },
    status: { en: 'Official text awaiting CEO confirmation', ar: 'النص الرسمي بانتظار الاعتماد من الرئيس التنفيذي' },
  },
};

export const HOME_OBJECTIVES = [
  {
    index: '01',
    title: { en: 'Advance Diagnostic & Clinical Competence', ar: 'تطوير الكفاءة التشخيصية والسريرية' },
    text: {
      en: 'Deliver structured education across laboratory medicine, quality management, healthcare informatics, and leadership.',
      ar: 'تقديم تعليم منظم في الطب المخبري وإدارة الجودة والمعلوماتية الصحية والقيادة الإدارية.',
    },
  },
  {
    index: '02',
    title: { en: 'Strengthen Accreditation & Patient Safety Culture', ar: 'ترسيخ ثقافة الاعتماد وسلامة المرضى' },
    text: {
      en: 'Translate ISO 15189, analytical quality control, and governance frameworks into daily hospital and laboratory execution.',
      ar: 'تحويل معايير ISO 15189 وضبط الجودة والحوكمة إلى ممارسة يومية داخل المستشفيات والمختبرات.',
    },
  },
  {
    index: '03',
    title: { en: 'Bridge Digital Health & Executive Leadership', ar: 'الربط بين الصحة الرقمية والقيادة التنفيذية' },
    text: {
      en: 'Equip healthcare professionals to align clinical informatics systems with strategic governance and sound decision-making.',
      ar: 'تمكين الكوادر الصحية من ربط أنظمة المعلوماتية الصحية بالحوكمة الاستراتيجية وصنع القرار الفعّال.',
    },
  },
  {
    index: '04',
    title: { en: 'Expand Accessible Continuous Learning', ar: 'توسيع فرص التعلم المستمر الميسّر' },
    text: {
      en: 'Combine full School divisions, modular Short Courses, Hands-on Workshops, Free Webinars, and scientific libraries.',
      ar: 'الجمع بين أقسام المدارس المتخصصة والدورات القصيرة وورش العمل العملية والندوات المجانية والمكتبة العلمية.',
    },
  },
];

export const HOME_ACHIEVEMENTS = [
  {
    code: '01',
    label: { en: 'Four Specialized Schools Structured', ar: 'هيكلة أربع مدارس أكاديمية متخصصة' },
    detail: {
      en: 'Laboratory Medicine, Quality Management & Patient Safety, Healthcare Informatics & Digital Health, and Management, Leadership & Governance.',
      ar: 'الطب المخبري، إدارة الجودة وسلامة المرضى والاعتماد، المعلوماتية الصحية والصحة الرقمية، والإدارة والقيادة والحوكمة.',
    },
  },
  {
    code: '02',
    label: { en: 'Modular Short Courses & Workshops', ar: 'دورات قصيرة وورش عمل تطبيقية' },
    detail: {
      en: 'Targeted practical tracks spanning Laboratory Science, Quality (ISO 15189, QC, PT, Verification), IT, Health Economics, and Hands-on Workshops.',
      ar: 'مسارات تطبيقية في علوم المختبرات والجودة وتقنية المعلومات واقتصاديات الصحة وورش العمل العملية.',
    },
  },
  {
    code: '03',
    label: { en: 'Verified Impact Figures [Pending Academy Data]', ar: 'أرقام الأثر والإنجازات [بانتظار البيانات الرسمية]' },
    detail: {
      en: 'Official graduate counts, hospital cohorts completed, and accreditation support milestones will be published once verified by VERTEX.',
      ar: 'سيتم نشر أعداد الخريجين والدفعات المكتملة وإنجازات الدعم الفني للاعتماد فور اعتمادها رسمياً من الأكاديمية.',
    },
  },
];

export const LATEST_NEWS = [
  {
    id: 'news-01',
    dateLabel: { en: 'Announcement · Date Pending Confirmation', ar: 'إعلان أكاديمي · الموعد قيد التأكيد' },
    category: { en: 'Schools & Curriculum', ar: 'المدارس والمناهج' },
    title: {
      en: 'Four-School Academic Architecture & Laboratory Medicine Divisions Published',
      ar: 'اعتماد الهيكل الأكاديمي للمدارس الأربع وأقسام مدرسة الطب المخبري',
    },
    summary: {
      en: 'Structured pathways across Laboratory Medicine (5 divisions), Quality & Patient Safety, Healthcare Informatics, and Management & Governance are now open for curriculum preview.',
      ar: 'تتوفر الآن المسارات المنظمة لمدرسة الطب المخبري (5 أقسام) والجودة وسلامة المرضى والمعلوماتية الصحية والإدارة والقيادة للمعاينة.',
    },
  },
  {
    id: 'news-02',
    dateLabel: { en: 'Upcoming Cycle · Schedule TBD', ar: 'الدورة القادمة · الجدول قيد التحديد' },
    category: { en: 'Free Webinars & Workshops', ar: 'الندوات وورش العمل' },
    title: {
      en: 'Open Registration for Upcoming Experts Free Webinars & Hands-On Workshops',
      ar: 'فتح التسجيل المبدئي للندوات المجانية وورش العمل التطبيقية القادمة',
    },
    summary: {
      en: 'Clinicians and laboratory specialists can register interest for upcoming seminars in ISO 15189, Clinical Microbiology, and Digital Health.',
      ar: 'يمكن للممارسين وأخصائيي المختبرات تسجيل اهتمامهم بالجلسات القادمة في ISO 15189 والميكروبيولوجيا السريرية والصحة الرقمية.',
    },
  },
  {
    id: 'news-03',
    dateLabel: { en: 'Advisory Notice · Official Update Slot', ar: 'تنويه أكاديمي · مساحة تحديثات رسمية' },
    category: { en: 'Accreditation Technical Support', ar: 'الدعم الفني للاعتماد' },
    title: {
      en: 'Launch of "Accreditation Technical Support — Ask the Experts" Desk',
      ar: 'إطلاق خدمة "الدعم الفني للاعتماد — اسأل الخبراء"',
    },
    summary: {
      en: 'Laboratories and healthcare teams can now submit technical readiness questions directly through the new Additional Educational Services hub.',
      ar: 'أصبح بإمكان المختبرات والمنشآت الصحية إرسال استفسارات الجاهزية الفنية مباشرة عبر بوابة الخدمات التعليمية الإضافية.',
    },
  },
];

export const INTERNATIONAL_ACCREDITATIONS_SLOTS = [
  {
    code: 'ACC-01',
    title: { en: 'International Continuing Education Recognition [Pending]', ar: 'الاعتراف الدولي بالتعليم المستمر [قيد التأكيد]' },
    status: {
      en: 'Placeholder slot — official accrediting body names, certificate credit codes, and verification links will be displayed only upon formal agreement.',
      ar: 'خانة مخصصة — تُعرض أسماء هيئات الاعتماد الرسمية وأرقام الاعتماد وروابط التحقق فقط بعد توقيع واعتماد الاتفاقيات رسمياً.',
    },
  },
  {
    code: 'ACC-02',
    title: { en: 'University & Academic Board Endorsements [Pending]', ar: 'الارتباطات الجامعية واعتمادات المجالس العلمية [قيد التأكيد]' },
    status: {
      en: 'Reserved for confirmed academic endorsements across Laboratory Medicine, Quality Management, Healthcare Informatics, and Leadership.',
      ar: 'مخصصة للاعتمادات الأكاديمية الموثقة في الطب المخبري وإدارة الجودة والمعلوماتية الصحية والقيادة.',
    },
  },
];

export const SUCCESS_PARTNERS_SLOTS = [
  {
    code: 'PRT-01',
    name: { en: 'Clinical & Diagnostic Hospital Partners [Pending]', ar: 'شركاء المستشفيات والمراكز التشخيصية [قيد التأكيد]' },
    note: { en: 'Confirmed partner institutions will appear here once approved for public listing.', ar: 'تُعرض المؤسسات الشريكة المعتمدة هنا فور الموافقة الرسمية على النشر.' },
  },
  {
    code: 'PRT-02',
    name: { en: 'Laboratory Networks & Reference Centers [Pending]', ar: 'شبكات المختبرات والمراكز المرجعية [قيد التأكيد]' },
    note: { en: 'Reserved for verified diagnostic laboratory collaboration partners.', ar: 'مخصصة لشركاء التعاون مع شبكات المختبرات التشخيصية الموثقة.' },
  },
  {
    code: 'PRT-03',
    name: { en: 'Digital Health & Academic Institutions [Pending]', ar: 'مؤسسات الصحة الرقمية والجهات الأكاديمية [قيد التأكيد]' },
    note: { en: 'Reserved for confirmed technology and academic alliance logos.', ar: 'مخصصة لشعارات الشركاء التقنيين والأكاديميين المعتمدين.' },
  },
];

export const ACADEMY_SCHOOLS: AcademySchool[] = [
  {
    id: 'laboratory-medicine',
    index: '01',
    code: 'SCH-01',
    name: {
      en: 'VERTEX SCHOOL OF LABORATORY MEDICINE',
      ar: 'مدرسة الطب المخبري (VERTEX SCHOOL OF LABORATORY MEDICINE)',
    },
    shortName: {
      en: 'School of Laboratory Medicine',
      ar: 'مدرسة الطب المخبري',
    },
    divisionTagline: {
      en: '5 Specialized Divisions · Diagnostic Microbiology, Quality, Parasitology, Hematology & Molecular Biology',
      ar: '5 أقسام متخصصة · الميكروبيولوجيا السريرية، جودة المختبرات، الطفيليات، أمراض الدم، والبيولوجيا الجزيئية',
    },
    overview: {
      en: 'VERTEX School of Laboratory Medicine provides advanced, division-structured education covering Laboratory Quality Management & Accreditation, Clinical & Diagnostic Microbiology, Clinical Parasitology, Hematology & Transfusion Medicine, and Molecular Biology & Diagnostics.',
      ar: 'تقدم مدرسة الطب المخبري في VERTEX تعليماً متقدماً عبر خمسة أقسام تخصصية تشمل: إدارة جودة المختبرات والاعتماد، والميكروبيولوجيا السريرية والتشخيصية، والطفيليات السريرية، وأمراض الدم ونقل الدم، والبيولوجيا الجزيئية والتشخيص.',
    },
    description: {
      en: 'Designed for medical laboratory specialists, clinical microbiologists, pathologists, and diagnostic bench leaders seeking structured academic depth paired with clinical and accreditation-ready practice.',
      ar: 'مصممة لأخصائيي المختبرات الطبية والميكروبيولوجيا السريرية وأطباء علم الأمراض وقادة العمل المخبري الباحثين عن تأصيل أكاديمي متكامل وتطبيق تشخيصي منضبط.',
    },
    educationalObjectives: {
      en: [
        'Build mastery across the five core divisions of contemporary clinical laboratory medicine.',
        'Integrate pre-analytical, analytical, and post-analytical quality verification into routine bench testing.',
        'Strengthen diagnostic interpretation in microbiology, parasitology, hematology, and molecular assays.',
        'Prepare laboratory personnel for structured internal audits and continuous competency development.',
      ],
      ar: [
        'بناء إتقان علمي عبر الأقسام الخمسة الرئيسية للطب المخبري المعاصر.',
        'دمج ضوابط الجودة ما قبل التحليلية والتحليلية وما بعد التحليلية في العمل اليومي.',
        'تعزيز دقة التفسير التشخيصي في الميكروبيولوجيا والطفيليات وأمراض الدم والفحوصات الجزيئية.',
        'تأهيل كوادر المختبرات للمراجعة الداخلية والتطوير المستمر للكفاءة المهنية.',
      ],
    },
    availablePrograms: {
      en: [
        'Laboratory Quality Management and Accreditation Division Program',
        'Clinical & Diagnostic Microbiology Division Program (Featured Detailed Model)',
        'Clinical Parasitology Division Program',
        'Hematology and Transfusion Medicine Division Program',
        'Molecular Biology & Diagnostics Division Program',
      ],
      ar: [
        'برنامج قسم إدارة جودة المختبرات والاعتماد',
        'برنامج قسم الميكروبيولوجيا السريرية والتشخيصية (النموذج التفصيلي الكامل)',
        'برنامج قسم الطفيليات السريرية',
        'برنامج قسم أمراض الدم ونقل الدم',
        'برنامج قسم البيولوجيا الجزيئية والتشخيص',
      ],
    },
    divisions: [
      {
        id: 'lab-quality-accreditation',
        code: 'DIV-01',
        name: {
          en: 'Laboratory Quality Management and Accreditation Division',
          ar: 'قسم إدارة جودة المختبرات والاعتماد',
        },
        overview: {
          en: 'Focuses on ISO 15189 readiness, document lifecycle control, internal quality control (QC), proficiency testing (PT), risk management, and corrective/preventive actions inside clinical laboratories.',
          ar: 'يركز على الجاهزية لمعيار ISO 15189، وضبط الوثائق، وضبط الجودة الداخلي، واختبارات الكفاءة، وإدارة المخاطر والإجراءات التصحيحية داخل المختبرات.',
        },
        scientificDirector: {
          name: { en: 'Scientific Director [Slot — Lab Quality & Accreditation]', ar: 'المدير العلمي [مقعد تعريفي — جودة المختبرات والاعتماد]' },
          title: { en: 'Division Scientific Director (To Be Confirmed)', ar: 'المدير العلمي للقسم (قيد التأكيد الرسمي)' },
          role: { en: 'Leads quality systems curriculum & accreditation readiness standards', ar: 'يشرف على منهج نظم الجودة ومعايير الجاهزية للاعتماد' },
          bio: {
            en: 'Official director biography and credentials will be published once confirmed by VERTEX Academic Board.',
            ar: 'تُنشر السيرة العلمية والمؤهلات الرسمية للمدير العلمي فور اعتمادها من المجلس الأكاديمي.',
          },
          expertise: { en: ['ISO 15189 Systems', 'Statistical QC & Method Verification'], ar: ['نظم ISO 15189', 'ضبط الجودة الإحصائي والتحقق'] },
        },
        boardOfSpeakers: [
          {
            name: { en: 'Board Speaker 01 [Placeholder — Quality Assurance]', ar: 'محاضر مشارك 01 [بيانات مؤقتة — ضمان الجودة]' },
            title: { en: 'Faculty Speaker (Pending Confirmation)', ar: 'محاضر هيئة التدريس (قيد التأكيد)' },
            role: { en: 'Internal Audit & CAPA Implementation', ar: 'التدقيق الداخلي وتطبيق CAPA' },
            bio: { en: 'Confirmed speaker profile pending cohort publication.', ar: 'يُستكمل ملف المحاضر عند إعلان الدفعة.' },
            expertise: { en: ['Internal Audits', 'Risk Registers'], ar: ['التدقيق الداخلي', 'سجلات المخاطر'] },
          },
        ],
        aboutCourse: {
          en: 'Structured division curriculum equipping laboratory teams to design, monitor, and audit comprehensive quality management systems.',
          ar: 'منهج تخصصي يؤهل فرق المختبرات لتصميم ومراقبة وتدقيق أنظمة إدارة الجودة الشاملة.',
        },
        prerequisites: {
          en: 'B.Sc. in Medical Laboratory Sciences, Medicine, or allied diagnostic experience.',
          ar: 'بكالوريوس في علوم المختبرات الطبية أو الطب أو خبرة مخبرية ذات صلة.',
        },
        courseDuration: { en: '6 Weeks · Modular Online Format (Schedule Configurable)', ar: '6 أسابيع · وحدات إلكترونية مرنة' },
        credentials: { en: 'Division completion record (credit structure subject to official confirmation)', ar: 'سجل إتمام القسم (الساعات تخضع للتأكيد الرسمي)' },
        certifications: { en: 'Flexible VERTEX Division Certificate placeholder pending accreditation approval', ar: 'نموذج شهادة VERTEX المرن بانتظار الاعتماد الرسمي' },
        comprehensiveCurriculum: [
          {
            code: 'LQ-01',
            title: { en: 'Quality Policy, Governance & Document Control', ar: 'سياسة الجودة والحوكمة وضبط الوثائق' },
            duration: { en: 'Weeks 01–02', ar: 'الأسبوعان 01–02' },
            summary: { en: 'SOP lifecycle, competency matrices, and quality indicator dashboards.', ar: 'إدارة إجراءات التشغيل القياسية وسجلات الكفاءة ومؤشرات الجودة.' },
          },
          {
            code: 'LQ-02',
            title: { en: 'Analytical QC, PT & Verification Governance', ar: 'ضبط الجودة التحليلي واختبارات الكفاءة والتحقق' },
            duration: { en: 'Weeks 03–04', ar: 'الأسبوعان 03–04' },
            summary: { en: 'Westgard multi-rules, EQA variance investigation, and method validation dossiers.', ar: 'قواعد Westgard وتحقيقات التقييم الخارجي وملفات التحقق.' },
          },
          {
            code: 'LQ-03',
            title: { en: 'Internal Audit & Accreditation Readiness', ar: 'التدقيق الداخلي والجاهزية للاعتماد' },
            duration: { en: 'Weeks 05–06', ar: 'الأسبوعان 05–06' },
            summary: { en: 'Mock audit execution, non-conformance grading, and management review.', ar: 'تنفيذ التدقيق التجريبي وتصنيف عدم المطابقة ومراجعة الإدارة.' },
          },
        ],
        enrollmentNotice: {
          en: 'Enrollment options and intake dates are finalized per cohort.',
          ar: 'تُؤكد مواعيد التسجيل والالتحاق عند فتح الدفعة.',
        },
      },
      {
        id: 'clinical-microbiology',
        code: 'DIV-02',
        name: {
          en: 'Clinical & Diagnostic Microbiology Division',
          ar: 'قسم الميكروبيولوجيا السريرية والتشخيصية',
        },
        overview: {
          en: 'Comprehensive division program covering specimen processing, bacterial/fungal/viral identification workflows, antimicrobial susceptibility testing (AST), resistance mechanism detection, and clinical microbiology quality assurance.',
          ar: 'برنامج تخصصي شامل يغطي معالجة العينات السريرية، ومسارات التعرف على البكتيريا والفطريات والفيروسات، واختبارات الحساسية للمضادات الحيوية (AST)، ورصد آليات المقاومة وضمان جودة الميكروبيولوجيا.',
        },
        scientificDirector: {
          name: { en: 'Scientific Director [Placeholder — Clinical Microbiology]', ar: 'المدير العلمي [بيانات مؤقتة — الميكروبيولوجيا السريرية]' },
          title: { en: 'Chair of Clinical & Diagnostic Microbiology (To Be Confirmed)', ar: 'رئيس قسم الميكروبيولوجيا السريرية والتشخيصية (قيد التأكيد)' },
          role: { en: 'Oversees diagnostic bacteriology, mycology, AST standards, and faculty calibration', ar: 'يشرف على مناهج البكتيريا والفطريات ومعايير الحساسية الدوائية ومواءمة المحاضرين' },
          bio: {
            en: 'Placeholder profile — official full name, academic degrees, hospital affiliation, and biography will be published once confirmed by VERTEX.',
            ar: 'ملف تعريفي مؤقت — سيُدرج الاسم الكامل والدرجات العلمية والانتماء المؤسسي والسيرة المعتمدة فور تأكيد الإدارة.',
          },
          expertise: {
            en: [
              'Diagnostic Bacteriology & Automated Identification',
              'Antimicrobial Susceptibility Testing (CLSI / EUCAST Principles)',
              'Hospital Infection Control & Stewardship Collaboration',
            ],
            ar: [
              'البكتيريا التشخيصية وأنظمة التعرف الآلي',
              'اختبارات الحساسية للمضادات الحيوية وفق CLSI / EUCAST',
              'مكافحة العدوى والتعاون في ترشيد المضادات الحيوية',
            ],
          },
        },
        boardOfSpeakers: [
          {
            name: { en: 'Speaker 01 [Placeholder — Bacteriology & AST]', ar: 'محاضر 01 [بيانات مؤقتة — البكتيريا والحساسية الدوائية]' },
            title: { en: 'Senior Clinical Microbiologist (To Be Confirmed)', ar: 'أخصائي أول ميكروبيولوجيا سريرية (قيد التأكيد)' },
            role: { en: 'Blood Culture, Sterile Fluids & Phenotypic AST Interpretation', ar: 'مزارع الدم والسوائل المعقمة وتفسير اختبارات الحساسية' },
            bio: { en: 'Reserved speaker slot for confirmed diagnostic bacteriology educator.', ar: 'خانة مخصصة لخبير البكتيريا التشخيصية المعتمد.' },
            expertise: { en: ['Sepsis Workflows', 'ESBL / CRE Detection'], ar: ['تشخيص إنتان الدم', 'رصد سلالات المقاومة'] },
          },
          {
            name: { en: 'Speaker 02 [Placeholder — Mycology & Mycobacteriology]', ar: 'محاضر 02 [بيانات مؤقتة — الفطريات والدرن]' },
            title: { en: 'Diagnostic Microbiology Faculty (To Be Confirmed)', ar: 'عضو هيئة تدريس الميكروبيولوجيا (قيد التأكيد)' },
            role: { en: 'Clinical Mycology, AFB Microscopy & Biosafety Containment', ar: 'الفطريات السريرية وفحوصات الدرن والسلامة الحيوية' },
            bio: { en: 'Reserved speaker slot for confirmed specialist in mycology and biosafety.', ar: 'خانة مخصصة لخبير الفطريات والسلامة الحيوية.' },
            expertise: { en: ['Fungal Identification', 'BSL-2/3 Bench Safety'], ar: ['تعريف الفطريات', 'سلامة العمل المخبري'] },
          },
          {
            name: { en: 'Speaker 03 [Placeholder — Rapid Molecular & Quality]', ar: 'محاضر 03 [بيانات مؤقتة — التشخيص الجزيئي السريع والجودة]' },
            title: { en: 'Microbiology Quality Advisor (To Be Confirmed)', ar: 'مستشار جودة الميكروبيولوجيا (قيد التأكيد)' },
            role: { en: 'MALDI-TOF / Multiplex Panels & Microbiology QC', ar: 'تقنيات MALDI-TOF واللوحات الجزيئية وضبط الجودة' },
            bio: { en: 'Reserved speaker slot for molecular microbiology and QC instruction.', ar: 'خانة مخصصة لمحاضر الميكروبيولوجيا الجزيئية وضبط الجودة.' },
            expertise: { en: ['Syndromic Panels', 'Media & Stain QC'], ar: ['اللوحات التشخيصية السريعة', 'جودة الأوساط والصبغات'] },
          },
        ],
        aboutCourse: {
          en: 'The Clinical & Diagnostic Microbiology program bridges bench microscopy, culture workup, automated AST, resistance surveillance, and rapid syndromic diagnostics into cohesive clinical decision reporting.',
          ar: 'يربط برنامج الميكروبيولوجيا السريرية والتشخيصية بين الفحص المجهري، والزراعة المخبرية، واختبارات الحساسية الآلية، ورصد المقاومة الميكروبية، والتشخيص السريع لإصدار تقارير سريرية دقيقة.',
        },
        prerequisites: {
          en: 'Open to medical laboratory technologists, clinical microbiologists, pathology/infectious-disease residents, and allied diagnostic practitioners (specific cohort criteria configurable).',
          ar: 'متاح لأخصائيي المختبرات الطبية، والميكروبيولوجيا السريرية، والأطباء المقيمين في علم الأمراض والأمراض المعدية، والممارسين ذوي الصلة.',
        },
        courseDuration: {
          en: '8 Weeks · Structured Modules, Case Seminars & Practical Interpretation Exercises (Cohort Dates Pending Confirmation)',
          ar: '8 أسابيع · وحدات منظمة وندوات حالات وتدريبات تفسير عملية (مواعيد الدفعة قيد التأكيد)',
        },
        credentials: {
          en: 'Structured Competency Portfolio & Division Transcript (final CME/credit hours remain flexible pending official VERTEX confirmation)',
          ar: 'ملف كفاءة وسجل وحدات القسم (الساعات المعتمدة تبقى مرنة لحين التأكيد الرسمي من VERTEX)',
        },
        certifications: {
          en: 'VERTEX Division Certificate of Completion (external accreditation & university affiliation badges appear only once formally verified)',
          ar: 'شهادة إتمام من قسم VERTEX (لا تُعرض اعتمادات خارجية أو ارتباطات جامعية إلا بعد توثيقها رسمياً)',
        },
        comprehensiveCurriculum: [
          {
            code: 'MIC-01',
            title: { en: 'Pre-Analytical Specimen Integrity & Direct Microscopy', ar: 'سلامة العينات ما قبل التحليل والفحص المجهري المباشر' },
            duration: { en: 'Weeks 01–02', ar: 'الأسبوعان 01–02' },
            summary: {
              en: 'Rejection criteria, transport media optimization, Gram stain quality correlation, and direct specimen reporting.',
              ar: 'معايير رفض العينات، وأوساط النقل، ومطابقة صبغة جرام مع المزارع، وإعداد التقارير الأولية.',
            },
          },
          {
            code: 'MIC-02',
            title: { en: 'Bacteriology Workup by Anatomical Site', ar: 'مسارات تشخيص البكتيريا حسب نوع العينة التشريحية' },
            duration: { en: 'Weeks 03–04', ar: 'الأسبوعان 03–04' },
            summary: {
              en: 'Blood cultures, CSF/sterile fluids, respiratory, urinary, and wound/anaerobic diagnostic algorithms.',
              ar: 'مزارع الدم، والسائل النخاعي، والجهاز التنفسي، والمسالك البولية، والجروح والبكتيريا اللاهوائية.',
            },
          },
          {
            code: 'MIC-03',
            title: { en: 'Antimicrobial Susceptibility Testing (AST) & Resistance Mechanisms', ar: 'اختبارات الحساسية للمضادات الحيوية وآليات المقاومة' },
            duration: { en: 'Weeks 05–06', ar: 'الأسبوعان 05–06' },
            summary: {
              en: 'Disk diffusion, MIC determination, intrinsic vs. acquired resistance, ESBL/AmpC/Carbapenemase confirmation, and selective reporting.',
              ar: 'انتشار الأقراص وقياس MIC والمقاومة الفطرية والمكتسبة وكشف ESBL وCarbapenemase والإبلاغ الانتقائي.',
            },
          },
          {
            code: 'MIC-04',
            title: { en: 'Mycology, Mycobacteriology, Rapid Diagnostics & Lab QC', ar: 'الفطريات والدرن والتشخيص السريع وضبط الجودة' },
            duration: { en: 'Weeks 07–08', ar: 'الأسبوعان 07–08' },
            summary: {
              en: 'Opportunistic fungi, AFB smear/culture workflows, syndromic PCR integration, media QC, and biosafety compliance.',
              ar: 'الفطريات الانتهازية، ومسارات تشخيص الدرن، والتكامل مع PCR السريع، وضبط جودة الأوساط والسلامة الحيوية.',
            },
          },
        ],
        enrollmentNotice: {
          en: 'Use the structured enrollment module below to submit your preliminary application for Clinical & Diagnostic Microbiology. No sensitive document uploads or online card payments are collected on this preview form.',
          ar: 'استخدم نموذج التسجيل المنظم أدناه لتقديم طلب الالتحاق المبدئي بقسم الميكروبيولوجيا السريرية. لا يطلب هذا النموذج رفع مستندات حساسة أو إدخال بيانات بطاقات دفع.',
        },
        supportsDetailedEnrollment: true,
      },
      {
        id: 'clinical-parasitology',
        code: 'DIV-03',
        name: { en: 'Clinical Parasitology Division', ar: 'قسم الطفيليات السريرية' },
        overview: {
          en: 'Dedicated to diagnostic identification of intestinal protozoa, helminths, and blood/tissue parasites using concentration methods, permanent stains, and micrometer calibration.',
          ar: 'مختص بالتعرف التشخيصي على الأوليات المعوية والديدان وطفيليات الدم والأنسجة باستخدام طرق التركيز والصبغات الدائمة والمعايرة المجهرية.',
        },
        scientificDirector: {
          name: { en: 'Scientific Director [Slot — Clinical Parasitology]', ar: 'المدير العلمي [مقعد تعريفي — الطفيليات السريرية]' },
          title: { en: 'Division Scientific Director (To Be Confirmed)', ar: 'المدير العلمي للقسم (قيد التأكيد)' },
          role: { en: 'Oversees diagnostic parasitology atlases & slide verification standards', ar: 'يشرف على أطالس تشخيص الطفيليات ومعايير مراجعة الشرائح' },
          bio: { en: 'Confirmed director credentials awaiting official academy release.', ar: 'بيانات المدير العلمي بانتظار الاعتماد الرسمي.' },
          expertise: { en: ['Stool & Blood Parasite Morphology', 'Microscopy Quality Control'], ar: ['مورفولوجيا طفيليات البراز والدم', 'ضبط جودة الفحص المجهري'] },
        },
        boardOfSpeakers: [
          {
            name: { en: 'Speaker [Placeholder — Diagnostic Parasitology]', ar: 'محاضر [بيانات مؤقتة — الطفيليات التشخيصية]' },
            title: { en: 'Parasitology Educator (To Be Confirmed)', ar: 'محاضر الطفيليات السريرية (قيد التأكيد)' },
            role: { en: 'Concentration Techniques & Differential Keys', ar: 'تقنيات التركيز ومفاتيح التمييز التشخيصي' },
            bio: { en: 'Placeholder speaker record pending official faculty assignment.', ar: 'ملف محاضر مبدئي لحين التعيين الرسمي.' },
            expertise: { en: ['Protozoa & Helminths', 'Malaria Smear Grading'], ar: ['الأوليات والديدان', 'مسحات الملاريا'] },
          },
        ],
        aboutCourse: {
          en: 'Visual, case-rich parasitology training built to minimize misidentification of artifacts and improve bench reporting precision.',
          ar: 'تدريب بصري غني بالحالات يهدف إلى تقليل أخطاء الخلط مع الشوائب ورفع دقة تقارير الطفيليات.',
        },
        prerequisites: { en: 'Medical laboratory, microbiology, or pathology background.', ar: 'خلفية في المختبرات الطبية أو الأحياء الدقيقة أو علم الأمراض.' },
        courseDuration: { en: '5 Weeks · Visual Atlas & Live Slide Review', ar: '5 أسابيع · أطلس مرئي ومراجعة شرائح' },
        credentials: { en: 'Division record (credit specification configurable)', ar: 'شهادة إتمام القسم (الساعات قابلة للتخصيص)' },
        certifications: { en: 'Flexible VERTEX certificate framework pending confirmation', ar: 'إطار الشهادات المرن لحين الاعتماد الرسمي' },
        comprehensiveCurriculum: [
          {
            code: 'PAR-01',
            title: { en: 'Specimen Preservation, Wet Mounts & Concentration', ar: 'حفظ العينات والفحص الرطب وطرق التركيز' },
            duration: { en: 'Weeks 01–02', ar: 'الأسبوعان 01–02' },
            summary: { en: 'Formalin-ethyl acetate sedimentation, flotation, and ocular micrometer calibration.', ar: 'الترسيب والطفو ومعايرة العدسة العينية.' },
          },
          {
            code: 'PAR-02',
            title: { en: 'Intestinal & Blood Parasite Differential Atlas', ar: 'أطلس التمييز بين الطفيليات المعوية وطفيليات الدم' },
            duration: { en: 'Weeks 03–05', ar: 'الأسابيع 03–05' },
            summary: { en: 'Amebae, flagellates, coccidia, helminth ova, and Plasmodium thick/thin smears.', ar: 'الأميبا والسوطيات وبويضات الديدان ومسحات الملاريا.' },
          },
        ],
        enrollmentNotice: { en: 'Submit an application via the Admissions Modal for cohort scheduling.', ar: 'يمكن التقديم عبر نموذج التسجيل لتلقي موعد الدفعة القادمة.' },
      },
      {
        id: 'hematology-transfusion',
        code: 'DIV-04',
        name: { en: 'Hematology and Transfusion Medicine', ar: 'قسم أمراض الدم ونقل الدم' },
        overview: {
          en: 'Covers automated CBC scattergram troubleshooting, peripheral blood film morphology, coagulation diagnostics, immunohematology, crossmatching safety, and hemovigilance.',
          ar: 'يغطي قراءة مخططات أجهزة الدم، ومورفولوجيا مسحات الدم المحيطي، وفحوصات التجلط، وبنوك الدم والتوافق المناعي وسلامة نقل الدم.',
        },
        scientificDirector: {
          name: { en: 'Scientific Director [Slot — Hematology & Blood Bank]', ar: 'المدير العلمي [مقعد تعريفي — أمراض ونقل الدم]' },
          title: { en: 'Division Scientific Director (To Be Confirmed)', ar: 'المدير العلمي للقسم (قيد التأكيد)' },
          role: { en: 'Leads hematopathology morphology & blood transfusion safety curricula', ar: 'يشرف على مناهج مسحات الدم وسلامة نقل الدم' },
          bio: { en: 'Confirmed director details pending VERTEX academic release.', ar: 'تفاصيل المدير العلمي بانتظار النشر الرسمي.' },
          expertise: { en: ['Peripheral Smear Morphology', 'Immunohematology & Hemovigilance'], ar: ['مورفولوجيا الدم', 'المناعة الدموية وسلامة النقل'] },
        },
        boardOfSpeakers: [
          {
            name: { en: 'Speaker [Placeholder — Hematology & Coagulation]', ar: 'محاضر [بيانات مؤقتة — أمراض الدم والتجلط]' },
            title: { en: 'Hematology Faculty (To Be Confirmed)', ar: 'عضو هيئة تدريس أمراض الدم (قيد التأكيد)' },
            role: { en: 'Blood Film Review & Transfusion Compatibility', ar: 'مراجعة مسحات الدم وتوافق نقل الدم' },
            bio: { en: 'Placeholder speaker record pending official appointment.', ar: 'ملف محاضر مبدئي لحين التعيين الرسمي.' },
            expertise: { en: ['CBC Flagging', 'Antibody Screening'], ar: ['تنبيهات عد الدم', 'فحص الأجسام المضادة'] },
          },
        ],
        aboutCourse: {
          en: 'Connects hematology analyzer flags with manual slide verification and strict blood bank compatibility safeguards.',
          ar: 'يربط بين مؤشرات أجهزة التحليل الدموي والتحقق المجهري اليدوي وضوابط التوافق الصارمة في بنوك الدم.',
        },
        prerequisites: { en: 'Clinical laboratory, hematology, or transfusion medicine practitioners.', ar: 'كوادر المختبرات السريرية وأمراض الدم وبنوك الدم.' },
        courseDuration: { en: '6 Weeks · Case & Morphology Workshops', ar: '6 أسابيع · ورش حالات ومورفولوجيا' },
        credentials: { en: 'Division record (credit hours configurable)', ar: 'سجل إتمام القسم (الساعات قابلة للتخصيص)' },
        certifications: { en: 'Flexible VERTEX certificate placeholder', ar: 'نموذج شهادة VERTEX المرن' },
        comprehensiveCurriculum: [
          {
            code: 'HEM-01',
            title: { en: 'CBC Analyzers, Histograms & Peripheral Film Review', ar: 'أجهزة عد الدم والمخططات ومراجعة المسحات المحيطية' },
            duration: { en: 'Weeks 01–03', ar: 'الأسابيع 01–03' },
            summary: { en: 'Anemia indices, reactive vs. neoplastic morphology, and coagulation workups.', ar: 'مؤشرات فقر الدم، والتفريق المورفولوجي، وفحوصات التجلط.' },
          },
          {
            code: 'HEM-02',
            title: { en: 'Immunohematology, Crossmatching & Hemovigilance', ar: 'المناعة الدموية والتوافق وسلامة نقل الدم' },
            duration: { en: 'Weeks 04–06', ar: 'الأسابيع 04–06' },
            summary: { en: 'ABO/Rh discrepancies, antibody ID principles, and transfusion reaction protocols.', ar: 'تباينات الفصائل، وفحص الأجسام المضادة، وبروتوكولات تفاعلات النقل.' },
          },
        ],
        enrollmentNotice: { en: 'Open for individual and blood-bank team applications.', ar: 'التسجيل متاح للأفراد وفرق بنوك الدم.' },
      },
      {
        id: 'molecular-diagnostics',
        code: 'DIV-05',
        name: { en: 'Molecular Biology & Diagnostics', ar: 'قسم البيولوجيا الجزيئية والتشخيص' },
        overview: {
          en: 'Covers nucleic acid extraction quality, real-time PCR, molecular infectious disease & oncology panels, NGS workflow controls, and unidirectional contamination prevention.',
          ar: 'يغطي جودة استخلاص الأحماض النووية، وتقنيات Real-Time PCR، ولوحات الأمراض المعدية والأورام الجزيئية، وضوابط التسلسل الجيني ومنع التلوث.',
        },
        scientificDirector: {
          name: { en: 'Scientific Director [Slot — Molecular Diagnostics]', ar: 'المدير العلمي [مقعد تعريفي — التشخيص الجزيئي]' },
          title: { en: 'Division Scientific Director (To Be Confirmed)', ar: 'المدير العلمي للقسم (قيد التأكيد)' },
          role: { en: 'Directs molecular assay design, PCR QA, and clinical genomics translation', ar: 'يشرف على تصميم الفحوصات الجزيئية وضمان جودة PCR وتطبيقات الجينوم' },
          bio: { en: 'Confirmed director credentials pending official announcement.', ar: 'بيانات المدير العلمي بانتظار الإعلان الرسمي.' },
          expertise: { en: ['Real-Time PCR & NGS QA', 'Molecular Lab Zoning'], ar: ['جودة PCR والتسلسل الجيني', 'تخطيط المختبرات الجزيئية'] },
        },
        boardOfSpeakers: [
          {
            name: { en: 'Speaker [Placeholder — Molecular Pathology]', ar: 'محاضر [بيانات مؤقتة — علم الأمراض الجزيئي]' },
            title: { en: 'Molecular Diagnostics Specialist (To Be Confirmed)', ar: 'أخصائي التشخيص الجزيئي (قيد التأكيد)' },
            role: { en: 'Amplification Curves, Assay Controls & Variant Reporting', ar: 'منحنيات التضخيم وضوابط المعايرة وتقارير الطفرات' },
            bio: { en: 'Placeholder speaker slot pending official faculty roster.', ar: 'خانة محاضر مؤقتة بانتظار القائمة الرسمية.' },
            expertise: { en: ['PCR Troubleshooting', 'Molecular QC'], ar: ['معالجة أعطال PCR', 'ضبط الجودة الجزيئية'] },
          },
        ],
        aboutCourse: {
          en: 'Hands-on conceptual training on running clean, verifiable, high-sensitivity molecular diagnostics inside clinical settings.',
          ar: 'تدريب تطبيقي على إدارة وتشغيل الفحوصات الجزيئية عالية الحساسية بموثوقية مخبرية كاملة.',
        },
        prerequisites: { en: 'Laboratory science, genetics, or molecular biology background.', ar: 'خلفية في علوم المختبرات أو الوراثة أو البيولوجيا الجزيئية.' },
        courseDuration: { en: '6 Weeks · Assay Case Modules', ar: '6 أسابيع · وحدات تطبيقية للحالات' },
        credentials: { en: 'Division record (credit hours configurable)', ar: 'سجل إتمام القسم (الساعات قابلة للتخصيص)' },
        certifications: { en: 'Flexible VERTEX certificate placeholder', ar: 'نموذج شهادة VERTEX المرن' },
        comprehensiveCurriculum: [
          {
            code: 'MOL-01',
            title: { en: 'Nucleic Acid Quality & Unidirectional Lab Architecture', ar: 'جودة الأحماض النووية وهندسة المختبر الجزيئي' },
            duration: { en: 'Weeks 01–02', ar: 'الأسبوعان 01–02' },
            summary: { en: 'Extraction purity, contamination zoning, and internal control verification.', ar: 'نقاء الاستخلاص، وعزل المناطق، وضوابط التحقق الداخلية.' },
          },
          {
            code: 'MOL-02',
            title: { en: 'Real-Time PCR, Syndromic Panels & NGS Overview', ar: 'تقنيات PCR واللوحات التشخيصية والتسلسل الجيني' },
            duration: { en: 'Weeks 03–06', ar: 'الأسابيع 03–06' },
            summary: { en: 'Ct interpretation, viral load monitoring, and structured molecular reporting.', ar: 'تفسير منحنيات Ct، ومتابعة الحمل الفيروسي، وصياغة التقارير.' },
          },
        ],
        enrollmentNotice: { en: 'Admissions open for preliminary registration.', ar: 'التسجيل المبدئي متاح عبر نموذج التقديم.' },
      },
    ],
    availableCourses: [
      {
        id: 'lab-med-micro-full',
        code: 'LAB-M01',
        title: { en: 'Clinical & Diagnostic Microbiology (Flagship Division Track)', ar: 'الميكروبيولوجيا السريرية والتشخيصية (المسار التفصيلي)' },
        duration: { en: '8 Weeks · Detailed Division Program', ar: '8 أسابيع · برنامج القسم التفصيلي' },
        level: { en: 'Specialist & Senior Bench', ar: 'التخصصي والأخصائيين' },
        summary: {
          en: 'Full curriculum spanning specimen integrity, culture workup, AST interpretation, resistance mechanisms, and quality assurance.',
          ar: 'منهج متكامل يشمل سلامة العينات والمزارع وتفسير الحساسية الدوائية وآليات المقاومة وضمان الجودة.',
        },
        topics: {
          en: ['Direct microscopy & culture algorithms', 'CLSI/EUCAST AST & resistance detection', 'Mycology, AFB & molecular panels'],
          ar: ['الفحص المجهري وخوارزميات الزراعة', 'اختبارات الحساسية ورصد المقاومة', 'الفطريات والدرن والفحوصات الجزيئية'],
        },
      },
      {
        id: 'lab-med-quality-acc',
        code: 'LAB-Q02',
        title: { en: 'Laboratory Quality Management & Accreditation Readiness', ar: 'إدارة جودة المختبرات والجاهزية للاعتماد' },
        duration: { en: '6 Weeks · Audit & QC Track', ar: '6 أسابيع · مسار التدقيق والجودة' },
        level: { en: 'Quality & Supervisors', ar: 'الجودة والمشرفين' },
        summary: {
          en: 'Operationalizes ISO 15189 clauses, statistical QC, EQA/PT governance, and method verification.',
          ar: 'تطبيق عملي لبنود ISO 15189 وضبط الجودة الإحصائي واختبارات الكفاءة والتحقق من الطرق.',
        },
        topics: {
          en: ['ISO 15189 gap assessment & SOP control', 'Westgard QC & Six Sigma planning', 'Internal audit execution'],
          ar: ['تحليل فجوات ISO 15189 وضبط الوثائق', 'قواعد Westgard وتخطيط سيجما', 'تنفيذ التدقيق الداخلي'],
        },
      },
    ],
    scientificDirectors: [
      {
        name: { en: 'Division Scientific Directors [Pending Confirmation]', ar: 'المديرون العلميون للأقسام [بانتظار التأكيد]' },
        title: { en: 'School of Laboratory Medicine Faculty Leads', ar: 'رؤساء أقسام مدرسة الطب المخبري' },
        role: { en: 'Academic direction across all 5 Laboratory Medicine divisions', ar: 'الإشراف الأكاديمي عبر الأقسام الخمسة للطب المخبري' },
        bio: { en: 'Confirmed names and credentials are published within each division dossier once approved.', ar: 'تُنشر الأسماء والمؤهلات المعتمدة داخل ملف كل قسم فور اعتمادها.' },
        expertise: { en: ['Microbiology', 'Quality Management', 'Parasitology', 'Hematology', 'Molecular Diagnostics'], ar: ['الميكروبيولوجيا', 'الجودة', 'الطفيليات', 'أمراض الدم', 'البيولوجيا الجزيئية'] },
      },
    ],
    boardOfSpeakers: [
      {
        name: { en: 'Board of Speakers [Configurable per Division]', ar: 'هيئة المحاضرين [مخصصة لكل قسم]' },
        title: { en: 'Visiting & Resident Diagnostic Specialists', ar: 'نخبة المحاضرين المتخصصين' },
        role: { en: 'Weekly case seminars & technical bench walkthroughs', ar: 'الندوات الأسبوعية والشروحات التطبيقية' },
        bio: { en: 'Full speaker rosters are published ahead of each cohort start.', ar: 'تُعلن قوائم المحاضرين الكاملة قبل انطلاق كل دفعة.' },
        expertise: { en: ['Clinical Diagnostics', 'Bench Troubleshooting'], ar: ['التشخيص السريري', 'معالجة تحديات المختبر'] },
      },
    ],
    curriculumDetails: [
      {
        code: 'CORE-01',
        title: { en: 'Pre-Analytical & Analytical Diagnostic Governance', ar: 'حوكمة المراحل ما قبل التحليلية والتحليلية' },
        duration: { en: 'Module Series A', ar: 'سلسلة الوحدات أ' },
        summary: { en: 'Specimen quality, biosafety zoning, and bench verification across laboratory units.', ar: 'جودة العينات والسلامة الحيوية والتحقق المخبري عبر وحدات المختبر.' },
      },
      {
        code: 'CORE-02',
        title: { en: 'Division-Specific Clinical Mastery', ar: 'الإتقان السريري المتخصص حسب القسم' },
        duration: { en: 'Module Series B', ar: 'سلسلة الوحدات ب' },
        summary: { en: 'Deep subspecialty training in Microbiology, Parasitology, Hematology, or Molecular Biology.', ar: 'تدريب تخصصي معمق في الميكروبيولوجيا أو الطفيليات أو أمراض الدم أو البيولوجيا الجزيئية.' },
      },
    ],
    prerequisites: {
      en: 'Health, laboratory medicine, or diagnostic science background; exact prerequisites vary by division.',
      ar: 'خلفية في العلوم الصحية أو الطب المخبري أو التشخيص؛ وتختلف المتطلبات الدقيقة حسب القسم.',
    },
    programDuration: {
      en: '5 to 8 weeks per division track · Flexible modular delivery',
      ar: 'من 5 إلى 8 أسابيع لكل مسار قسمي · تعليم مرن بوحدات منظمة',
    },
    credentials: {
      en: 'Competency dossier & transcript (configurable credit hours pending academy approval)',
      ar: 'ملف كفاءة وسجل وحدات (الساعات المعتمدة قابلة للتخصيص لحين الاعتماد)',
    },
    certificateFramework: {
      title: { en: 'Flexible Certificate & Accreditation Framework', ar: 'إطار مرن للشهادات والاعتماد' },
      statusNotice: {
        en: 'Official certificate branding, continuing education credits, and verification rules remain configurable pending VERTEX Academic Board confirmation.',
        ar: 'تبقى مواصفات الشهادات والساعات المعتمدة وآليات التحقق قابلة للتخصيص لحين اعتماد المجلس الأكاديمي.',
      },
      affiliationNote: {
        en: 'External academic affiliations appear only once formally signed.',
        ar: 'تُضاف الارتباطات الأكاديمية الخارجية فقط بعد توثيقها رسمياً.',
      },
    },
    registrationInfo: {
      en: 'Select any of the 5 divisions above—including the full Clinical & Diagnostic Microbiology enrollment module—to inspect curriculum and register.',
      ar: 'اختر أياً من الأقسام الخمسة أعلاه — بما في ذلك نموذج التسجيل التفصيلي للميكروبيولوجيا السريرية — لاستعراض المنهج والتسجيل.',
    },
    relatedResources: [
      { label: { en: 'Laboratory Short Courses', ar: 'دورات المختبرات القصيرة' }, targetPage: 'courses', targetTab: 'short-courses' },
      { label: { en: 'Accreditation Technical Support', ar: 'الدعم الفني للاعتماد' }, targetPage: 'courses', targetTab: 'services', targetService: 'support' },
      { label: { en: 'Guidelines & FAQs', ar: 'الإرشادات والأسئلة الشائعة' }, targetPage: 'guidelines' },
    ],
  },
  {
    id: 'quality-management',
    index: '02',
    code: 'SCH-02',
    name: {
      en: 'VERTEX SCHOOL OF QUALITY MANAGEMENT, PATIENT SAFETY AND ACCREDITATION',
      ar: 'مدرسة إدارة الجودة وسلامة المرضى والاعتماد',
    },
    shortName: {
      en: 'Quality Management, Patient Safety & Accreditation',
      ar: 'إدارة الجودة وسلامة المرضى والاعتماد',
    },
    divisionTagline: {
      en: 'Patient Safety · Healthcare & Laboratory Accreditation · Risk & Clinical Quality Systems',
      ar: 'سلامة المرضى · اعتماد المنشآت والمختبرات · نظم الجودة وإدارة المخاطر',
    },
    overview: {
      en: 'Dedicated to building institutional quality culture—integrating patient safety engineering, clinical risk registers, hospital & laboratory accreditation readiness, and continuous quality improvement methodologies.',
      ar: 'مكرسة لبناء ثقافة الجودة المؤسسية عبر دمج هندسة سلامة المرضى، وسجلات المخاطر السريرية، والجاهزية لاعتماد المستشفيات والمختبرات، ومنهجيات التحسين المستمر.',
    },
    description: {
      en: 'Equips quality directors, patient safety officers, accreditation coordinators, and clinical supervisors with practical governance tools aligned with international safety and quality standards.',
      ar: 'تؤهل مديري الجودة، ومسؤولي سلامة المرضى، ومنسقي الاعتماد، والمشرفين السريريين بأدوات حوكمة تطبيقية متوافقة مع المعايير الدولية.',
    },
    educationalObjectives: {
      en: [
        'Establish proactive patient safety reporting, root-cause analysis (RCA), and FMEA workflows.',
        'Coordinate readiness roadmaps across hospital and laboratory accreditation frameworks (including ISO 15189).',
        'Design measurable quality KPIs, incident learning loops, and audit closure systems.',
      ],
      ar: [
        'بناء مسارات استباقية للإبلاغ عن حوادث السلامة وتحليل السبب الجذري RCA وFMEA.',
        'إدارة خطط الجاهزية لأطر اعتماد المستشفيات والمختبرات بما فيها ISO 15189.',
        'تصميم مؤشرات جودة قابلة للقياس وحلقات تعلم من الحوادث وإغلاق ملاحظات التدقيق.',
      ],
    },
    availablePrograms: {
      en: [
        'Patient Safety Systems & Clinical Risk Governance Track',
        'Healthcare & Laboratory Accreditation Readiness Program',
        'Total Quality Management (TQM) & Continuous Improvement Track',
      ],
      ar: [
        'مسار نظم سلامة المرضى وحوكمة المخاطر السريرية',
        'برنامج الجاهزية لاعتماد المنشآت الصحية والمختبرات',
        'مسار إدارة الجودة الشاملة والتحسين المستمر',
      ],
    },
    divisions: [
      {
        id: 'patient-safety-division',
        code: 'QM-01',
        name: { en: 'Patient Safety Division', ar: 'قسم سلامة المرضى' },
        overview: {
          en: 'Focuses on patient identification safeguards, medication/diagnostic error reduction, root-cause analysis, and safe clinical handoffs.',
          ar: 'يركز على سلامة التعرف على المرضى، وتقليل الأخطاء الدوائية والتشخيصية، وتحليل السبب الجذري، والتسليم السريري الآمن.',
        },
        scientificDirector: {
          name: { en: 'Scientific Director [Slot — Patient Safety]', ar: 'المدير العلمي [مقعد تعريفي — سلامة المرضى]' },
          title: { en: 'Patient Safety Division Lead (To Be Confirmed)', ar: 'رئيس قسم سلامة المرضى (قيد التأكيد)' },
          role: { en: 'Directs patient safety & risk engineering curriculum', ar: 'يشرف على منهج سلامة المرضى وهندسة المخاطر' },
          bio: { en: 'Official biography awaiting academy confirmation.', ar: 'السيرة الرسمية بانتظار التأكيد.' },
          expertise: { en: ['Root Cause Analysis', 'Clinical Risk Frameworks'], ar: ['تحليل السبب الجذري', 'أطر المخاطر السريرية'] },
        },
        boardOfSpeakers: [
          {
            name: { en: 'Speaker [Placeholder — Patient Safety]', ar: 'محاضر [بيانات مؤقتة — سلامة المرضى]' },
            title: { en: 'Quality & Safety Specialist (To Be Confirmed)', ar: 'أخصائي الجودة والسلامة (قيد التأكيد)' },
            role: { en: 'Incident Investigation & Safety Culture', ar: 'تحقيق الحوادث وثقافة السلامة' },
            bio: { en: 'Confirmed speaker roster published prior to intake.', ar: 'تُنشر قائمة المحاضرين قبل بدء الدفعة.' },
            expertise: { en: ['FMEA', 'Sentinel Event Review'], ar: ['تحليل أنماط الفشل', 'مراجعة الأحداث الجسيمة'] },
          },
        ],
        aboutCourse: {
          en: 'Equips healthcare teams to embed non-punitive safety reporting and measurable risk mitigation across clinical departments.',
          ar: 'يمكّن الفرق الصحية من ترسيخ الإبلاغ الآمن عن المخاطر وتقليلها عبر الأقسام السريرية.',
        },
        prerequisites: { en: 'Open to physicians, nurses, pharmacists, lab specialists, and quality officers.', ar: 'متاح للأطباء والتمريض والصيادلة وأخصائيي المختبرات ومسؤولي الجودة.' },
        courseDuration: { en: '5 Weeks · Case & Simulation Track', ar: '5 أسابيع · مسار حالات ومحاكاة' },
        credentials: { en: 'Division record (configurable credit designation)', ar: 'سجل إتمام القسم (ساعات قابلة للتخصيص)' },
        certifications: { en: 'Flexible VERTEX certificate placeholder', ar: 'نموذج شهادة VERTEX المرن' },
        comprehensiveCurriculum: [
          {
            code: 'PS-01',
            title: { en: 'International Patient Safety Goals & Human Factors', ar: 'أهداف سلامة المرضى الدولية والعوامل البشرية' },
            duration: { en: 'Weeks 01–02', ar: 'الأسبوعان 01–02' },
            summary: { en: 'System-based safety design, error traps, and communication handoffs.', ar: 'تصميم النظم الآمنة وتقليل الأخطاء البشرية.' },
          },
          {
            code: 'PS-02',
            title: { en: 'RCA, FMEA & Clinical Risk Registers', ar: 'تحليل السبب الجذري وFMEA وسجلات المخاطر' },
            duration: { en: 'Weeks 03–05', ar: 'الأسابيع 03–05' },
            summary: { en: 'Structured incident investigation and proactive risk scoring.', ar: 'التحقيق المنظم في الحوادث وتقييم المخاطر الاستباقي.' },
          },
        ],
        enrollmentNotice: { en: 'Apply via the Admissions Modal for cohort scheduling.', ar: 'التقديم متاح عبر نموذج الالتحاق.' },
      },
      {
        id: 'accreditation-division',
        code: 'QM-02',
        name: { en: 'Accreditation Division', ar: 'قسم الاعتماد المؤسسي والصحي' },
        overview: {
          en: 'Covers end-to-end accreditation planning, policy alignment, mock survey execution, and tracer methodology for clinics, hospitals, and laboratories.',
          ar: 'يغطي التخطيط الشامل للاعتماد، ومواءمة السياسات، والتدقيق التجريبي، ومنهجية التتبع للعيادات والمستشفيات والمختبرات.',
        },
        scientificDirector: {
          name: { en: 'Scientific Director [Slot — Accreditation]', ar: 'المدير العلمي [مقعد تعريفي — الاعتماد]' },
          title: { en: 'Accreditation Division Lead (To Be Confirmed)', ar: 'رئيس قسم الاعتماد (قيد التأكيد)' },
          role: { en: 'Leads accreditation standards & survey readiness training', ar: 'يشرف على تدريب معايير الاعتماد والجاهزية للمعاينات' },
          bio: { en: 'Official profile pending academy confirmation.', ar: 'الملف الرسمي بانتظار التأكيد.' },
          expertise: { en: ['Tracer Audits', 'Standards Mapping'], ar: ['تدقيق التتبع', 'مواءمة المعايير'] },
        },
        boardOfSpeakers: [
          {
            name: { en: 'Speaker [Placeholder — Healthcare Accreditation]', ar: 'محاضر [بيانات مؤقتة — الاعتماد الصحي]' },
            title: { en: 'Accreditation Assessor (To Be Confirmed)', ar: 'مقيّم اعتماد صحي (قيد التأكيد)' },
            role: { en: 'Mock Survey & CAPA Documentation', ar: 'المعاينة التجريبية وتوثيق التصحيح' },
            bio: { en: 'Confirmed speaker roster published prior to intake.', ar: 'تُعلن قائمة المحاضرين قبل الدفعة.' },
            expertise: { en: ['Policy Governance', 'Audit Closure'], ar: ['حوكمة السياسات', 'إغلاق الملاحظات'] },
          },
        ],
        aboutCourse: {
          en: 'Practical roadmap helping facilities organize multidisciplinary evidence and sustain continuous accreditation compliance.',
          ar: 'خارطة طريق عملية لمساعدة المنشآت على تنظيم الأدلة والحفاظ على استدامة الجاهزية للاعتماد.',
        },
        prerequisites: { en: 'Quality coordinators, department heads, and hospital administrators.', ar: 'منسقو الجودة ورؤساء الأقسام ومديرو المنشآت.' },
        courseDuration: { en: '6 Weeks · Readiness Labs', ar: '6 أسابيع · معامل جاهزية' },
        credentials: { en: 'Division record (credit hours configurable)', ar: 'سجل إتمام القسم' },
        certifications: { en: 'Flexible VERTEX certificate placeholder (no official accreditor claim)', ar: 'نموذج شهادة مرن (لا يدعي سلطة اعتماد رسمية)' },
        comprehensiveCurriculum: [
          {
            code: 'AC-01',
            title: { en: 'Standards Gap Analysis & Policy Architecture', ar: 'تحليل الفجوات وهيكلة السياسات' },
            duration: { en: 'Weeks 01–03', ar: 'الأسابيع 01–03' },
            summary: { en: 'Chapter mapping, evidence indexing, and committee accountability.', ar: 'مطابقة المعايير وفهرسة الأدلة ومسؤوليات اللجان.' },
          },
          {
            code: 'AC-02',
            title: { en: 'Tracer Methodology & Mock Survey Defense', ar: 'منهجية التتبع ومحاكاة المعاينة النهائية' },
            duration: { en: 'Weeks 04–06', ar: 'الأسابيع 04–06' },
            summary: { en: 'Patient/system tracers, staff readiness drills, and post-survey CAPA.', ar: 'تتبع مسار المريض وتهيئة الفرق وخطط التصحيح.' },
          },
        ],
        enrollmentNotice: { en: 'Pairable with Accreditation Technical Support consultation.', ar: 'يمكن ربطها بخدمة الدعم الفني للاعتماد.' },
      },
    ],
    availableCourses: [
      {
        id: 'qm-patient-safety',
        code: 'QMS-101',
        title: { en: 'Clinical Patient Safety & Risk Engineering', ar: 'سلامة المرضى السريرية وهندسة المخاطر' },
        duration: { en: '5 Weeks', ar: '5 أسابيع' },
        level: { en: 'Multidisciplinary', ar: 'متعدد التخصصات' },
        summary: { en: 'Incident learning loops, RCA, FMEA, and safety indicators.', ar: 'حلقات التعلم من الحوادث وتحليل السبب الجذري ومؤشرات السلامة.' },
        topics: { en: ['Safety culture & reporting', 'RCA/FMEA workshops', 'Risk register governance'], ar: ['ثقافة السلامة', 'ورش RCA وFMEA', 'حوكمة المخاطر'] },
      },
      {
        id: 'qm-accreditation',
        code: 'QMS-204',
        title: { en: 'Hospital & Laboratory Accreditation Readiness', ar: 'الجاهزية لاعتماد المستشفيات والمختبرات' },
        duration: { en: '6 Weeks', ar: '6 أسابيع' },
        level: { en: 'Quality & Leadership', ar: 'الجودة والقيادة' },
        summary: { en: 'Gap analysis, tracer audits, and sustainable quality indicator monitoring.', ar: 'تحليل الفجوات وتدقيق التتبع ومراقبة مؤشرات الجودة المستدامة.' },
        topics: { en: ['Gap analysis matrices', 'Tracer simulations', 'CAPA governance'], ar: ['مصفوفات الفجوات', 'محاكاة التتبع', 'حوكمة CAPA'] },
      },
    ],
    scientificDirectors: [
      {
        name: { en: 'Quality School Scientific Director [Pending]', ar: 'المدير العلمي لمدرسة الجودة [قيد التأكيد]' },
        title: { en: 'Chair of Quality Management & Patient Safety', ar: 'رئيس مدرسة إدارة الجودة وسلامة المرضى' },
        role: { en: 'Oversees Patient Safety & Accreditation Divisions', ar: 'يشرف على قسمي سلامة المرضى والاعتماد' },
        bio: { en: 'Official biography awaiting confirmation.', ar: 'السيرة الرسمية بانتظار التأكيد.' },
        expertise: { en: ['Healthcare Quality', 'Accreditation Readiness'], ar: ['الجودة الصحية', 'الجاهزية للاعتماد'] },
      },
    ],
    boardOfSpeakers: [
      {
        name: { en: 'Quality & Safety Speakers [Pending Cohort List]', ar: 'محاضرو الجودة والسلامة [قائمة الدفعة قيد التأكيد]' },
        title: { en: 'Quality & Accreditation Educators', ar: 'محاضرو الجودة والاعتماد' },
        role: { en: 'Facilitate practical audit & safety workshops', ar: 'إدارة ورش التدقيق والسلامة العملية' },
        bio: { en: 'Verified speaker profiles published per cohort.', ar: 'تُنشر ملفات المحاضرين الموثقة لكل دفعة.' },
        expertise: { en: ['ISO 15189', 'Patient Safety'], ar: ['ISO 15189', 'سلامة المرضى'] },
      },
    ],
    curriculumDetails: [
      {
        code: 'QM-MOD1',
        title: { en: 'Patient Safety & Risk Mitigation', ar: 'سلامة المرضى وتقليل المخاطر' },
        duration: { en: 'Weeks 01–03', ar: 'الأسابيع 01–03' },
        summary: { en: 'Proactive safety systems and error prevention frameworks.', ar: 'النظم الاستباقية للسلامة ومنع الأخطاء.' },
      },
      {
        code: 'QM-MOD2',
        title: { en: 'Accreditation Readiness & Audit Governance', ar: 'الجاهزية للاعتماد وحوكمة التدقيق' },
        duration: { en: 'Weeks 04–06', ar: 'الأسابيع 04–06' },
        summary: { en: 'Documentation architecture, mock surveys, and continuous improvement.', ar: 'هندسة الوثائق والمعاينات التجريبية والتحسين المستمر.' },
      },
    ],
    prerequisites: {
      en: 'Open to healthcare quality staff, clinicians, and laboratory supervisors.',
      ar: 'متاحة لكوادر الجودة الصحية والأطباء ومشرفي المختبرات.',
    },
    programDuration: { en: '5 to 6 weeks per division track', ar: 'من 5 إلى 6 أسابيع لكل مسار قسمي' },
    credentials: { en: 'Quality Management Division transcript (credits configurable)', ar: 'سجل وحدات إدارة الجودة (الساعات قابلة للتخصيص)' },
    certificateFramework: {
      title: { en: 'Flexible Certificate & Accreditation Notice', ar: 'إطار الشهادات والاعتماد المرن' },
      statusNotice: {
        en: 'Certificates remain configurable placeholders until formally approved; VERTEX does not claim official accreditation authority unless verified.',
        ar: 'تظل الشهادات بصيغة مرنة لحين اعتمادها؛ ولا تدّعي VERTEX صفة جهة اعتماد رسمية ما لم يُوثق ذلك رسمياً.',
      },
      affiliationNote: { en: 'External affiliations displayed only upon formal confirmation.', ar: 'تُعرض الارتباطات الخارجية عند تأكيدها رسمياً فقط.' },
    },
    registrationInfo: {
      en: 'Individual and hospital quality-team enrollment inquiries accepted year-round.',
      ar: 'يُقبل التسجيل الفردي وطلبات فرق الجودة بالمستشفيات على مدار العام.',
    },
    relatedResources: [
      { label: { en: 'Quality Short Courses (ISO 15189, QC, PT, Verification)', ar: 'دورات الجودة القصيرة' }, targetPage: 'courses', targetTab: 'short-courses' },
      { label: { en: 'Accreditation Technical Support', ar: 'الدعم الفني للاعتماد' }, targetPage: 'courses', targetTab: 'services', targetService: 'support' },
    ],
  },
  {
    id: 'healthcare-informatics',
    index: '03',
    code: 'SCH-03',
    name: {
      en: 'VERTEX SCHOOL OF HEALTHCARE INFORMATICS AND DIGITAL HEALTH',
      ar: 'مدرسة المعلوماتية الصحية والصحة الرقمية',
    },
    shortName: {
      en: 'Healthcare Informatics & Digital Health',
      ar: 'المعلوماتية الصحية والصحة الرقمية',
    },
    divisionTagline: {
      en: 'Digital Health · LIS & EHR Architecture · Clinical Data Analytics · Interoperability',
      ar: 'الصحة الرقمية · أنظمة LIS وEHR · تحليلات البيانات السريرية · التشغيل البيني',
    },
    overview: {
      en: 'Focuses on connecting clinical care and diagnostic laboratories with modern digital health architecture—covering EHR/LIS workflows, HL7/FHIR interoperability, operational data dashboards, telemedicine readiness, and health data security.',
      ar: 'تركز على ربط الرعاية السريرية والمختبرات ببنية الصحة الرقمية الحديثة: أنظمة EHR وLIS، ومعايير HL7/FHIR، ولوحات البيانات التشغيلية، والطب الاتصالي، وأمن البيانات الصحية.',
    },
    description: {
      en: 'Prepares health IT engineers, clinical informaticians, and digital transformation leads to deploy safe, interoperable healthcare systems.',
      ar: 'تؤهل مهندسي تقنية المعلومات الصحية ومختصي المعلوماتية السريرية وقادة التحول الرقمي لتشغيل أنظمة صحية آمنة ومتكاملة.',
    },
    educationalObjectives: {
      en: [
        'Architect reliable clinical and laboratory data flows across EHR, LIS, and diagnostic devices.',
        'Apply healthcare interoperability and data governance standards safely.',
        'Translate operational hospital data into transparent clinical and diagnostic analytics.',
      ],
      ar: [
        'تصميم تدفق موثوق للبيانات بين السجلات الطبية وأنظمة المختبرات والأجهزة.',
        'تطبيق معايير التشغيل البيني وحوكمة البيانات الصحية بأمان.',
        'تحويل بيانات التشغيل إلى تحليلات دقيقة تدعم القرار السريري.',
      ],
    },
    availablePrograms: {
      en: [
        'Digital Health & Clinical Transformation Program',
        'Laboratory & Hospital Information Systems (LIS/EHR) Track',
        'Healthcare Data Analytics & Cyber Governance Track',
      ],
      ar: [
        'برنامج الصحة الرقمية والتحول السريري',
        'مسار أنظمة معلومات المختبرات والمستشفيات (LIS/EHR)',
        'مسار تحليلات البيانات الصحية والحوكمة السيبرانية',
      ],
    },
    divisions: [
      {
        id: 'digital-health-division',
        code: 'HI-01',
        name: { en: 'Digital Health & Clinical Systems Division', ar: 'قسم الصحة الرقمية والأنظمة السريرية' },
        overview: {
          en: 'Integrates EHR/LIS workflow engineering, HL7/FHIR messaging, analyzer interfacing, telehealth governance, and medical data privacy.',
          ar: 'يدمج هندسة أنظمة EHR وLIS، وتبادل الرسائل HL7/FHIR، وربط الأجهزة، وحوكمة الرعاية عن بُعد، وخصوصية البيانات الطبية.',
        },
        scientificDirector: {
          name: { en: 'Scientific Director [Slot — Digital Health]', ar: 'المدير العلمي [مقعد تعريفي — الصحة الرقمية]' },
          title: { en: 'Chair of Healthcare Informatics (To Be Confirmed)', ar: 'رئيس قسم المعلوماتية الصحية (قيد التأكيد)' },
          role: { en: 'Directs digital health architecture & LIS interoperability curricula', ar: 'يشرف على مناهج الصحة الرقمية والتشغيل البيني' },
          bio: { en: 'Official profile pending academy confirmation.', ar: 'الملف الرسمي بانتظار التأكيد.' },
          expertise: { en: ['HL7 / FHIR Interoperability', 'LIS Auto-Verification'], ar: ['معايير HL7 / FHIR', 'التحقق الآلي في LIS'] },
        },
        boardOfSpeakers: [
          {
            name: { en: 'Speaker [Placeholder — Health Informatics]', ar: 'محاضر [بيانات مؤقتة — المعلوماتية الصحية]' },
            title: { en: 'Digital Health Architect (To Be Confirmed)', ar: 'مهندس الصحة الرقمية (قيد التأكيد)' },
            role: { en: 'Clinical Analytics & Cybersecurity Hygiene', ar: 'التحليلات السريرية والأمن السيبراني' },
            bio: { en: 'Confirmed speaker roster published per cohort.', ar: 'تُنشر قائمة المحاضرين لكل دفعة.' },
            expertise: { en: ['Data Dashboards', 'Clinical Endpoint Security'], ar: ['لوحات المؤشرات', 'أمن الأنظمة السريرية'] },
          },
        ],
        aboutCourse: {
          en: 'Bridges clinicians, laboratory specialists, and IT teams to prevent workflow errors and elevate digital readiness.',
          ar: 'يربط بين الأطباء وكوادر المختبرات وفرق التقنية لتقليل أخطاء التشغيل ورفع الجاهزية الرقمية.',
        },
        prerequisites: { en: 'Healthcare practitioners, lab IT coordinators, or health informatics graduates.', ar: 'الممارسون الصحيون ومنسقو تقنية المختبرات وخريجو المعلوماتية الصحية.' },
        courseDuration: { en: '5 Weeks · Architecture Labs', ar: '5 أسابيع · معامل بنية تقنية' },
        credentials: { en: 'Division record (credit hours configurable)', ar: 'سجل إتمام القسم' },
        certifications: { en: 'Flexible VERTEX certificate placeholder', ar: 'نموذج شهادة VERTEX المرن' },
        comprehensiveCurriculum: [
          {
            code: 'DH-01',
            title: { en: 'Clinical & Laboratory Systems Interoperability', ar: 'التشغيل البيني للأنظمة السريرية والمخبرية' },
            duration: { en: 'Weeks 01–03', ar: 'الأسابيع 01–03' },
            summary: { en: 'EHR/LIS data flows, analyzer interfacing, and safe auto-verification rules.', ar: 'تدفق البيانات بين EHR وLIS وربط الأجهزة والتحقق الآلي.' },
          },
          {
            code: 'DH-02',
            title: { en: 'Digital Health Analytics, Privacy & Resilience', ar: 'تحليلات الصحة الرقمية والخصوصية ومرونة الأنظمة' },
            duration: { en: 'Weeks 04–05', ar: 'الأسبوعان 04–05' },
            summary: { en: 'TAT KPIs, access governance, and downtime continuity drills.', ar: 'مؤشرات الأداء وحوكمة الصلاحيات وخطط الانقطاع.' },
          },
        ],
        enrollmentNotice: { en: 'Register interest via the Admissions Modal.', ar: 'سجل اهتمامك عبر نموذج الالتحاق.' },
      },
    ],
    availableCourses: [
      {
        id: 'hi-digital-health',
        code: 'INF-101',
        title: { en: 'Digital Health Systems & LIS Interoperability', ar: 'أنظمة الصحة الرقمية والتشغيل البيني LIS' },
        duration: { en: '5 Weeks', ar: '5 أسابيع' },
        level: { en: 'Health IT & Clinicians', ar: 'تقنية الصحة والممارسين' },
        summary: { en: 'Covers LIS/EHR integration, HL7/FHIR fundamentals, and clinical data safety.', ar: 'يغطي تكامل LIS وEHR وأساسيات HL7/FHIR وأمن البيانات.' },
        topics: { en: ['LIS master dictionaries', 'HL7/ASTM interfacing', 'Downtime resilience'], ar: ['قواميس LIS', 'ربط HL7/ASTM', 'استمرارية العمل'] },
      },
    ],
    scientificDirectors: [
      {
        name: { en: 'Informatics School Scientific Director [Pending]', ar: 'المدير العلمي لمدرسة المعلوماتية [قيد التأكيد]' },
        title: { en: 'Chair of Healthcare Informatics & Digital Health', ar: 'رئيس مدرسة المعلوماتية الصحية والصحة الرقمية' },
        role: { en: 'Academic direction for digital health curricula', ar: 'الإشراف الأكاديمي على مناهج الصحة الرقمية' },
        bio: { en: 'Official biography awaiting confirmation.', ar: 'السيرة الرسمية بانتظار التأكيد.' },
        expertise: { en: ['Digital Health', 'Health Data Governance'], ar: ['الصحة الرقمية', 'حوكمة البيانات الصحية'] },
      },
    ],
    boardOfSpeakers: [
      {
        name: { en: 'Digital Health Speakers [Pending Cohort List]', ar: 'محاضرو الصحة الرقمية [قائمة الدفعة قيد التأكيد]' },
        title: { en: 'Health IT & Analytics Faculty', ar: 'هيئة تدريس التقنية والتحليلات' },
        role: { en: 'Technical demonstrations & architecture clinics', ar: 'العروض التقنية وحلقات البنية الرقمية' },
        bio: { en: 'Published ahead of cohort launch.', ar: 'تُنشر قبل إطلاق الدفعة.' },
        expertise: { en: ['Interoperability', 'Cybersecurity'], ar: ['التشغيل البيني', 'الأمن السيبراني'] },
      },
    ],
    curriculumDetails: [
      {
        code: 'HI-MOD1',
        title: { en: 'Digital Health Infrastructure & Interoperability', ar: 'البنية التحتية للصحة الرقمية والتشغيل البيني' },
        duration: { en: 'Weeks 01–03', ar: 'الأسابيع 01–03' },
        summary: { en: 'System architecture across diagnostics, clinical wards, and telehealth.', ar: 'بنية الأنظمة بين التشخيص والأقسام السريرية والطب الاتصالي.' },
      },
      {
        code: 'HI-MOD2',
        title: { en: 'Clinical Analytics & Information Security', ar: 'التحليلات السريرية وأمن المعلومات' },
        duration: { en: 'Weeks 04–05', ar: 'الأسبوعان 04–05' },
        summary: { en: 'Actionable KPI modeling and patient data protection.', ar: 'نمذجة مؤشرات الأداء وحماية بيانات المرضى.' },
      },
    ],
    prerequisites: {
      en: 'Open to healthcare practitioners, lab super-users, and IT coordinators.',
      ar: 'متاحة للممارسين الصحيين ومشرفي المختبرات ومنسقي تقنية المعلومات.',
    },
    programDuration: { en: '4 to 6 weeks per modular track', ar: 'من 4 إلى 6 أسابيع لكل مسار' },
    credentials: { en: 'Healthcare Informatics transcript (configurable credits)', ar: 'سجل وحدات المعلوماتية الصحية' },
    certificateFramework: {
      title: { en: 'Flexible Certificate Framework', ar: 'إطار الشهادات المرن' },
      statusNotice: { en: 'Certificate format and technical credits configurable pending official confirmation.', ar: 'صيغة الشهادة والساعات التقنية قابلة للتخصيص لحين التأكيد الرسمي.' },
      affiliationNote: { en: 'External affiliations displayed only upon formal agreement.', ar: 'تُعرض الشراكات عند توثيقها رسمياً فقط.' },
    },
    registrationInfo: { en: 'Apply individually or coordinate hospital IT team cohorts.', ar: 'متاح للتسجيل الفردي ومجموعات فرق التقنية بالمستشفيات.' },
    relatedResources: [
      { label: { en: 'IT Short Courses (LIS, Analytics, Security)', ar: 'دورات تقنية المعلومات القصيرة' }, targetPage: 'courses', targetTab: 'short-courses' },
      { label: { en: 'Free Webinars', ar: 'الندوات المجانية' }, targetPage: 'webinars' },
    ],
  },
  {
    id: 'management-leadership',
    index: '04',
    code: 'SCH-04',
    name: {
      en: 'VERTEX SCHOOL OF MANAGEMENT, LEADERSHIP AND GOVERNANCE',
      ar: 'مدرسة الإدارة والقيادة والحوكمة',
    },
    shortName: {
      en: 'Management, Leadership & Governance',
      ar: 'الإدارة والقيادة والحوكمة',
    },
    divisionTagline: {
      en: 'Healthcare Leadership · Clinical & Institutional Governance · Executive Operations',
      ar: 'القيادة الصحية · الحوكمة السريرية والمؤسسية · الإدارة التنفيذية',
    },
    overview: {
      en: 'Prepares medical directors, laboratory heads, nursing leaders, and healthcare executives to lead multidisciplinary teams, establish accountable clinical governance boards, and align strategic operations with sustainable quality.',
      ar: 'تؤهل المديرين الطبيين، ورؤساء المختبرات، وقيادات التمريض، والمديرين التنفيذيين لقيادة الفرق متعددة التخصصات، وترسيخ الحوكمة السريرية، ومواءمة العمليات الاستراتيجية مع الجودة المستدامة.',
    },
    description: {
      en: 'Combines executive healthcare management, leadership communication, institutional governance charters, and resource stewardship without diluting clinical priorities.',
      ar: 'تجمع بين الإدارة الصحية التنفيذية ومهارات القيادة ومواثيق الحوكمة المؤسسية وإدارة الموارد بما يخدم الأولويات السريرية.',
    },
    educationalObjectives: {
      en: [
        'Strengthen executive decision-making across hospital and diagnostic service lines.',
        'Establish clear clinical governance structures, committee accountability, and ethical oversight.',
        'Develop strategic leadership capabilities for multidisciplinary healthcare teams.',
      ],
      ar: [
        'تعزيز اتخاذ القرار التنفيذي في المستشفيات والمراكز التشخيصية.',
        'ترسيخ هياكل الحوكمة السريرية ومسؤوليات اللجان والرقابة الأخلاقية.',
        'تطوير قدرات القيادة الاستراتيجية للفرق الصحية متعددة التخصصات.',
      ],
    },
    availablePrograms: {
      en: [
        'Healthcare Leadership & Change Management Program',
        'Clinical & Institutional Governance Track',
        'Executive Operations & Strategic Healthcare Management',
      ],
      ar: [
        'برنامج القيادة الصحية وإدارة التغيير',
        'مسار الحوكمة السريرية والمؤسسية',
        'الإدارة التنفيذية والتخطيط الاستراتيجي الصحي',
      ],
    },
    divisions: [
      {
        id: 'leadership-division',
        code: 'ML-01',
        name: { en: 'Leadership Division', ar: 'قسم القيادة الصحية' },
        overview: {
          en: 'Focuses on multidisciplinary team leadership, departmental change management, conflict resolution, and executive medical communication.',
          ar: 'يركز على قيادة الفرق متعددة التخصصات، وإدارة التغيير بالأقسام، وحل النزاعات، والتواصل القيادي الطبي.',
        },
        scientificDirector: {
          name: { en: 'Scientific Director [Slot — Healthcare Leadership]', ar: 'المدير العلمي [مقعد تعريفي — القيادة الصحية]' },
          title: { en: 'Leadership Division Lead (To Be Confirmed)', ar: 'رئيس قسم القيادة (قيد التأكيد)' },
          role: { en: 'Leads executive healthcare leadership curriculum', ar: 'يشرف على منهج القيادة الصحية التنفيذية' },
          bio: { en: 'Official profile pending academy confirmation.', ar: 'الملف الرسمي بانتظار التأكيد.' },
          expertise: { en: ['Medical Leadership', 'Change Management'], ar: ['القيادة الطبية', 'إدارة التغيير'] },
        },
        boardOfSpeakers: [
          {
            name: { en: 'Speaker [Placeholder — Executive Leadership]', ar: 'محاضر [بيانات مؤقتة — القيادة التنفيذية]' },
            title: { en: 'Healthcare Executive Advisor (To Be Confirmed)', ar: 'مستشار القيادة الصحية (قيد التأكيد)' },
            role: { en: 'Team Dynamics & Strategic Planning', ar: 'ديناميكيات الفرق والتخطيط الاستراتيجي' },
            bio: { en: 'Published ahead of cohort launch.', ar: 'يُنشر قبل انطلاق الدفعة.' },
            expertise: { en: ['Departmental Strategy', 'Coaching'], ar: ['استراتيجية الأقسام', 'التوجيه القيادي'] },
          },
        ],
        aboutCourse: {
          en: 'Practical leadership workshops built for clinicians transitioning into departmental chair and medical director responsibilities.',
          ar: 'ورش قيادية عملية للأطباء والأخصائيين المنتقلين إلى مهام رئاسة الأقسام والإدارة الطبية.',
        },
        prerequisites: { en: 'Practicing healthcare professionals or emerging department leads.', ar: 'الممارسون الصحيون والمرشحون لقيادة الأقسام.' },
        courseDuration: { en: '5 Weeks · Executive Seminars', ar: '5 أسابيع · ندوات تنفيذية' },
        credentials: { en: 'Division record (configurable credits)', ar: 'سجل إتمام القسم' },
        certifications: { en: 'Flexible VERTEX certificate placeholder', ar: 'نموذج شهادة VERTEX المرن' },
        comprehensiveCurriculum: [
          {
            code: 'LD-01',
            title: { en: 'Leading Multidisciplinary Clinical & Lab Teams', ar: 'قيادة الفرق السريرية والمخبرية متعددة التخصصات' },
            duration: { en: 'Weeks 01–03', ar: 'الأسابيع 01–03' },
            summary: { en: 'Delegation, psychological safety, and performance alignment.', ar: 'التفويض وبناء الثقة المهنية ومواءمة الأداء.' },
          },
          {
            code: 'LD-02',
            title: { en: 'Strategic Operations & Change Execution', ar: 'العمليات الاستراتيجية وتنفيذ التغيير' },
            duration: { en: 'Weeks 04–05', ar: 'الأسبوعان 04–05' },
            summary: { en: 'Capacity planning, stakeholder alignment, and service growth.', ar: 'تخطيط الطاقة الاستيعابية وإشراك المعنيين وتطوير الخدمات.' },
          },
        ],
        enrollmentNotice: { en: 'Submit application via Admissions Modal.', ar: 'التقديم عبر نموذج الالتحاق.' },
      },
      {
        id: 'governance-division',
        code: 'ML-02',
        name: { en: 'Governance Division', ar: 'قسم الحوكمة السريرية والمؤسسية' },
        overview: {
          en: 'Addresses hospital board structures, clinical governance charters, compliance accountability, ethical oversight, and transparent KPI reporting.',
          ar: 'يتناول هياكل مجالس الإدارة الصحية، ومواثيق الحوكمة السريرية، ومساءلة الامتثال، والرقابة الأخلاقية، وتقارير المؤشرات.',
        },
        scientificDirector: {
          name: { en: 'Scientific Director [Slot — Clinical Governance]', ar: 'المدير العلمي [مقعد تعريفي — الحوكمة السريرية]' },
          title: { en: 'Governance Division Lead (To Be Confirmed)', ar: 'رئيس قسم الحوكمة (قيد التأكيد)' },
          role: { en: 'Directs clinical & corporate healthcare governance modules', ar: 'يشرف على وحدات الحوكمة السريرية والمؤسسية' },
          bio: { en: 'Official profile pending academy confirmation.', ar: 'الملف الرسمي بانتظار التأكيد.' },
          expertise: { en: ['Clinical Governance', 'Board Accountability'], ar: ['الحوكمة السريرية', 'مساءلة الإدارة'] },
        },
        boardOfSpeakers: [
          {
            name: { en: 'Speaker [Placeholder — Governance]', ar: 'محاضر [بيانات مؤقتة — الحوكمة]' },
            title: { en: 'Governance & Policy Specialist (To Be Confirmed)', ar: 'مختص الحوكمة والسياسات (قيد التأكيد)' },
            role: { en: 'Committee Charters & Compliance Review', ar: 'مواثيق اللجان ومراجعة الامتثال' },
            bio: { en: 'Published ahead of cohort launch.', ar: 'يُنشر قبل انطلاق الدفعة.' },
            expertise: { en: ['Policy Frameworks', 'Ethical Oversight'], ar: ['أطر السياسات', 'الرقابة الأخلاقية'] },
          },
        ],
        aboutCourse: {
          en: 'Establishes crystal-clear governance charters linking frontline clinical outcomes to board-level decision-making.',
          ar: 'يرسخ مواثيق حوكمة واضحة تربط جودة الممارسة الميدانية بقرارات الإدارة العليا.',
        },
        prerequisites: { en: 'Medical directors, quality chairs, and senior managers.', ar: 'المديرون الطبيون ورؤساء الجودة والقيادات العليا.' },
        courseDuration: { en: '5 Weeks · Governance Case Briefs', ar: '5 أسابيع · ملفات حالات الحوكمة' },
        credentials: { en: 'Division record (configurable credits)', ar: 'سجل إتمام القسم' },
        certifications: { en: 'Flexible VERTEX certificate placeholder', ar: 'نموذج شهادة VERTEX المرن' },
        comprehensiveCurriculum: [
          {
            code: 'GV-01',
            title: { en: 'Clinical Governance Pillars & Committee Charters', ar: 'ركائز الحوكمة السريرية ومواثيق اللجان' },
            duration: { en: 'Weeks 01–03', ar: 'الأسابيع 01–03' },
            summary: { en: 'Credentialing, clinical audit oversight, and escalation matrices.', ar: 'اعتماد الكوادر والرقابة السريرية ومصفوفات التصعيد.' },
          },
          {
            code: 'GV-02',
            title: { en: 'Institutional Accountability & Value Alignment', ar: 'المساءلة المؤسسية والمواءمة الاستراتيجية' },
            duration: { en: 'Weeks 04–05', ar: 'الأسبوعان 04–05' },
            summary: { en: 'Board KPI packs, ethical decision logs, and regulatory readiness.', ar: 'تقارير الأداء التنفيذية وسجلات القرار الأخلاقي.' },
          },
        ],
        enrollmentNotice: { en: 'Register via the Admissions Modal.', ar: 'التسجيل عبر نموذج الالتحاق.' },
      },
    ],
    availableCourses: [
      {
        id: 'ml-exec-leadership',
        code: 'MGT-101',
        title: { en: 'Healthcare Executive Leadership & Change', ar: 'القيادة الصحية التنفيذية وإدارة التغيير' },
        duration: { en: '5 Weeks', ar: '5 أسابيع' },
        level: { en: 'Executive Track', ar: 'مسار تنفيذي' },
        summary: { en: 'Covers team leadership, operational planning, and organizational alignment.', ar: 'يغطي قيادة الفرق والتخطيط التشغيلي والمواءمة التنظيمية.' },
        topics: { en: ['Leadership styles in healthcare', 'Change execution', 'Departmental KPIs'], ar: ['أنماط القيادة الصحية', 'تنفيذ التغيير', 'مؤشرات الأقسام'] },
      },
      {
        id: 'ml-clinical-gov',
        code: 'MGT-205',
        title: { en: 'Clinical & Institutional Governance', ar: 'الحوكمة السريرية والمؤسسية' },
        duration: { en: '5 Weeks', ar: '5 أسابيع' },
        level: { en: 'Directors & Boards', ar: 'المديرون والمجالس' },
        summary: { en: 'Board accountability, committee structures, and ethical oversight.', ar: 'مساءلة مجالس الإدارة وهياكل اللجان والرقابة الأخلاقية.' },
        topics: { en: ['Governance charters', 'Clinical audit governance', 'Risk oversight'], ar: ['مواثيق الحوكمة', 'حوكمة التدقيق السريري', 'الرقابة على المخاطر'] },
      },
    ],
    scientificDirectors: [
      {
        name: { en: 'Management & Governance Director [Pending]', ar: 'المدير العلمي للإدارة والحوكمة [قيد التأكيد]' },
        title: { en: 'Chair of Management, Leadership & Governance', ar: 'رئيس مدرسة الإدارة والقيادة والحوكمة' },
        role: { en: 'Academic oversight of Leadership & Governance divisions', ar: 'الإشراف الأكاديمي على قسمي القيادة والحوكمة' },
        bio: { en: 'Official profile pending academy confirmation.', ar: 'الملف الرسمي بانتظار التأكيد.' },
        expertise: { en: ['Healthcare Governance', 'Executive Leadership'], ar: ['الحوكمة الصحية', 'القيادة التنفيذية'] },
      },
    ],
    boardOfSpeakers: [
      {
        name: { en: 'Leadership & Governance Speakers [Pending Cohort List]', ar: 'محاضرو القيادة والحوكمة [قائمة الدفعة قيد التأكيد]' },
        title: { en: 'Executive & Governance Advisors', ar: 'مستشارو الإدارة والحوكمة' },
        role: { en: 'Lead executive case roundtables', ar: 'إدارة حلقات النقاش التنفيذية' },
        bio: { en: 'Published ahead of cohort launch.', ar: 'تُنشر قبل انطلاق الدفعة.' },
        expertise: { en: ['Hospital Strategy', 'Governance'], ar: ['استراتيجية المستشفيات', 'الحوكمة'] },
      },
    ],
    curriculumDetails: [
      {
        code: 'ML-MOD1',
        title: { en: 'Leadership & Operational Execution', ar: 'القيادة والتنفيذ التشغيلي' },
        duration: { en: 'Weeks 01–03', ar: 'الأسابيع 01–03' },
        summary: { en: 'Departmental leadership, resource alignment, and communication.', ar: 'قيادة الأقسام ومواءمة الموارد والتواصل الفعال.' },
      },
      {
        code: 'ML-MOD2',
        title: { en: 'Clinical & Corporate Governance', ar: 'الحوكمة السريرية والمؤسسية' },
        duration: { en: 'Weeks 04–05', ar: 'الأسبوعان 04–05' },
        summary: { en: 'Accountability frameworks, committee charters, and compliance.', ar: 'أطر المساءلة ومواثيق اللجان والامتثال.' },
      },
    ],
    prerequisites: {
      en: 'Designed for healthcare directors, department supervisors, and aspiring leaders.',
      ar: 'مصممة لمديري المنشآت الصحية ومشرفي الأقسام والقادة الواعدين.',
    },
    programDuration: { en: '5 weeks per division track', ar: '5 أسابيع لكل مسار قسمي' },
    credentials: { en: 'Executive School transcript (credits configurable)', ar: 'سجل وحدات مدرسة الإدارة والقيادة' },
    certificateFramework: {
      title: { en: 'Flexible Certificate & Affiliation Framework', ar: 'إطار الشهادات والارتباطات المرن' },
      statusNotice: { en: 'Certificate format and executive credits configurable pending official confirmation.', ar: 'صيغة الشهادة والساعات التنفيذية قابلة للتخصيص لحين الاعتماد الرسمي.' },
      affiliationNote: { en: 'External affiliations displayed only upon formal agreement.', ar: 'تُعرض الشراكات عند توثيقها رسمياً فقط.' },
    },
    registrationInfo: { en: 'Open for individual executive enrollment and institutional leadership cohorts.', ar: 'التسجيل متاح للأفراد والدفعات القيادية بالمؤسسات الصحية.' },
    relatedResources: [
      { label: { en: 'Health Economics Short Courses', ar: 'دورات اقتصاديات الصحة القصيرة' }, targetPage: 'courses', targetTab: 'short-courses' },
      { label: { en: 'Guidelines & Academic Policies', ar: 'الإرشادات والسياسات الأكاديمية' }, targetPage: 'guidelines' },
    ],
  },
];

export const SHORT_COURSES: ShortCourse[] = [
  // A. LABORATORY SCIENCE
  {
    id: 'sc-lab-quality',
    code: 'LAB-SC-01',
    category: 'laboratory',
    relatedSchool: 'laboratory-medicine',
    subcategoryTag: { en: 'Laboratory Science · Quality', ar: 'علوم المختبرات · الجودة' },
    title: { en: 'Quality in Clinical Laboratories', ar: 'الجودة في المختبرات السريرية' },
    description: {
      en: 'Foundational short course covering daily bench quality practices, specimen turnaround accountability, pre-analytical checkpoints, and audit-ready documentation.',
      ar: 'دورة قصيرة تأسيسية تغطي ممارسات الجودة اليومية في المختبر، ومؤشرات زمن الإنجاز، وضوابط المرحلة ما قبل التحليلية، والتوثيق الجاهز للتدقيق.',
    },
    image: labImg,
    imageAlt: 'Clinical laboratory diagnostic quality bench workflow',
    instructor: { en: 'Placeholder Instructor — Clinical Laboratory Quality Specialist', ar: 'محاضر تعريفي — أخصائي جودة المختبرات (قيد التأكيد)' },
    duration: { en: '3 Weeks · 12 Focused Hours', ar: '3 أسابيع · 12 ساعة مركزة' },
    learningObjectives: {
      en: [
        'Prevent common pre-analytical and post-analytical specimen errors.',
        'Maintain compliant SOP version logs and bench calibration records.',
        'Monitor daily laboratory quality indicators with clear escalation thresholds.',
      ],
      ar: [
        'منع الأخطاء الشائعة في المرحلتين ما قبل وما بعد التحليلية.',
        'إدارة سجلات الإجراءات القياسية SOP ومعايرة الأجهزة بدقة.',
        'متابعة مؤشرات الجودة اليومية ووضع حدود واضحة للتصعيد.',
      ],
    },
    topics: {
      en: ['Specimen integrity & rejection workflows', 'Daily temperature & reagent verification', 'Turnaround Time (TAT) & critical value logs', 'Corrective follow-up templates'],
      ar: ['سلامة العينات ومعايير القبول والرفض', 'سجلات الحرارة والكواشف والتحقق اليومي', 'زمن الإنجاز وإبلاغ القيم الحرجة', 'نماذج المتابعة التصحيحية'],
    },
    prerequisites: { en: 'Open to medical laboratory technologists, pathologists, and quality trainees.', ar: 'متاحة لأخصائيي وفنيي المختبرات الطبية ومتدربي الجودة.' },
    certificateInfo: { en: 'Certificate of Completion (accreditation status configurable by VERTEX Academic Board).', ar: 'شهادة إتمام (تخضع الساعات والاعتماد لتخصيص المجلس الأكاديمي).' },
  },
  {
    id: 'sc-lab-genetics',
    code: 'LAB-SC-02',
    category: 'laboratory',
    relatedSchool: 'laboratory-medicine',
    subcategoryTag: { en: 'Laboratory Science · Genetics', ar: 'علوم المختبرات · الوراثة' },
    title: { en: 'Diagnostic Genetics Essentials', ar: 'أساسيات علم الوراثة التشخيصي' },
    description: {
      en: 'Focused primer on clinical cytogenetics, PCR workflows, molecular assay controls, and contamination prevention in genetic testing suites.',
      ar: 'دورة مكثفة في الوراثة الخلوية السريرية، ومسارات PCR، وضوابط الفحوصات الجزيئية، ومنع التلوث داخل مختبرات التحاليل الوراثية.',
    },
    schematicKey: 'genetics',
    instructor: { en: 'Placeholder Instructor — Molecular & Clinical Geneticist', ar: 'محاضر تعريفي — استشاري الوراثة الجزيئية (قيد التأكيد)' },
    duration: { en: '4 Weeks · 16 Focused Hours', ar: '4 أسابيع · 16 ساعة مركزة' },
    learningObjectives: {
      en: ['Structure unidirectional molecular lab zones.', 'Evaluate nucleic acid purity and amplification controls.', 'Summarize genetics results clearly.'],
      ar: ['تنظيم مناطق العمل الجزيئي أحادية الاتجاه.', 'تقييم نقاء الأحماض النووية وضوابط التضخيم.', 'صياغة تقارير التحاليل الوراثية بدقة.'],
    },
    topics: {
      en: ['DNA/RNA extraction integrity', 'Real-time PCR curve troubleshooting', 'NGS workflow checkpoints', 'Molecular contamination prevention'],
      ar: ['سلامة استخلاص DNA/RNA', 'تفسير منحنيات PCR ومعالجة الأعطال', 'نقاط التحقق في التسلسل الجيني', 'منع التلوث المتبادل'],
    },
    prerequisites: { en: 'Basic laboratory science or molecular biology background recommended.', ar: 'يفضل وجود خلفية أساسية في علوم المختبرات أو البيولوجيا الجزيئية.' },
    certificateInfo: { en: 'Certificate of Completion (credit designation placeholder pending confirmation).', ar: 'شهادة إتمام (تحديد الساعات بصفة مبدئية لحين التأكيد).' },
  },
  {
    id: 'sc-lab-facility',
    code: 'LAB-SC-03',
    category: 'laboratory',
    relatedSchool: 'laboratory-medicine',
    subcategoryTag: { en: 'Laboratory Science · Facility Design', ar: 'علوم المختبرات · تصميم المنشآت' },
    title: { en: 'Laboratory Facility Design & Biosafety', ar: 'تصميم المنشآت المخبرية والسلامة الحيوية' },
    description: {
      en: 'Practical architecture and safety engineering guide for planning new medical laboratories or renovating diagnostic benches, airflow, and containment zones.',
      ar: 'دليل تطبيقي لهندسة وتخطيط المختبرات الطبية الجديدة أو تطوير القاعات القائمة، وتدفق الهواء، ومناطق الاحتواء الآمن.',
    },
    image: architectureImg,
    imageAlt: 'Clinical facility architecture and diagnostic room layout',
    instructor: { en: 'Placeholder Instructor — Laboratory Planning & Biosafety Lead', ar: 'محاضر تعريفي — خبير تخطيط المختبرات والسلامة الحيوية (قيد التأكيد)' },
    duration: { en: '3 Weeks · 12 Focused Hours', ar: '3 أسابيع · 12 ساعة مركزة' },
    learningObjectives: {
      en: ['Map clean-to-contaminated workflow paths.', 'Specify biosafety cabinet placement & airflow gradients.', 'Plan utility redundancy for cold storage & IT racks.'],
      ar: ['تخطيط مسارات العمل من المناطق النظيفة إلى الملوثة.', 'تحديد مواقع كابينات السلامة وفروق الضغط الهوائي.', 'تخطيط بدائل الطاقة والتبريد والشبكات.'],
    },
    topics: {
      en: ['Spatial zoning across lab sections', 'HVAC air-change & pressure basics', 'Ergonomic bench sizing & lighting', 'Waste segregation & BSL checklists'],
      ar: ['التوزيع المكاني لأقسام المختبر', 'أساسيات التكييف وفروق الضغط', 'معايير راحة العمل والإضاءة', 'فرز النفايات وقوائم السلامة الحيوية'],
    },
    prerequisites: { en: 'Designed for lab directors, quality leads, biomedical engineers, and clinic founders.', ar: 'مصممة لمديري المختبرات ومسؤولي الجودة ومهندسي الأجهزة الطبية.' },
    certificateInfo: { en: 'Certificate of Completion (configurable institutional certification template).', ar: 'شهادة إتمام (نموذج قابل للتخصيص وفق سياسة الأكاديمية).' },
  },
  {
    id: 'sc-lab-parasitology',
    code: 'LAB-SC-04',
    category: 'laboratory',
    relatedSchool: 'laboratory-medicine',
    subcategoryTag: { en: 'Laboratory Science · Parasitology', ar: 'علوم المختبرات · الطفيليات' },
    title: { en: 'Clinical Parasitology Diagnostics', ar: 'تشخيص الطفيليات السريرية' },
    description: {
      en: 'High-clarity visual training on stool, blood, and tissue parasite identification, concentration protocols, and eliminating microscopic artifacts.',
      ar: 'تدريب بصري عالي الدقة على تشخيص طفيليات البراز والدم والأنسجة، وتقنيات التركيز، وتجنب الخلط مع الشوائب المجهرية.',
    },
    schematicKey: 'parasitology',
    instructor: { en: 'Placeholder Instructor — Senior Parasitology Educator', ar: 'محاضر تعريفي — أستاذ الطفيليات السريرية (قيد التأكيد)' },
    duration: { en: '4 Weeks · 14 Focused Hours', ar: '4 أسابيع · 14 ساعة مركزة' },
    learningObjectives: {
      en: ['Execute concentration procedures consistently.', 'Distinguish pathogenic parasites from artifacts.', 'Document micrometer measurements accurately.'],
      ar: ['تنفيذ إجراءات التركيز بدقة موحدة.', 'التمييز بين الطفيليات الممرضة والشوائب.', 'توثيق القياسات المجهرية الدقيقة.'],
    },
    topics: {
      en: ['Wet mounts & iodine staining', 'Protozoa cysts vs. trophozoite markers', 'Helminth ova morphology', 'Malaria & hemoparasite blood smears'],
      ar: ['الفحص الرطب وصبغة اليود', 'مفاتيح التمييز للأوليات المعوية', 'مورفولوجيا بويضات الديدان', 'مسحات الملاريا وطفيليات الدم'],
    },
    prerequisites: { en: 'Suitable for clinical microbiologists, lab technicians, and pathology residents.', ar: 'مناسبة لأخصائيي وفنيي الأحياء الدقيقة والمختبرات والأطباء المقيمين.' },
    certificateInfo: { en: 'Certificate of Completion (credits pending VERTEX confirmation).', ar: 'شهادة إتمام (تخضع الساعات للتأكيد الأكاديمي الرسمي).' },
  },

  // B. QUALITY
  {
    id: 'sc-qual-iso15189',
    code: 'QAL-SC-01',
    category: 'quality',
    relatedSchool: 'quality-management',
    subcategoryTag: { en: 'Quality · ISO 15189', ar: 'الجودة · ISO 15189' },
    title: { en: 'ISO 15189 Practical Implementation', ar: 'التطبيق العملي لمعيار ISO 15189' },
    description: {
      en: 'Step-by-step operational guide to translating ISO 15189 requirements into compliant SOPs, risk matrices, personnel training files, and internal audits.',
      ar: 'دليل تشغيلي متدرج لتحويل متطلبات معيار ISO 15189 إلى إجراءات قياسية ومصفوفات مخاطر وملفات كفاءة وتدقيق داخلي فعّال.',
    },
    schematicKey: 'iso15189',
    instructor: { en: 'Placeholder Instructor — ISO 15189 Lead Assessor', ar: 'محاضر تعريفي — مقيّم رئيسي لمعيار ISO 15189 (قيد التأكيد)' },
    duration: { en: '4 Weeks · 16 Focused Hours', ar: '4 أسابيع · 16 ساعة مركزة' },
    learningObjectives: {
      en: ['Conduct an ISO 15189 gap analysis.', 'Build a CAPA tracking loop.', 'Prepare management review KPI packs.'],
      ar: ['إجراء تحليل فجوات لبنود المعيار.', 'بناء دورة متابعة الإجراءات التصحيحية.', 'إعداد تقارير مراجعة الإدارة.'],
    },
    topics: {
      en: ['Governance requirements overview', 'Equipment & reagent traceability', 'Pre-to-post analytical process control', 'Internal audit planning & closure'],
      ar: ['المتطلبات الهيكلية والحوكمة', 'تتبع الأجهزة والكواشف', 'ضبط العمليات من الطلب حتى النتيجة', 'تخطيط وإغلاق التدقيق الداخلي'],
    },
    prerequisites: { en: 'Basic laboratory operations familiarity recommended.', ar: 'معرفة أساسيات العمل المخبري كافية.' },
    certificateInfo: { en: 'Certificate of Completion (external accreditation alignment pending confirmation).', ar: 'شهادة إتمام (المواءمة الخارجية قيد التأكيد الرسمي).' },
  },
  {
    id: 'sc-qual-qc',
    code: 'QAL-SC-02',
    category: 'quality',
    relatedSchool: 'quality-management',
    subcategoryTag: { en: 'Quality · QC', ar: 'الجودة · ضبط الجودة' },
    title: { en: 'Quality Control (QC) & Westgard Mastery', ar: 'ضبط الجودة الداخلي (QC) وقواعد Westgard' },
    description: {
      en: 'Hands-on mastery of Internal Quality Control charts, peer mean/SD verification, Westgard rule selection, and troubleshooting out-of-control runs.',
      ar: 'تدريب تطبيقي على مخططات ضبط الجودة الداخلي، وحساب المتوسط والانحراف المعياري، وتطبيق قواعد Westgard ومعالجة الانحرافات.',
    },
    schematicKey: 'qc',
    instructor: { en: 'Placeholder Instructor — Analytical Quality & Statistics Lead', ar: 'محاضر تعريفي — خبير الجودة التحليلية (قيد التأكيد)' },
    duration: { en: '3 Weeks · 12 Focused Hours', ar: '3 أسابيع · 12 ساعة مركزة' },
    learningObjectives: {
      en: ['Construct and interpret Levey-Jennings charts.', 'Differentiate random noise from systematic drift.', 'Apply Six Sigma QC frequency planning.'],
      ar: ['إنشاء وتفسير مخططات Levey-Jennings.', 'التمييز بين الأخطاء العشوائية والمنهجية.', 'تطبيق تخطيط ستة سيجما لضبط الجودة.'],
    },
    topics: {
      en: ['In-house SD and CV% calculation', 'Westgard warning vs. rejection rules', 'Lot-to-lot reagent shift troubleshooting', 'Documenting QC failures safely'],
      ar: ['حساب الانحراف المعياري ومعامل التباين', 'قواعد التحذير والرفض في Westgard', 'معالجة تغيرات تشغيلات الكواشف', 'توثيق رفض التشغيل قبل اعتماد النتائج'],
    },
    prerequisites: { en: 'Recommended for clinical chemists, hematologists, and QC coordinators.', ar: 'موصى بها لأخصائيي المختبرات ومنسقي الجودة.' },
    certificateInfo: { en: 'Certificate of Completion (VERTEX modular quality framework placeholder).', ar: 'شهادة إتمام (وفق الإطار المرن في VERTEX).' },
  },
  {
    id: 'sc-qual-pt',
    code: 'QAL-SC-03',
    category: 'quality',
    relatedSchool: 'quality-management',
    subcategoryTag: { en: 'Quality · PT / EQA', ar: 'الجودة · اختبارات الكفاءة' },
    title: { en: 'Proficiency Testing (PT) & EQA Management', ar: 'إدارة اختبارات الكفاءة (PT) والتقييم الخارجي' },
    description: {
      en: 'End-to-end management of External Quality Assessment programs, Z-score and SDI interpretation, inter-laboratory comparisons, and CAPA closure.',
      ar: 'الإدارة المتكاملة لبرامج التقييم الخارجي للجودة، وقراءة مؤشرات Z-score وSDI، والمقارنات بين المختبرات، وإغلاق الملاحظات.',
    },
    schematicKey: 'pt',
    instructor: { en: 'Placeholder Instructor — EQA Program Coordinator', ar: 'محاضر تعريفي — منسق برامج التقييم الخارجي (قيد التأكيد)' },
    duration: { en: '2 Weeks · 8 Focused Hours', ar: 'أسبوعان · 8 ساعات مركزة' },
    learningObjectives: {
      en: ['Process PT specimens identically to patient samples.', 'Interpret Z-score, Bias%, and SDI trends.', 'Design alternative accuracy verification schemes.'],
      ar: ['معالجة عينات الكفاءة بنفس مسار عينات المرضى.', 'تفسير مؤشرات Z-score وSDI والانحياز.', 'تصميم بدائل التقييم للفحوصات غير المغطاة.'],
    },
    topics: {
      en: ['PT program scope & frequency', 'Blind handling & clerical error checks', 'Analyzing consecutive EQA cycle trends', 'CAPA root-cause reporting'],
      ar: ['تحديد نطاق برامج اختبارات الكفاءة', 'المعالجة المحايدة ومنع الأخطاء الكتابية', 'تحليل اتجاهات الدورات المتتالية', 'تقارير السبب الجذري'],
    },
    prerequisites: { en: 'Open to all clinical laboratory personnel and quality officers.', ar: 'متاحة لجميع كوادر المختبرات ومسؤولي الجودة.' },
    certificateInfo: { en: 'Certificate of Completion (credits subject to academy confirmation).', ar: 'شهادة إتمام (تخضع الساعات للتأكيد الرسمي).' },
  },
  {
    id: 'sc-qual-verification',
    code: 'QAL-SC-04',
    category: 'quality',
    relatedSchool: 'quality-management',
    subcategoryTag: { en: 'Quality · Verification', ar: 'الجودة · التحقق' },
    title: { en: 'Method Verification & Analytical Validation', ar: 'التحقق من الطرق المخبرية وتقييم الأداء' },
    description: {
      en: 'Stepwise walkthrough of quantitative and qualitative verification studies—repeatability, intermediate precision, method comparison, linearity, and LoD.',
      ar: 'شرح تطبيقي لدراسات التحقق الكمية والنوعية: التكرارية، والدقة المتوسطة، ومقارنة الأجهزة، والخطية، وحد الكشف.',
    },
    schematicKey: 'verification',
    instructor: { en: 'Placeholder Instructor — Method Validation Specialist', ar: 'محاضر تعريفي — خبير التحقق من الطرق المخبرية (قيد التأكيد)' },
    duration: { en: '4 Weeks · 16 Focused Hours', ar: '4 أسابيع · 16 ساعة مركزة' },
    learningObjectives: {
      en: ['Plan verification protocols aligned with CLSI designs.', 'Evaluate precision, bias, and total allowable error.', 'Compile audit-ready verification sign-off reports.'],
      ar: ['تخطيط بروتوكولات التحقق وفق CLSI.', 'تقييم الدقة والانحياز والخطأ الكلي المسموح.', 'إعداد تقارير الاعتماد النهائية للتحقق.'],
    },
    topics: {
      en: ['Verification vs. full validation', 'Precision & method comparison studies', 'AMR & carryover verification', 'Qualitative sensitivity & specificity'],
      ar: ['الفرق بين التحقق والاعتماد الكامل', 'دراسات الدقة والمقارنة', 'مدى القياس والترحيل', 'الحساسية والنوعية للفحوصات النوعية'],
    },
    prerequisites: { en: 'Recommended for senior laboratory specialists and technical supervisors.', ar: 'موصى بها لأخصائيي المختبرات الأول والمشرفين الفنيين.' },
    certificateInfo: { en: 'Certificate of Completion (configurable VERTEX verification credential).', ar: 'شهادة إتمام (ضمن سلسلة التحقق في VERTEX).' },
  },

  // C. IT
  {
    id: 'sc-it-lis',
    code: 'ITI-SC-01',
    category: 'it',
    relatedSchool: 'healthcare-informatics',
    subcategoryTag: { en: 'IT · LIS Systems', ar: 'تقنية المعلومات · أنظمة المختبرات' },
    title: { en: 'Laboratory Information Systems (LIS) Administration', ar: 'إدارة أنظمة معلومات المختبرات (LIS)' },
    description: {
      en: 'Bridges laboratory operations and IT engineering—covering master test dictionaries, analyzer interfacing, middleware rules, and clinical audit trails.',
      ar: 'تربط بين تشغيل المختبر وهندسة التقنية: قواميس الفحوصات، وربط الأجهزة، وقواعد البرمجيات الوسيطة، وسجلات التدقيق.',
    },
    image: studioImg,
    imageAlt: 'Digital healthcare workstation and diagnostic informatics studio',
    instructor: { en: 'Placeholder Instructor — Health & Laboratory Informatics Architect', ar: 'محاضر تعريفي — مهندس المعلوماتية الصحية (قيد التأكيد)' },
    duration: { en: '4 Weeks · 14 Focused Hours', ar: '4 أسابيع · 14 ساعة مركزة' },
    learningObjectives: {
      en: ['Structure test catalogs and barcode routing.', 'Monitor HL7/ASTM bidirectional interface queues.', 'Validate auto-verification rules safely.'],
      ar: ['بناء قواميس الفحوصات وتوجيه الباركود.', 'متابعة سجلات الربط HL7/ASTM.', 'اختبار واعتماد قواعد التحقق الآلي.'],
    },
    topics: {
      en: ['Order-to-result LIS lifecycle', 'Bidirectional analyzer interfacing', 'Delta checks & auto-verification', 'Downtime continuity protocols'],
      ar: ['دورة حياة الطلب والنتيجة في LIS', 'ربط أجهزة التحليل ثنائي الاتجاه', 'فحوصات التغير والتحقق الآلي', 'خطط العمل عند توقف النظام'],
    },
    prerequisites: { en: 'Designed for lab IT coordinators, super-users, and biomedical informatics staff.', ar: 'مصممة لمنسقي تقنية المختبرات والمعلوماتية الطبية.' },
    certificateInfo: { en: 'Certificate of Completion (configurable short-course credential).', ar: 'شهادة إتمام (نموذج مبدئي لشهادات الدورات القصيرة).' },
  },
  {
    id: 'sc-it-analytics',
    code: 'ITI-SC-02',
    category: 'it',
    relatedSchool: 'healthcare-informatics',
    subcategoryTag: { en: 'IT · Clinical Analytics', ar: 'تقنية المعلومات · التحليلات' },
    title: { en: 'Healthcare Data Analytics & KPI Dashboards', ar: 'تحليلات البيانات الصحية ولوحات المؤشرات' },
    description: {
      en: 'Practical short course teaching healthcare and lab managers how to clean operational exports, model turnaround bottlenecks, and present clear KPI dashboards.',
      ar: 'دورة تطبيقية لتعليم مديري الصحة والمختبرات تنظيف البيانات التشغيلية، وتحليل اختناقات زمن الإنجاز، وبناء لوحات مؤشرات واضحة.',
    },
    image: cardiologyImg,
    imageAlt: 'Clinical data precision and diagnostic visualization console',
    instructor: { en: 'Placeholder Instructor — Clinical Data & Operations Analyst', ar: 'محاضر تعريفي — محلل البيانات السريرية (قيد التأكيد)' },
    duration: { en: '3 Weeks · 12 Focused Hours', ar: '3 أسابيع · 12 ساعة مركزة' },
    learningObjectives: {
      en: ['Clean and de-identify operational exports responsibly.', 'Calculate median/90th-percentile TAT metrics.', 'Build decision-ready quality dashboards.'],
      ar: ['تنظيف البيانات وإزالة الهوية الشخصية بأمان.', 'حساب مؤشرات زمن الإنجاز الدقيقة.', 'تصميم لوحات مؤشرات لدعم القرارات.'],
    },
    topics: {
      en: ['Data hygiene & KPI definitions', 'Collect-to-verify TAT decomposition', 'Reagent & utilization forecasting', 'Clear executive chart design'],
      ar: ['تهيئة البيانات وتعريفات المؤشرات', 'تفكيك زمن الإنجاز التشغيلي', 'التنبؤ باستهلاك الكواشف والتشغيل', 'تصميم لوحات عرض واضحة'],
    },
    prerequisites: { en: 'Basic familiarity with spreadsheets or hospital operational reports.', ar: 'معرفة أساسية بجداول البيانات أو تقارير التشغيل.' },
    certificateInfo: { en: 'Certificate of Completion (credit hours confirmed upon cohort release).', ar: 'شهادة إتمام (تُؤكد الساعات عند إطلاق الدفعة).' },
  },
  {
    id: 'sc-it-cybersecurity',
    code: 'ITI-SC-03',
    category: 'it',
    relatedSchool: 'healthcare-informatics',
    subcategoryTag: { en: 'IT · Security & Governance', ar: 'تقنية المعلومات · الأمن والحوكمة' },
    title: { en: 'Medical Systems Security & Health Data Governance', ar: 'أمن الأنظمة الطبية وحوكمة البيانات الصحية' },
    description: {
      en: 'Essential cybersecurity hygiene and data governance principles for clinics, laboratories, and connected diagnostic workstations.',
      ar: 'مبادئ أساسية للأمن السيبراني وحوكمة البيانات للمختبرات والعيادات ومحطات الأجهزة التشخيصية المتصلة بالشبكة.',
    },
    schematicKey: 'cybersecurity',
    instructor: { en: 'Placeholder Instructor — Healthcare Information Security Lead', ar: 'محاضر تعريفي — مختص أمن المعلومات الصحية (قيد التأكيد)' },
    duration: { en: '3 Weeks · 10 Focused Hours', ar: '3 أسابيع · 10 ساعات مركزة' },
    learningObjectives: {
      en: ['Audit user roles and shared workstation risks.', 'Separate clinical analyzer VLANs from office networks.', 'Prepare ransomware & offline continuity playbooks.'],
      ar: ['مراجعة صلاحيات المستخدمين والأجهزة المشتركة.', 'فصل شبكات الأجهزة الطبية عن الشبكات الإدارية.', 'إعداد خطط استمرارية الخدمة عند الطوارئ السيبرانية.'],
    },
    topics: {
      en: ['Least-privilege clinical role design', 'Connected analyzer endpoint hardening', 'Immutable backups & recovery drills', 'Digital consent & audit trails'],
      ar: ['تطبيق مبدأ الحد الأدنى للوصول', 'تأمين الأجهزة المخبرية المتصلة', 'النسخ الاحتياطي واختبارات الاستعادة', 'سجلات المراجعة الرقمية والسرية'],
    },
    prerequisites: { en: 'Suitable for clinic managers, lab supervisors, and healthcare IT coordinators.', ar: 'مناسبة لمديري العيادات ومشرفي المختبرات ومنسقي تقنية المعلومات.' },
    certificateInfo: { en: 'Certificate of Completion (configurable VERTEX certificate framework).', ar: 'شهادة إتمام (ضمن الإطار المرن للشهادات في VERTEX).' },
  },

  // D. HEALTH ECONOMICS (Preserved from Reference Image 1 — kept distinct until confirmed)
  {
    id: 'sc-he-value-hta',
    code: 'HEC-SC-01',
    category: 'health-economics',
    relatedSchool: 'management-leadership',
    subcategoryTag: { en: 'Health Economics · HTA & Value', ar: 'اقتصاديات الصحة · التقييم والقيمة' },
    title: { en: 'Health Economics & Value-Based Care Modeling', ar: 'اقتصاديات الصحة ونمذجة الرعاية القائمة على القيمة' },
    description: {
      en: 'Preserved from the initial academy structure: introduces Health Technology Assessment (HTA), cost-effectiveness ratios (ICER/QALY), and budget impact appraisal for healthcare investments.',
      ar: 'فئة محفوظة من الهيكل المبدئي للأكاديمية: تقدم تقييم التكنولوجيا الصحية (HTA)، ونسب التكلفة والفعالية، وتحليل الأثر المالي للاستثمارات الصحية.',
    },
    schematicKey: 'economics',
    instructor: { en: 'Placeholder Instructor — Health Economics & HTA Advisor', ar: 'محاضر تعريفي — مستشار اقتصاديات الصحة (قيد التأكيد)' },
    duration: { en: '4 Weeks · 14 Focused Hours', ar: '4 أسابيع · 14 ساعة مركزة' },
    learningObjectives: {
      en: [
        'Apply core economic evaluation metrics (CEA, CUA, BIA) to diagnostic choices.',
        'Evaluate clinical technology investments beyond unit purchase price.',
        'Communicate value-based health economics briefs to executive committees.',
      ],
      ar: [
        'تطبيق مؤشرات التقييم الاقتصادي على البدائل التشخيصية والعلاجية.',
        'تقييم الاستثمارات الصحية بعيداً عن تكلفة الشراء الأولية فقط.',
        'إعداد موجزات القيمة الاقتصادية للجان التنفيذية.',
      ],
    },
    topics: {
      en: ['Opportunity cost & payer/provider perspectives', 'Cost-Effectiveness & Budget Impact frameworks', 'Diagnostic investment ROI modeling', 'Pharmacoeconomics essentials'],
      ar: ['تكلفة الفرصة البديلة ومنظور الممول ومقدم الخدمة', 'أطر التكلفة والفعالية والأثر المالي', 'نمذجة العائد على استثمار التشخيص', 'أساسيات اقتصاديات الدواء'],
    },
    prerequisites: { en: 'Open to healthcare managers, pharmacists, lab directors, and clinicians.', ar: 'متاحة لمديري الصحة والصيادلة ومديري المختبرات والأطباء.' },
    certificateInfo: { en: 'Certificate of Completion (preserved Health Economics short-course placeholder).', ar: 'شهادة إتمام (نموذج مبدئي لدورة اقتصاديات الصحة).' },
  },
  {
    id: 'sc-he-lab-costing',
    code: 'HEC-SC-02',
    category: 'health-economics',
    relatedSchool: 'management-leadership',
    subcategoryTag: { en: 'Health Economics · Costing', ar: 'اقتصاديات الصحة · حساب التكاليف' },
    title: { en: 'Hospital & Laboratory Cost-Per-Test Architecture', ar: 'هيكل التكاليف وحساب تكلفة الفحص في المختبرات والمستشفيات' },
    description: {
      en: 'Practical financial modeling for diagnostic departments: Activity-Based Costing (ABC), reagent-rental evaluation, break-even volumes, and sustainable pricing.',
      ar: 'نمذجة مالية عملية للأقسام التشخيصية: محاسبة التكاليف القائمة على الأنشطة، وتقييم عقود التشغيل، ونقطة التعادل، والتسعير المستدام.',
    },
    schematicKey: 'economics',
    instructor: { en: 'Placeholder Instructor — Healthcare Finance & Costing Specialist', ar: 'محاضر تعريفي — مختص الإدارة المالية الصحية (قيد التأكيد)' },
    duration: { en: '3 Weeks · 12 Focused Hours', ar: '3 أسابيع · 12 ساعة مركزة' },
    learningObjectives: {
      en: ['Separate direct reagent/consumable costs from indirect overhead accurately.', 'Compare reagent-rental vs. capital purchase contracts.', 'Calculate break-even test volumes for new assays.'],
      ar: ['فصل التكاليف المباشرة عن غير المباشرة بدقة.', 'مقارنة عقود التشغيل (Reagent-Rental) بالشراء الرأسمالي.', 'حساب نقطة التعادل لحجم الفحوصات الجديدة.'],
    },
    topics: {
      en: ['Activity-Based Costing per reportable test', 'Analyzer contract & automation ROI', 'Waste reduction & inventory economics', 'Value-based reimbursement overview'],
      ar: ['التكلفة القائمة على الأنشطة لكل فحص', 'العائد على أتمتة المختبرات', 'تقليل الهدر وإدارة المخزون', 'مقدمة في التمويل القائم على القيمة'],
    },
    prerequisites: { en: 'Ideal for laboratory directors, clinic owners, and healthcare finance leads.', ar: 'مناسبة لمديري المختبرات ومؤسسي المراكز وقادة المالية الصحية.' },
    certificateInfo: { en: 'Certificate of Completion (credits configurable pending official confirmation).', ar: 'شهادة إتمام (الساعات قابلة للتخصيص لحين الاعتماد).' },
  },
];

export const HANDS_ON_WORKSHOPS: WorkshopItem[] = [
  {
    id: 'ws-micro-ast',
    code: 'WS-01',
    title: {
      en: 'Practical AST Reading, Resistance Phenotypes & Plate Interpretation',
      ar: 'ورشة تطبيقية في قراءة اختبارات الحساسية الدوائية والأنماط المقاومة',
    },
    overview: {
      en: 'Intensive hands-on practical workshop focused on zone-diameter interpretation, confirmatory ESBL/carbapenemase phenotypic tests, and avoiding reporting pitfalls.',
      ar: 'ورشة عملية مكثفة تركز على قياس مناطق التثبيط، والاختبارات التأكيدية لمقاومة المضادات الحيوية، وتجنب أخطاء التقارير.',
    },
    topics: {
      en: [
        'CLSI / EUCAST plate reading rules & quality control strains',
        'Double-disk synergy, inducible clindamycin & carbapenemase screening',
        'Real plate-image interpretation cases',
      ],
      ar: [
        'قواعد قراءة الأطباق وفق CLSI / EUCAST وسلالات الضبط',
        'الاختبارات التأكيدية للمقاومة البكتيرية',
        'تطبيق عملي على صور أطباق حقيقية',
      ],
    },
    instructor: { en: 'Placeholder Workshop Lead — Clinical Microbiology Practice Faculty', ar: 'مشرف الورشة [بيانات مؤقتة — الميكروبيولوجيا السريرية]' },
    schedule: { en: 'Sample Schedule · Next Cohort Date To Be Announced', ar: 'جدول مبدئي · يُعلن موعد الورشة القادمة لاحقاً' },
    duration: { en: '2 Intensive Days (10 Practical Hours)', ar: 'يومان مكثفان (10 ساعات عملية)' },
    requirements: {
      en: 'Basic microbiology bench familiarity; lab coat/onsite requirements confirmed if delivered in-person.',
      ar: 'إلمام بأساسيات المختبر الميكروبيولوجي؛ وتُحدد اشتراطات الحضور العملي عند تأكيد المقر.',
    },
  },
  {
    id: 'ws-qc-westgard-lab',
    code: 'WS-02',
    title: {
      en: 'Hands-On Levey-Jennings, Westgard Troubleshooting & Verification Spreadsheet Lab',
      ar: 'ورشة عملية لمخططات Levey-Jennings ومعالجة انحرافات Westgard والتحقق',
    },
    overview: {
      en: 'Interactive calculation workshop where participants build QC charts, diagnose simulated out-of-control shifts, and structure method verification sign-off tables.',
      ar: 'ورشة تطبيقية حسابية يبني فيها المتدربون مخططات الجودة، ويشخصون انحرافات الأجهزة المحاكاة، وينظمون جداول اعتماد التحقق.',
    },
    topics: {
      en: [
        'Calculating SD, CV%, Bias%, and Total Allowable Error',
        'Diagnosing random vs. systematic QC errors step-by-step',
        'Structuring EP15/EP09-style verification data sheets',
      ],
      ar: [
        'حساب الانحراف المعياري ومعامل التباين والانحياز',
        'تشخيص الأخطاء العشوائية والمنهجية خطوة بخطوة',
        'بناء جداول دراسات التحقق من الطرق',
      ],
    },
    instructor: { en: 'Placeholder Workshop Lead — Analytical Quality Specialist', ar: 'مشرف الورشة [بيانات مؤقتة — الجودة التحليلية]' },
    schedule: { en: 'Sample Schedule · Date Pending Confirmation', ar: 'جدول مبدئي · الموعد قيد التأكيد' },
    duration: { en: '1 Intensive Day (6 Practical Hours)', ar: 'يوم تدريبي مكثف (6 ساعات عملية)' },
    requirements: {
      en: 'Laptop with spreadsheet software (Excel / LibreOffice Calc) for hands-on exercises.',
      ar: 'حاسوب محمول مزود ببرنامج جداول بيانات لتنفيذ التمارين العملية.',
    },
  },
  {
    id: 'ws-lis-validation',
    code: 'WS-03',
    title: {
      en: 'LIS Auto-Verification Rule Testing & Digital Downtime Drill',
      ar: 'ورشة اختبار قواعد التحقق الآلي في أنظمة LIS ومحاكاة خطط الطوارئ',
    },
    overview: {
      en: 'Practical informatics workshop walking laboratory and IT teams through building safe delta-check logic and rehearsing LIS downtime continuity.',
      ar: 'ورشة معلوماتية عملية لتدريب فرق المختبرات والتقنية على بناء قواعد التحقق الآلي وتجربة خطط استمرارية العمل عند التوقف.',
    },
    topics: {
      en: [
        'Configuring critical value & QC lockout triggers',
        'Testing boundary test cases before production sign-off',
        'Downtime manual order/result reconciliation workflow',
      ],
      ar: [
        'إعداد تنبيهات القيم الحرجة وإيقاف النتائج عند فشل QC',
        'اختبار الحالات الحدية قبل التشغيل الفعلي',
        'آلية مطابقة النتائج بعد استعادة النظام من التوقف',
      ],
    },
    instructor: { en: 'Placeholder Workshop Lead — Health Informatics Specialist', ar: 'مشرف الورشة [بيانات مؤقتة — المعلوماتية الصحية]' },
    schedule: { en: 'Sample Schedule · Date Pending Confirmation', ar: 'جدول مبدئي · الموعد قيد التأكيد' },
    duration: { en: '1 Intensive Day (5 Practical Hours)', ar: 'يوم تدريبي مكثف (5 ساعات عملية)' },
    requirements: {
      en: 'Open to LIS administrators, lab supervisors, and quality coordinators.',
      ar: 'متاحة لمديري أنظمة LIS ومشرفي المختبرات ومنسقي الجودة.',
    },
  },
];

export const SCIENTIFIC_RESOURCES: ScientificResourceItem[] = [
  {
    id: 'res-book-01',
    code: 'LIB-BK-01',
    category: 'books',
    title: {
      en: 'VERTEX Laboratory Quality & Diagnostic Compendium [Pending Approved Publication]',
      ar: 'مرجع VERTEX لجودة المختبرات والتشخيص [بانتظار النشر المعتمد]',
    },
    description: {
      en: 'Catalog slot reserved for VERTEX-authored or academy-approved reference manuals. Only verified, officially approved books will be linked for download.',
      ar: 'خانة مخصصة للكتب والمراجع المعتمدة من الأكاديمية فقط. لن تُنشر روابط تحميل إلا للمواد المصرح بها رسمياً.',
    },
    formatLabel: { en: 'Book Slot · Approval Pending', ar: 'مجلد مرجعي · بانتظار الاعتماد' },
    approvalStatus: { en: 'Awaiting Academy Content Approval', ar: 'بانتظار اعتماد المادة العلمية' },
  },
  {
    id: 'res-guide-01',
    code: 'LIB-SG-01',
    category: 'scientific-guidelines',
    title: {
      en: 'Pre-Analytical Specimen Integrity & Biosafety Checklist Guide [Sample Framework]',
      ar: 'دليل التحقق من سلامة العينات والسلامة الحيوية [إطار استرشادي]',
    },
    description: {
      en: 'Structured reference outline summarizing specimen transport, rejection logs, and biosafety containment checkpoints aligned with academy coursework.',
      ar: 'إطار مرجعي منظم يلخص نقل العينات وسجلات الرفض ونقاط التحقق للسلامة الحيوية المتوافقة مع مقررات الأكاديمية.',
    },
    formatLabel: { en: 'Scientific Guideline · Outline', ar: 'دليل علمي · ملخص إرشادي' },
    approvalStatus: { en: 'Available as Course Outline Preview', ar: 'متاح كمعاينة إرشادية ضمن المنهج' },
  },
  {
    id: 'res-mat-01',
    code: 'LIB-EM-01',
    category: 'educational-materials',
    title: {
      en: 'Clinical Microbiology AST & Plate Interpretation Study Pack [Course Companion]',
      ar: 'حزمة دراسة اختبارات الحساسية وقراءة الأطباق الميكروبيولوجية [مرفق دراسي]',
    },
    description: {
      en: 'Companion educational framework supporting the Clinical & Diagnostic Microbiology Division.',
      ar: 'مادة تعليمية مرافقة لبرنامج قسم الميكروبيولوجيا السريرية والتشخيصية.',
    },
    formatLabel: { en: 'Educational Material · Syllabus Companion', ar: 'مادة تعليمية · مرفق للمنهج' },
    approvalStatus: { en: 'Distributed to Enrolled Division Learners', ar: 'يُوزع للمتدربين المسجلين في القسم' },
  },
  {
    id: 'res-dl-01',
    code: 'LIB-DL-01',
    category: 'downloadable',
    title: {
      en: 'VERTEX Course Syllabus & Registration Packet [Pending Final PDF Upload]',
      ar: 'دليل المقررات ونموذج التسجيل الأكاديمي [بانتظار رفع ملف PDF النهائي]',
    },
    description: {
      en: 'Downloadable resource slot reserved for official approved PDFs once uploaded by the VERTEX academic team.',
      ar: 'خانة مخصصة للملفات القابلة للتنزيل فور رفع النسخ النهائية المعتمدة من الفريق الأكاديمي لـ VERTEX.',
    },
    formatLabel: { en: 'Downloadable Resource · PDF Pending', ar: 'ملف قابل للتنزيل · بانتظار الرفع' },
    approvalStatus: { en: 'Pending Official File Upload', ar: 'بانتظار رفع الملف الرسمي' },
  },
];

export const ACCREDITATION_SUPPORT = {
  title: {
    en: 'Accreditation Technical Support — Ask the Experts',
    ar: 'الدعم الفني للاعتماد — اسأل الخبراء',
  },
  overview: {
    en: 'An advisory consultation desk helping medical laboratories and healthcare organizations organize documentation, prepare internal gap assessments, troubleshoot quality control variances, and structure readiness workflows ahead of formal accreditation audits.',
    ar: 'مكتب استشاري فني يساعد المختبرات الطبية والمنشآت الصحية على تنظيم الوثائق، وإعداد تحليلات الفجوات الداخلية، ومعالجة تباينات ضبط الجودة، وهيكلة خطط الجاهزية قبل المعاينات الرسمية للاعتماد.',
  },
  disclaimer: {
    en: 'Important Institutional Clarification: VERTEX International Academy provides educational guidance and technical readiness consultation only and does not claim official regulatory or accrediting authority unless formally verified and disclosed.',
    ar: 'توضيح مؤسسي مهم: تقدم أكاديمية VERTEX الدولية استشارات تدريبية وفنية لدعم الجاهزية فقط، ولا تدّعي أي صفة تنظيمية أو سلطة اعتماد رسمية ما لم يُوثق ويُعلن ذلك رسمياً.',
  },
  supportAreas: [
    {
      code: 'SUP-01',
      title: { en: 'ISO 15189 Documentation & Gap Analysis', ar: 'توثيق معيار ISO 15189 وتحليل الفجوات' },
      detail: { en: 'Guidance on structuring quality manuals, SOP hierarchies, risk registers, and personnel competency files.', ar: 'توجيه عملي لهيكلة أدلة الجودة وتسلسل الإجراءات القياسية وسجلات المخاطر والكفاءة.' },
    },
    {
      code: 'SUP-02',
      title: { en: 'Method Verification & QC Troubleshooting', ar: 'التحقق من الطرق ومعالجة انحرافات ضبط الجودة' },
      detail: { en: 'Technical review of precision/comparison plans, Westgard rule selection, and EQA/PT CAPA documentation.', ar: 'مراجعة فنية لخطط الدقة والمقارنة واختيار قواعد Westgard وتوثيق الإجراءات التصحيحية لاختبارات الكفاءة.' },
    },
    {
      code: 'SUP-03',
      title: { en: 'Facility Design, Biosafety & Mock Audit Readiness', ar: 'تصميم المنشآت والسلامة الحيوية والتدقيق التجريبي' },
      detail: { en: 'Pre-renovation workflow zoning review and internal mock tracer checklists for hospital and lab teams.', ar: 'مراجعة تخطيط المسارات المخبرية وقوائم التدقيق التجريبي لفرق المستشفيات والمختبرات.' },
    },
    {
      code: 'SUP-04',
      title: { en: 'Patient Safety & Clinical Governance Alignment', ar: 'مواءمة سلامة المرضى والحوكمة السريرية' },
      detail: { en: 'Support structuring safety incident learning loops, critical result policies, and committee charters.', ar: 'دعم بناء حلقات التعلم من حوادث السلامة وسياسات النتائج الحرجة ومواثيق اللجان.' },
    },
  ],
  contactEmail: 'advising@vertex-academy.org',
  contactNote: {
    en: 'Consultation responses are coordinated by VERTEX technical advisors based on submitted facility scope.',
    ar: 'تُنسق الردود الاستشارية من قبل المستشارين الفنيين في VERTEX وفق نطاق المنشأة المقدّم.',
  },
};

export const FREE_WEBINARS: WebinarItem[] = [
  {
    id: 'web-iso15189-readiness',
    code: 'WBN-01',
    status: 'upcoming',
    category: { en: 'Quality & Patient Safety', ar: 'الجودة وسلامة المرضى' },
    schoolRef: 'quality-management',
    title: {
      en: 'From Gap Analysis to Internal Audit: Practical ISO 15189 Roadmap',
      ar: 'من تحليل الفجوات إلى التدقيق الداخلي: خارطة طريق عملية لمعيار ISO 15189',
    },
    summary: {
      en: 'Interactive open session unpacking how clinical laboratories structure document control, risk registers, and pre-audit readiness without operational paralysis.',
      ar: 'جلسة مفتوحة تفاعلية تستعرض كيفية تنظيم المختبرات الطبية لضبط الوثائق وسجلات المخاطر والجاهزية للتدقيق دون تعطيل العمل اليومي.',
    },
    scheduleLabel: { en: 'Sample Schedule · Date Pending Confirmation', ar: 'جدول استرشادي · الموعد قيد التأكيد' },
    dateLabel: { en: 'Upcoming Intake — Sample Slot 01 (TBD)', ar: 'الدفعة القادمة — موعد مبدئي 01 (يُحدد لاحقاً)' },
    timeLabel: { en: '18:00 – 19:30 GMT (Sample Time)', ar: '18:00 – 19:30 بتوقيت غرينتش (توقيت مبدئي)' },
    duration: { en: '90 Minutes (Includes Live Q&A)', ar: '90 دقيقة (تشمل نقاشاً مفتوحاً)' },
    speaker: {
      name: { en: 'Dr. [Sample Speaker 01 — Quality Management]', ar: 'د. [محاضر تعريفي 01 — إدارة الجودة]' },
      role: { en: 'Sample Expert Speaker · Laboratory Quality Assessor', ar: 'متحدث خبير استرشادي · مقيّم جودة المختبرات' },
      bio: {
        en: 'Illustrative speaker slot pending official faculty confirmation for the upcoming open seminar.',
        ar: 'ملف تعريفي استرشادي بانتظار تأكيد اسم المحاضر الرسمي للندوة المفتوحة.',
      },
    },
    agenda: {
      en: [
        '00–25 min: High-impact ISO 15189 transition updates & common audit findings',
        '25–55 min: Building a practical risk & CAPA register on the bench',
        '55–90 min: Live case clinic & attendee Q&A',
      ],
      ar: [
        '00–25 د: أهم متطلبات ISO 15189 وأبرز ملاحظات التدقيق الشائعة',
        '25–55 د: بناء سجل عملي للمخاطر والإجراءات التصحيحية',
        '55–90 د: مناقشة حالات مباشرة وأسئلة الحضور',
      ],
    },
    takeaways: {
      en: [
        'Pre-audit readiness checklist structure',
        'Framework for prioritizing nonconformities by patient-safety impact',
      ],
      ar: [
        'هيكل قائمة تحقق أولية للجاهزية قبل التدقيق',
        'إطار ترتيب أولويات عدم المطابقة وفق أثرها على سلامة المريض',
      ],
    },
  },
  {
    id: 'web-lab-micro-ast',
    code: 'WBN-02',
    status: 'featured',
    category: { en: 'Laboratory Medicine', ar: 'الطب المخبري' },
    schoolRef: 'laboratory-medicine',
    title: {
      en: 'Clinical & Diagnostic Microbiology: Avoiding Common AST Interpretation Pitfalls',
      ar: 'الميكروبيولوجيا السريرية: تجنب الأخطاء الشائعة في تفسير الحساسية الدوائية',
    },
    summary: {
      en: 'Featured open seminar previewing the Clinical & Diagnostic Microbiology Division curriculum—covering QC strains, inducible resistance checks, and selective reporting.',
      ar: 'ندوة مميزة تستعرض منهج قسم الميكروبيولوجيا السريرية: سلالات الضبط، وكشف المقاومة المستحثة، والإبلاغ الانتقائي.',
    },
    scheduleLabel: { en: 'Featured Open Seminar · Sample Schedule', ar: 'ندوة مميزة · جدول استرشادي' },
    dateLabel: { en: 'Featured Cycle — Sample Slot 02 (TBD)', ar: 'الدورة المميزة — موعد مبدئي 02 (يُحدد لاحقاً)' },
    timeLabel: { en: '17:30 – 18:45 GMT (Sample Time)', ar: '17:30 – 18:45 بتوقيت غرينتش (توقيت مبدئي)' },
    duration: { en: '75 Minutes', ar: '75 دقيقة' },
    speaker: {
      name: { en: 'Dr. [Sample Speaker 02 — Clinical Microbiology]', ar: 'د. [محاضر تعريفي 02 — الميكروبيولوجيا السريرية]' },
      role: { en: 'Sample Expert Speaker · Diagnostic Microbiology', ar: 'متحدث خبير استرشادي · الميكروبيولوجيا التشخيصية' },
      bio: {
        en: 'Illustrative speaker profile previewing topics within VERTEX School of Laboratory Medicine.',
        ar: 'ملف متحدث استرشادي يوضح محاور مدرسة الطب المخبري في VERTEX.',
      },
    },
    agenda: {
      en: [
        '00–25 min: Pre-analytical specimen correlation & Gram stain QC',
        '25–55 min: Interpreting tricky AST resistance phenotypes',
        '55–75 min: Interactive Q&A',
      ],
      ar: [
        '00–25 د: مطابقة العينات وضبط جودة صبغة جرام',
        '25–55 د: تفسير الأنماط المقاومة في اختبارات الحساسية',
        '55–75 د: نقاش مفتوح مع الحضور',
      ],
    },
    takeaways: {
      en: [
        'Key AST quality-control verification checkpoints',
        'Preview of the 8-week Clinical & Diagnostic Microbiology division program',
      ],
      ar: [
        'نقاط التحقق الأساسية لضبط جودة اختبارات الحساسية',
        'تعريف تفصيلي ببرنامج قسم الميكروبيولوجيا السريرية (8 أسابيع)',
      ],
    },
  },
  {
    id: 'web-digital-health-lis',
    code: 'WBN-03',
    status: 'upcoming',
    category: { en: 'Healthcare Informatics', ar: 'المعلوماتية الصحية' },
    schoolRef: 'healthcare-informatics',
    title: {
      en: 'LIS Auto-Verification & Digital Health Interoperability Essentials',
      ar: 'أساسيات التحقق الآلي في أنظمة LIS والتشغيل البيني للصحة الرقمية',
    },
    summary: {
      en: 'Explores how diagnostic labs bridge analyzers with EHR and Laboratory Information Systems safely using delta checks, HL7/FHIR rules, and human exception queues.',
      ar: 'تستعرض كيفية ربط أجهزة التحليل بأنظمة EHR وLIS بأمان عبر فحوصات التغير السريري ومعايير HL7/FHIR.',
    },
    scheduleLabel: { en: 'Sample Schedule · Date Pending Confirmation', ar: 'جدول استرشادي · الموعد قيد التأكيد' },
    dateLabel: { en: 'Upcoming Intake — Sample Slot 03 (TBD)', ar: 'الدفعة القادمة — موعد مبدئي 03 (يُحدد لاحقاً)' },
    timeLabel: { en: '19:00 – 20:00 GMT (Sample Time)', ar: '19:00 – 20:00 بتوقيت غرينتش (توقيت مبدئي)' },
    duration: { en: '60 Minutes', ar: '60 دقيقة' },
    speaker: {
      name: { en: 'Eng. [Sample Speaker 03 — Digital Health]', ar: 'م. [محاضر تعريفي 03 — الصحة الرقمية]' },
      role: { en: 'Sample Expert Speaker · LIS & Clinical Interoperability', ar: 'متحدث خبير استرشادي · أنظمة LIS والتشغيل البيني' },
      bio: {
        en: 'Placeholder speaker slot representing the School of Healthcare Informatics and Digital Health.',
        ar: 'ملف متحدث مبدئي يمثل مدرسة المعلوماتية الصحية والصحة الرقمية.',
      },
    },
    agenda: {
      en: [
        '00–20 min: Anatomy of a bidirectional analyzer interface',
        '20–45 min: Designing safe auto-verification & QC lockouts',
        '45–60 min: Open technical Q&A',
      ],
      ar: [
        '00–20 د: مكونات الربط ثنائي الاتجاه مع أجهزة المختبر',
        '20–45 د: تصميم قواعد التحقق الآلي وإيقاف النتائج عند تعطل QC',
        '45–60 د: نقاش تقني مفتوح',
      ],
    },
    takeaways: {
      en: [
        'Checklist for validating LIS auto-verification rules before go-live',
        'Overview of Digital Health & IT Short Courses',
      ],
      ar: [
        'قائمة التحقق لاختبار قواعد التحقق الآلي قبل الإطلاق',
        'نظرة شاملة على دورات الصحة الرقمية وتقنية المعلومات',
      ],
    },
  },
  {
    id: 'web-governance-leadership',
    code: 'WBN-04',
    status: 'previous',
    category: { en: 'Management & Governance', ar: 'الإدارة والحوكمة' },
    schoolRef: 'management-leadership',
    title: {
      en: 'Clinical Governance Charters & Value-Based Laboratory Leadership',
      ar: 'مواثيق الحوكمة السريرية والقيادة الصحية القائمة على القيمة',
    },
    summary: {
      en: 'Previous archive seminar demonstrating how medical directors and laboratory leaders pair governance clarity with sustainable health economics.',
      ar: 'ندوة سابقة ضمن الأرشيف توضح كيف يجمع المديرون الطبيون وقادة المختبرات بين وضوح الحوكمة واستدامة اقتصاديات الصحة.',
    },
    scheduleLabel: { en: 'Previous Session Archive · Sample Record', ar: 'أرشيف الجلسات السابقة · سجل استرشادي' },
    dateLabel: { en: 'Archive Record — Sample Session (Replay Info TBD)', ar: 'أرشيف الجلسات — تسجيل استرشادي (التفاصيل قيد التحديث)' },
    timeLabel: { en: 'On-Demand Summary Available', ar: 'ملخص متاح للمراجعة' },
    duration: { en: '70 Minutes', ar: '70 دقيقة' },
    speaker: {
      name: { en: 'Dr. [Sample Speaker 04 — Leadership & Governance]', ar: 'د. [محاضر تعريفي 04 — القيادة والحوكمة]' },
      role: { en: 'Sample Expert Speaker · Healthcare Governance Advisor', ar: 'متحدث خبير استرشادي · مستشار الحوكمة الصحية' },
      bio: {
        en: 'Illustrative speaker profile archived under Management, Leadership & Governance.',
        ar: 'ملف تعريفي استرشادي محفوظ ضمن أرشيف مدرسة الإدارة والقيادة والحوكمة.',
      },
    },
    agenda: {
      en: [
        '00–25 min: Clinical governance committee accountability models',
        '25–50 min: Linking laboratory quality KPIs to executive leadership',
        '50–70 min: Recorded panel discussion',
      ],
      ar: [
        '00–25 د: نماذج مساءلة لجان الحوكمة السريرية',
        '25–50 د: ربط مؤشرات جودة المختبرات بالقرار التنفيذي',
        '50–70 د: نقاش الجلسة المسجل',
      ],
    },
    takeaways: {
      en: [
        'Core executive dashboard template for clinical & lab committees',
        'Overview of Governance & Health Economics educational tracks',
      ],
      ar: [
        'نموذج مؤشرات تنفيذي للجان السريرية والمخبرية',
        'تعريف بمسارات الحوكمة واقتصاديات الصحة',
      ],
    },
  },
];

export const GUIDELINES_CATEGORIES: GuidelineCategory[] = [
  {
    id: 'student-guidelines',
    index: '01',
    title: { en: 'Student Guidelines', ar: 'إرشادات الطلاب والمتدربين' },
    summary: {
      en: 'Expectations for active participation, patient confidentiality, scholarly integrity, and cohort readiness.',
      ar: 'الضوابط الأساسية للمشاركة الفعالة، وسرية بيانات المرضى، والنزاهة العلمية، والجاهزية الدراسية.',
    },
    items: {
      en: [
        'Respect patient privacy strictly: never share identifiable patient records or un-anonymized specimens during discussions.',
        'Maintain academic integrity across case briefs, peer critiques, and division evaluations.',
        'Notify cohort coordinators ahead of live sessions if clinical shift schedules conflict with attendance.',
        'Verify stable browser, audio, and internet connectivity prior to live seminars.',
      ],
      ar: [
        'الالتزام التام بخصوصية المرضى: يُمنع مشاركة أي بيانات أو عينات تكشف هوية المريض خلال النقاشات.',
        'الحفاظ على الأمانة العلمية في إعداد ملخصات الحالات والتقييمات.',
        'إبلاغ منسق الدفعة مسبقاً عند تعارض المناوبات السريرية مع موعد الندوات المباشرة.',
        'التأكد من جاهزية المتصفح والصوت واتصال الإنترنت قبل الجلسات التفاعلية.',
      ],
    },
  },
  {
    id: 'course-guidelines',
    index: '02',
    title: { en: 'Course Guidelines', ar: 'إرشادات المقررات والدراسة' },
    summary: {
      en: 'Recommended cadence for navigating School divisions, Short Courses, Hands-on Workshops, and course materials.',
      ar: 'الوتيرة الموصى بها لمتابعة أقسام المدارس والدورات القصيرة وورش العمل والمواد العلمية.',
    },
    items: {
      en: [
        'Complete core recorded lectures and syllabus readings ahead of weekly live case clinics.',
        'Review diagnostic plates, QC charts, and verification templates actively rather than passively.',
        'Keep structured question notes per module to address during Board of Speakers Q&A sessions.',
        'Use recorded archives whenever clinical rotations delay synchronous attendance.',
      ],
      ar: [
        'استكمال المحاضرات المسجلة والقراءات الأساسية قبل حلقات النقاش الأسبوعية.',
        'التدرب العملي على قراءة الأطباق ومخططات الجودة ونماذج التحقق.',
        'تدوين الأسئلة بعد كل وحدة لطرحها خلال جلسات هيئة المحاضرين.',
        'الاستفادة من أرشيف التسجيلات عند تعذر الحضور المتزامن.',
      ],
    },
  },
  {
    id: 'registration-instructions',
    index: '03',
    title: { en: 'Registration Instructions', ar: 'تعليمات التسجيل والالتحاق' },
    summary: {
      en: 'Step-by-step sequence from choosing a School, Division, or Short Course to seat confirmation.',
      ar: 'الخطوات المنظمة من اختيار المدرسة أو القسم أو الدورة القصيرة حتى تأكيد المقعد.',
    },
    items: {
      en: [
        'Select your target track under Educational Courses (Schools, Short Courses, Workshops, or Webinars).',
        'Verify prerequisites listed for the specific division (e.g., Clinical & Diagnostic Microbiology).',
        'Use a valid professional or institutional email address so syllabus notices and enrollment follow-ups arrive cleanly.',
        'Do not submit sensitive identity files or card credentials through unencrypted web forms; official verification is handled securely after intake.',
      ],
      ar: [
        'اختر المسار المطلوب ضمن صفحة الدورات التعليمية (المدارس، الدورات القصيرة، ورش العمل، أو الندوات).',
        'تأكد من استيفاء المتطلبات المسبقة للقسم المختار (مثل قسم الميكروبيولوجيا السريرية).',
        'استخدم بريداً مهنياً أو مؤسسياً صحيحاً لضمان وصول إشعارات القبول والمنهج.',
        'لا ترسل صوراً لوثائق حساسة أو بيانات بطاقات دفع عبر النماذج المبدئية؛ يتم التحقق الرسمي لاحقاً عبر القنوات المعتمدة.',
      ],
    },
  },
  {
    id: 'educational-policies',
    index: '04',
    title: { en: 'Educational Policies', ar: 'السياسات التعليمية والتنظيمية' },
    summary: {
      en: 'Transparent governance covering flexible assessment structures, certification status, and privacy safeguards.',
      ar: 'حوكمة شفافة تغطي مرونة أطر التقييم، ووضع الشهادات والاعتماد، وحماية البيانات.',
    },
    items: {
      en: [
        'Assessment methods and passing rubrics remain flexible and are finalized officially inside each cohort syllabus.',
        'Certificates and continuing education credits are issued per confirmed academy policy; external accreditations are shown only once verified.',
        'Ensure your full legal name is entered accurately during enrollment to avoid certificate re-issuance delays.',
        'Learner feedback submitted in Evaluation informs continuous curriculum updates.',
      ],
      ar: [
        'تظل طرق التقييم ومعايير الاجتياز مرنة وتُعتمد رسمياً داخل دليل كل دفعة.',
        'تُصدر الشهادات والساعات وفق السياسة المعتمدة للأكاديمية، وتُعرض الاعتمادات الخارجية فقط عند توثيقها.',
        'تأكد من إدخال الاسم القانوني الصحيح أثناء التسجيل لتفادي تأخر إصدار الشهادات.',
        'تساهم ملاحظات المتدربين في صفحة التقييم في تطوير المناهج باستمرار.',
      ],
    },
  },
  {
    id: 'scientific-guidelines',
    index: '05',
    title: { en: 'Scientific Guidelines', ar: 'الإرشادات والمنهجية العلمية' },
    summary: {
      en: 'Standards of scientific evidence, international reference alignment, and approved resource usage.',
      ar: 'معايير الأدلة العلمية والمواءمة مع المراجع الدولية وضوابط استخدام المواد العلمية.',
    },
    items: {
      en: [
        'Course materials reference recognized international diagnostic and quality standards (e.g., ISO 15189, CLSI/EUCAST principles).',
        'Scientific library downloads are restricted strictly to materials reviewed and approved by VERTEX academic leadership.',
        'Accreditation Technical Support offers advisory readiness guidance and does not replace official regulatory inspection.',
        'Bilingual EN/AR terminology strives to preserve exact international laboratory nomenclature.',
      ],
      ar: [
        'تستند المواد العلمية إلى المعايير التشخيصية ومعايير الجودة الدولية المعتمدة (مثل ISO 15189 وCLSI/EUCAST).',
        'تقتصر مواد المكتبة العلمية القابلة للتنزيل على الإصدارات التي راجعتها واعتمدتها القيادة الأكاديمية.',
        'يقدم الدعم الفني للاعتماد استشارات للجاهزية ولا يحل محل جهات التفتيش أو الاعتماد الرسمية.',
        'يحرص المحتوى ثنائي اللغة على الحفاظ على دقة المصطلحات العلمية والمخبرية.',
      ],
    },
  },
  {
    id: 'faq-support',
    index: '06',
    title: { en: 'Academic Support & Access', ar: 'الدعم الأكاديمي والوصول للمنصة' },
    summary: {
      en: 'How to contact admissions advisors, request institutional cohorts, or switch language/theme modes.',
      ar: 'كيفية التواصل مع المرشدين الأكاديميين، وطلب تسجيل المجموعات، وتبديل اللغة والمظهر.',
    },
    items: {
      en: [
        'Admissions & cohort inquiries: admissions@vertex-academy.org.',
        'Accreditation Technical Support inquiries: advising@vertex-academy.org.',
        'Switch seamlessly between English (LTR) and Arabic (RTL) or Dark and Light modes anytime via the top navigation bar.',
      ],
      ar: [
        'استفسارات القبول والدفعات: admissions@vertex-academy.org.',
        'استفسارات الدعم الفني للاعتماد: advising@vertex-academy.org.',
        'يمكن التبديل في أي وقت بين العربية والإنجليزية أو الوضع الداكن والفاتح من الشريط العلوي.',
      ],
    },
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: {
      en: 'What are the four main Schools of VERTEX International Academy?',
      ar: 'ما هي المدارس الأربع الرئيسية في أكاديمية VERTEX الدولية؟',
    },
    answer: {
      en: 'The four independent schools are: (01) VERTEX School of Laboratory Medicine, (02) VERTEX School of Quality Management, Patient Safety and Accreditation, (03) VERTEX School of Healthcare Informatics and Digital Health, and (04) VERTEX School of Management, Leadership and Governance.',
      ar: 'المدارس الأربع المستقلة هي: (01) مدرسة الطب المخبري، (02) مدرسة إدارة الجودة وسلامة المرضى والاعتماد، (03) مدرسة المعلوماتية الصحية والصحة الرقمية، و(04) مدرسة الإدارة والقيادة والحوكمة.',
    },
  },
  {
    id: 'faq-2',
    question: {
      en: 'How are Short Courses and Health Economics organized?',
      ar: 'كيف تُنظّم الدورات القصيرة وفئة اقتصاديات الصحة؟',
    },
    answer: {
      en: 'Short Courses preserve the four distinct categories from the academy catalog: Laboratory Science (Quality, Genetics, Facility Design, Parasitology), Quality (ISO 15189, QC, PT, Verification), IT, and Health Economics—kept clearly organized with cross-links to related Schools without forcing an unconfirmed merge.',
      ar: 'تحافظ الدورات القصيرة على أربع فئات واضحة: علوم المختبرات (الجودة، الوراثة، تصميم المنشآت، الطفيليات)، والجودة (ISO 15189، QC، PT، التحقق)، وتقنية المعلومات، واقتصاديات الصحة، مع ربطها استرشادياً بالمدارس دون دمج غير مؤكد.',
    },
  },
  {
    id: 'faq-3',
    question: {
      en: 'Which divisions belong to the School of Laboratory Medicine?',
      ar: 'ما هي الأقسام التابعة لمدرسة الطب المخبري؟',
    },
    answer: {
      en: 'It comprises five specialized divisions: Laboratory Quality Management & Accreditation, Clinical & Diagnostic Microbiology (featuring full Director, Speakers, Curriculum, and Enrollment sections), Clinical Parasitology, Hematology & Transfusion Medicine, and Molecular Biology & Diagnostics.',
      ar: 'تضم خمسة أقسام تخصصية: إدارة جودة المختبرات والاعتماد، والميكروبيولوجيا السريرية والتشخيصية (مع تفاصيل المدير العلمي وهيئة المحاضرين والمنهج والتسجيل)، والطفيليات السريرية، وأمراض الدم ونقل الدم، والبيولوجيا الجزيئية والتشخيص.',
    },
  },
  {
    id: 'faq-4',
    question: {
      en: 'Does "Accreditation Technical Support" grant official accreditation certificates?',
      ar: 'هل تمنح خدمة "الدعم الفني للاعتماد" شهادات اعتماد رسمية؟',
    },
    answer: {
      en: 'No. Accreditation Technical Support — Ask the Experts provides advisory training and readiness consultation for laboratories and healthcare facilities. Official regulatory or external accreditation status is only displayed once formally verified.',
      ar: 'لا؛ تقدم خدمة "الدعم الفني للاعتماد — اسأل الخبراء" استشارات تدريبية وفنية لدعم الجاهزية، ولا يتم ادعاء أي صفة اعتماد رسمية أو تنظيمية إلا بعد توثيقها رسمياً.',
    },
  },
  {
    id: 'faq-5',
    question: {
      en: 'How does the Clinical & Diagnostic Microbiology enrollment form handle ID/Passport and Payment Modules?',
      ar: 'كيف يتعامل نموذج التسجيل في الميكروبيولوجيا السريرية مع الهوية/جواز السفر ووحدات الدفع؟',
    },
    answer: {
      en: 'In alignment with privacy and security safeguards, the web form collects only basic reference selections and invoice/payment-module preferences—never requesting sensitive document file uploads or raw payment card numbers on an unverified preview form.',
      ar: 'التزاماً بضوابط الخصوصية والأمان، يجمع النموذج الإلكتروني بيانات التفضيل والالتحاق الأولي فقط دون طلب رفع مستندات حساسة أو إدخال أرقام بطاقات دفع.',
    },
  },
];

export const EVALUATION_TRACKS: EvaluationTrack[] = [
  {
    id: 'course',
    index: '01',
    title: { en: 'Course Evaluation', ar: 'تقييم المقرر العلمي' },
    purpose: {
      en: 'Measures syllabus clarity, scientific currency, alignment between objectives and curriculum modules, and practical workplace applicability.',
      ar: 'يقيس وضوح الخطة الدراسية، وحداثة المادة العلمية، وتوافق الأهداف مع الوحدات، والقيمة التطبيقية في بيئة العمل.',
    },
    prompts: {
      en: [
        'Clarity of curriculum sequencing across modules',
        'Relevance of diagnostic cases, QC scenarios, or technical workshops',
        'Accuracy and helpfulness of course guides and outlines',
      ],
      ar: [
        'وضوح تسلسل الوحدات الدراسية في المنهج',
        'ملاءمة الحالات التشخيصية وأمثلة الجودة وورش العمل',
        'دقة وفائدة الأدلة والملخصات العلمية المرفقة',
      ],
    },
  },
  {
    id: 'student',
    index: '02',
    title: { en: 'Student Feedback', ar: 'ملاحظات وآراء المتدربين' },
    purpose: {
      en: 'Captures direct learner insight on study pacing, workload balance with hospital/lab shifts, and future course or webinar topics.',
      ar: 'يرصد انطباعات المتدربين حول وتيرة الدراسة، وتوازن العبء مع المناوبات، ومقترحات الدورات والندوات القادمة.',
    },
    prompts: {
      en: [
        'Manageability of weekly study pace alongside clinical duties',
        'Clarity of registration instructions and onboarding support',
        'Requested future Short Courses, Workshops, or Webinars',
      ],
      ar: [
        'ملاءمة الوتيرة الأسبوعية مع ساعات العمل السريري أو المخبري',
        'وضوح تعليمات التسجيل والدعم التمهيدي',
        'مقترحات لدورات قصيرة أو ورش عمل أو ندوات مستقبلية',
      ],
    },
  },
  {
    id: 'instructor',
    index: '03',
    title: { en: 'Instructor Evaluation', ar: 'تقييم المحاضرين وهيئة التدريس' },
    purpose: {
      en: 'Gathers constructive feedback on Scientific Directors, Board of Speakers, and Workshop Leads regarding explanation clarity and Q&A depth.',
      ar: 'يجمع التغذية الراجعة البنّاءة حول أداء المديرين العلميين وهيئة المحاضرين ومشرفي الورش من حيث وضوح الشرح وعمق النقاش.',
    },
    prompts: {
      en: [
        'Clarity in explaining complex diagnostic, quality, or technical concepts',
        'Responsiveness and depth during live case Q&A',
        'Constructiveness of feedback on learner questions',
      ],
      ar: [
        'الوضوح في تبسيط المفاهيم التشخيصية والتقنية الدقيقة',
        'جودة التفاعل والإجابات خلال جلسات النقاش المباشرة',
        'فائدة التوجيهات المقدمة على استفسارات المتدربين',
      ],
    },
  },
  {
    id: 'experience',
    index: '04',
    title: { en: 'Educational Experience Assessment', ar: 'تقييم التجربة التعليمية الشاملة' },
    purpose: {
      en: 'Evaluates overall educational impact, platform usability, bilingual EN/AR readability, and alignment with learner career goals.',
      ar: 'يقيم الأثر التعليمي الشامل، وسهولة استخدام المنصة، ووضوح الواجهة باللغتين، ومواءمة التجربة مع الأهداف المهنية للمتدرب.',
    },
    prompts: {
      en: [
        'Ease of navigating Schools, Divisions, Short Courses, and Additional Services',
        'Confidence applying learned workflows in daily clinical or lab practice',
        'Overall satisfaction with VERTEX International Academy',
      ],
      ar: [
        'سهولة التنقل بين المدارس والأقسام والدورات والخدمات الإضافية',
        'الثقة في تطبيق المعارف المكتسبة داخل المختبر أو المنشأة الصحية',
        'الرضا العام عن التجربة التعليمية في أكاديمية VERTEX الدولية',
      ],
    },
  },
];
