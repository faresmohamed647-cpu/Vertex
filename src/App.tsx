import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { RouterProvider, useRouter } from './context/RouterContext';
import { Navbar } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { AboutPage } from './components/AboutPage';
import { EducationalCoursesPage } from './components/EducationalCoursesPage';
import { FreeWebinarsPage } from './components/FreeWebinarsPage';
import { GuidelinesPage } from './components/GuidelinesPage';
import { EvaluationPage } from './components/EvaluationPage';
import { Footer } from './components/Footer';
import { ApplicationModal } from './components/ApplicationModal';

function AcademyShell() {
  const { page } = useRouter();
  const [applyOpen, setApplyOpen] = useState(false);
  const [applyProgram, setApplyProgram] = useState<string | undefined>(undefined);

  const openApplication = (programTitle?: string) => {
    setApplyProgram(programTitle);
    setApplyOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--v-bg)] text-[var(--v-ink)] transition-colors duration-200">
      <Navbar onApplyClick={() => openApplication()} />

      <main className="flex-1">
        {page === 'home' && <HomePage onOpenApply={openApplication} />}
        {page === 'about' && <AboutPage onOpenApply={openApplication} />}
        {page === 'courses' && <EducationalCoursesPage onOpenApply={openApplication} />}
        {page === 'webinars' && <FreeWebinarsPage />}
        {page === 'guidelines' && <GuidelinesPage />}
        {page === 'evaluation' && <EvaluationPage />}
      </main>

      <Footer />

      <ApplicationModal
        key={applyProgram || 'default'}
        isOpen={applyOpen}
        initialProgram={applyProgram}
        onClose={() => setApplyOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <RouterProvider>
          <MotionConfig reducedMotion="user">
            <AcademyShell />
          </MotionConfig>
        </RouterProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
