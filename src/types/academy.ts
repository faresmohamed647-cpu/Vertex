export type PageId =
  | 'home'
  | 'about'
  | 'courses'
  | 'webinars'
  | 'guidelines'
  | 'evaluation';

export type CoursesTabId = 'schools' | 'short-courses' | 'services' | 'webinars';

export type AdditionalServiceId = 'workshops' | 'webinars' | 'library' | 'support';

export type SchoolKey =
  | 'laboratory-medicine'
  | 'quality-management'
  | 'healthcare-informatics'
  | 'management-leadership';

export type ShortCourseCategoryKey = 'laboratory' | 'quality' | 'it' | 'health-economics';

export type WebinarStatus = 'upcoming' | 'featured' | 'previous';

export interface BilingualText {
  en: string;
  ar: string;
}

export interface BilingualList {
  en: string[];
  ar: string[];
}

export interface LeadershipProfile {
  id: string;
  group: 'executive' | 'advisory' | 'international-advisory';
  fullName: BilingualText;
  academicTitle: BilingualText;
  position: BilingualText;
  biography: BilingualText;
  expertise: BilingualList;
  portraitUrl?: string;
  statusNote: BilingualText;
}

export interface SchoolCurriculumModule {
  code: string;
  title: BilingualText;
  duration: BilingualText;
  summary: BilingualText;
}

export interface SchoolPersonProfile {
  name: BilingualText;
  title: BilingualText;
  role: BilingualText;
  bio: BilingualText;
  expertise: BilingualList;
}

export interface SchoolDivision {
  id: string;
  code: string;
  name: BilingualText;
  overview: BilingualText;
  scientificDirector: SchoolPersonProfile;
  boardOfSpeakers: SchoolPersonProfile[];
  aboutCourse: BilingualText;
  prerequisites: BilingualText;
  courseDuration: BilingualText;
  credentials: BilingualText;
  certifications: BilingualText;
  comprehensiveCurriculum: SchoolCurriculumModule[];
  enrollmentNotice: BilingualText;
  supportsDetailedEnrollment?: boolean;
}

export interface SchoolCourseItem {
  id: string;
  code: string;
  title: BilingualText;
  duration: BilingualText;
  level: BilingualText;
  summary: BilingualText;
  topics: BilingualList;
}

export interface AcademySchool {
  id: SchoolKey;
  index: string;
  code: string;
  name: BilingualText;
  shortName: BilingualText;
  divisionTagline: BilingualText;
  overview: BilingualText;
  description: BilingualText;
  educationalObjectives: BilingualList;
  availablePrograms: BilingualList;
  divisions: SchoolDivision[];
  availableCourses: SchoolCourseItem[];
  scientificDirectors: SchoolPersonProfile[];
  boardOfSpeakers: SchoolPersonProfile[];
  curriculumDetails: SchoolCurriculumModule[];
  prerequisites: BilingualText;
  programDuration: BilingualText;
  credentials: BilingualText;
  certificateFramework: {
    title: BilingualText;
    statusNotice: BilingualText;
    affiliationNote: BilingualText;
  };
  registrationInfo: BilingualText;
  relatedResources: {
    label: BilingualText;
    targetPage: PageId;
    targetTab?: CoursesTabId;
    targetService?: AdditionalServiceId;
  }[];
}

export interface ShortCourse {
  id: string;
  code: string;
  category: ShortCourseCategoryKey;
  relatedSchool?: SchoolKey;
  subcategoryTag: BilingualText;
  title: BilingualText;
  description: BilingualText;
  image?: string;
  imageAlt?: string;
  schematicKey?:
    | 'quality'
    | 'genetics'
    | 'facility'
    | 'parasitology'
    | 'iso15189'
    | 'qc'
    | 'pt'
    | 'verification'
    | 'lis'
    | 'analytics'
    | 'cybersecurity'
    | 'economics';
  instructor: BilingualText;
  duration: BilingualText;
  learningObjectives: BilingualList;
  topics: BilingualList;
  prerequisites: BilingualText;
  certificateInfo: BilingualText;
}

export interface WorkshopItem {
  id: string;
  code: string;
  title: BilingualText;
  overview: BilingualText;
  topics: BilingualList;
  instructor: BilingualText;
  schedule: BilingualText;
  duration: BilingualText;
  requirements: BilingualText;
}

export interface ScientificResourceItem {
  id: string;
  code: string;
  category: 'books' | 'scientific-guidelines' | 'educational-materials' | 'downloadable';
  title: BilingualText;
  description: BilingualText;
  formatLabel: BilingualText;
  approvalStatus: BilingualText;
}

export interface WebinarItem {
  id: string;
  code: string;
  status: WebinarStatus;
  category: BilingualText;
  schoolRef: SchoolKey;
  title: BilingualText;
  summary: BilingualText;
  scheduleLabel: BilingualText;
  dateLabel: BilingualText;
  timeLabel: BilingualText;
  duration: BilingualText;
  speaker: {
    name: BilingualText;
    role: BilingualText;
    bio: BilingualText;
  };
  agenda: BilingualList;
  takeaways: BilingualList;
}

export interface GuidelineCategory {
  id: string;
  index: string;
  title: BilingualText;
  summary: BilingualText;
  items: BilingualList;
}

export interface FaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export interface EvaluationTrack {
  id: 'course' | 'student' | 'instructor' | 'experience';
  index: string;
  title: BilingualText;
  purpose: BilingualText;
  prompts: BilingualList;
}
