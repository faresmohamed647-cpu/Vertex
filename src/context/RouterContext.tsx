import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type {
  AdditionalServiceId,
  CoursesTabId,
  PageId,
  SchoolKey,
} from '../types/academy';

interface RouteState {
  page: PageId;
  coursesTab: CoursesTabId;
  serviceTab: AdditionalServiceId;
  selectedSchoolId: SchoolKey;
  selectedDivisionId: string | null;
  selectedWebinarId: string | null;
}

interface RouterContextValue extends RouteState {
  navigateTo: (
    page: PageId,
    options?: {
      coursesTab?: CoursesTabId;
      serviceTab?: AdditionalServiceId;
      schoolId?: SchoolKey;
      divisionId?: string | null;
      webinarId?: string | null;
      anchorId?: string;
    }
  ) => void;
  setCoursesTab: (tab: CoursesTabId) => void;
  setServiceTab: (service: AdditionalServiceId) => void;
  setSelectedSchoolId: (schoolId: SchoolKey, divisionId?: string | null) => void;
  setSelectedDivisionId: (divisionId: string | null) => void;
  setSelectedWebinarId: (webinarId: string | null) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

const LEGACY_SCHOOL_MAP: Record<string, SchoolKey> = {
  'lab-school': 'laboratory-medicine',
  'quality-school': 'quality-management',
  'iti-school': 'healthcare-informatics',
  'health-economics-school': 'management-leadership',
  'laboratory-medicine': 'laboratory-medicine',
  'quality-management': 'quality-management',
  'healthcare-informatics': 'healthcare-informatics',
  'management-leadership': 'management-leadership',
};

function defaultDivisionForSchool(schoolId: SchoolKey): string | null {
  if (schoolId === 'laboratory-medicine') return 'clinical-microbiology';
  return null;
}

function parseHashRoute(): RouteState {
  const base: RouteState = {
    page: 'home',
    coursesTab: 'schools',
    serviceTab: 'workshops',
    selectedSchoolId: 'laboratory-medicine',
    selectedDivisionId: 'clinical-microbiology',
    selectedWebinarId: null,
  };

  if (typeof window === 'undefined') return base;

  const raw = window.location.hash.replace(/^#/, '').trim();
  if (!raw || raw === 'home') return base;
  if (raw === 'about' || raw === 'about-us') {
    return { ...base, page: 'about' };
  }
  if (raw === 'courses' || raw === 'programs' || raw === 'specialties') {
    return { ...base, page: 'courses', coursesTab: 'schools' };
  }
  if (raw === 'courses/short-courses') {
    return { ...base, page: 'courses', coursesTab: 'short-courses' };
  }
  if (raw === 'courses/webinars') {
    return { ...base, page: 'courses', coursesTab: 'webinars' };
  }
  if (raw.startsWith('courses/services')) {
    const sub = raw.replace('courses/services/', '') as AdditionalServiceId;
    const validServices: AdditionalServiceId[] = ['workshops', 'webinars', 'library', 'support'];
    return {
      ...base,
      page: 'courses',
      coursesTab: 'services',
      serviceTab: validServices.includes(sub) ? sub : 'workshops',
    };
  }
  if (raw.startsWith('courses/schools/')) {
    const rest = raw.replace('courses/schools/', '');
    const [rawSchool, rawDiv] = rest.split('/');
    const mapped = LEGACY_SCHOOL_MAP[rawSchool] || 'laboratory-medicine';
    return {
      ...base,
      page: 'courses',
      coursesTab: 'schools',
      selectedSchoolId: mapped,
      selectedDivisionId: rawDiv || defaultDivisionForSchool(mapped),
    };
  }
  if (raw === 'webinars') {
    return { ...base, page: 'webinars', coursesTab: 'webinars' };
  }
  if (raw.startsWith('webinars/')) {
    return {
      ...base,
      page: 'webinars',
      coursesTab: 'webinars',
      selectedWebinarId: raw.replace('webinars/', ''),
    };
  }
  if (raw === 'guidelines' || raw === 'resources') {
    return { ...base, page: 'guidelines' };
  }
  if (raw === 'evaluation') {
    return { ...base, page: 'evaluation' };
  }
  return base;
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<RouteState>(parseHashRoute);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const syncHash = (next: RouteState) => {
    let hash = `#${next.page}`;
    if (next.page === 'courses') {
      if (next.coursesTab === 'schools') {
        hash = next.selectedDivisionId
          ? `#courses/schools/${next.selectedSchoolId}/${next.selectedDivisionId}`
          : `#courses/schools/${next.selectedSchoolId}`;
      } else if (next.coursesTab === 'services') {
        hash = `#courses/services/${next.serviceTab}`;
      } else {
        hash = `#courses/${next.coursesTab}`;
      }
    } else if (next.page === 'webinars' && next.selectedWebinarId) {
      hash = `#webinars/${next.selectedWebinarId}`;
    }
    if (window.location.hash !== hash) {
      window.history.pushState(null, '', hash);
    }
  };

  const navigateTo: RouterContextValue['navigateTo'] = (page, options) => {
    const nextSchool = options?.schoolId ?? route.selectedSchoolId;
    const nextDivision =
      options?.divisionId !== undefined
        ? options.divisionId
        : options?.schoolId
        ? defaultDivisionForSchool(options.schoolId)
        : route.selectedDivisionId;

    const next: RouteState = {
      page,
      coursesTab: options?.coursesTab ?? (page === 'webinars' ? 'webinars' : route.coursesTab),
      serviceTab: options?.serviceTab ?? route.serviceTab,
      selectedSchoolId: nextSchool,
      selectedDivisionId: nextDivision,
      selectedWebinarId:
        options?.webinarId !== undefined ? options.webinarId : null,
    };
    setRoute(next);
    syncHash(next);

    if (options?.anchorId) {
      window.setTimeout(() => {
        document.getElementById(options.anchorId!)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const setCoursesTab = (tab: CoursesTabId) => {
    setRoute((prev) => {
      const next = { ...prev, page: 'courses' as PageId, coursesTab: tab };
      syncHash(next);
      return next;
    });
  };

  const setServiceTab = (service: AdditionalServiceId) => {
    setRoute((prev) => {
      const next = {
        ...prev,
        page: 'courses' as PageId,
        coursesTab: 'services' as CoursesTabId,
        serviceTab: service,
      };
      syncHash(next);
      return next;
    });
  };

  const setSelectedSchoolId = (schoolId: SchoolKey, divisionId?: string | null) => {
    setRoute((prev) => {
      const next: RouteState = {
        ...prev,
        page: 'courses' as PageId,
        coursesTab: 'schools' as CoursesTabId,
        selectedSchoolId: schoolId,
        selectedDivisionId:
          divisionId !== undefined ? divisionId : defaultDivisionForSchool(schoolId),
      };
      syncHash(next);
      return next;
    });
  };

  const setSelectedDivisionId = (divisionId: string | null) => {
    setRoute((prev) => {
      const next = { ...prev, selectedDivisionId: divisionId };
      syncHash(next);
      return next;
    });
  };

  const setSelectedWebinarId = (webinarId: string | null) => {
    setRoute((prev) => {
      const next = { ...prev, selectedWebinarId: webinarId };
      syncHash(next);
      return next;
    });
  };

  return (
    <RouterContext.Provider
      value={{
        ...route,
        navigateTo,
        setCoursesTab,
        setServiceTab,
        setSelectedSchoolId,
        setSelectedDivisionId,
        setSelectedWebinarId,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return ctx;
}
