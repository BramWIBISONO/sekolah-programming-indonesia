import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { LazyMount } from './components/common/LazyMount';

const SpiDigitalSystemSection = lazy(() => import('./components/sections/SpiDigitalSystemSection').then(({ SpiDigitalSystemSection }) => ({ default: SpiDigitalSystemSection })));
import { AlumniUniversitySection } from './components/sections/AlumniUniversitySection';

import { labCategoryByPath } from './data/labCategories';
import { CORPORATE_OVERVIEW_PATH, corporateTrackByPath, isCorporatePath } from './data/corporateTraining';
import { WhatsAppButton } from './components/common/WhatsAppButton';
import { LanguageProvider, useLanguage } from './i18n';
import { ThemeProvider } from './utils/theme';
import { SEO_PAGES, NOINDEX_PREFIXES, CANONICAL_OVERRIDES } from './constants/seo';
import { PhoneCollapse } from './components/common/PhoneCollapse';
import { startClickTracking, trackPageView } from './features/analytics/clickTracker';
import { SPI_CONFIG } from './constants/config';
import { getArticle } from './data/spiArticles';
import { applyPageSeo } from './utils/seo';
import { GROWTH_ENABLED, PARTNER_PATH, RESOURCES_PATH } from './features/growth/api';

// Below-the-fold homepage sections, footer and chatbot load after the hero, so the first screen is not held back.
const ExperienceSection = lazy(() => import('./components/ExperienceSection').then(({ ExperienceSection }) => ({ default: ExperienceSection })));
const LearningJourneySection = lazy(() => import('./components/LearningJourneySection').then(({ LearningJourneySection }) => ({ default: LearningJourneySection })));
const ProgramSection = lazy(() => import('./components/ProgramSection').then(({ ProgramSection }) => ({ default: ProgramSection })));
const StudentProjectsSection = lazy(() => import('./components/StudentProjectsSection').then(({ StudentProjectsSection }) => ({ default: StudentProjectsSection })));
const StatisticSection = lazy(() => import('./components/StatisticSection').then(({ StatisticSection }) => ({ default: StatisticSection })));
const CTASection = lazy(() => import('./components/CTASection').then(({ CTASection }) => ({ default: CTASection })));
const Footer = lazy(() => import('./components/Footer').then(({ Footer }) => ({ default: Footer })));
const WhySPISection = lazy(() => import('./components/sections/WhySPISection').then(({ WhySPISection }) => ({ default: WhySPISection })));
const FAQSection = lazy(() => import('./components/sections/FAQSection').then(({ FAQSection }) => ({ default: FAQSection })));
const PartnershipSection = lazy(() => import('./components/sections/PartnershipSection').then(({ PartnershipSection }) => ({ default: PartnershipSection })));
const ComputationalThinkingSection = lazy(() => import('./components/sections/ComputationalThinkingSection').then(({ ComputationalThinkingSection }) => ({ default: ComputationalThinkingSection })));
const GlobalCodingSection = lazy(() => import('./components/sections/GlobalCodingSection').then(({ GlobalCodingSection }) => ({ default: GlobalCodingSection })));
const OnlineOfflineSection = lazy(() => import('./components/sections/OnlineOfflineSection').then(({ OnlineOfflineSection }) => ({ default: OnlineOfflineSection })));
const LearningExperienceSection = lazy(() => import('./components/sections/LearningExperienceSection').then(({ LearningExperienceSection }) => ({ default: LearningExperienceSection })));
const ParentValueSection = lazy(() => import('./components/sections/ParentValueSection').then(({ ParentValueSection }) => ({ default: ParentValueSection })));
const MentorSection = lazy(() => import('./components/sections/MentorSection').then(({ MentorSection }) => ({ default: MentorSection })));
const ClassroomExperienceSection = lazy(() => import('./components/sections/ClassroomExperienceSection').then(({ ClassroomExperienceSection }) => ({ default: ClassroomExperienceSection })));
const StudentAchievementSection = lazy(() => import('./components/sections/StudentAchievementSection').then(({ StudentAchievementSection }) => ({ default: StudentAchievementSection })));
const HomepagePartnerLogosSection = lazy(() => import('./components/sections/HomepagePartnerLogosSection').then(({ HomepagePartnerLogosSection }) => ({ default: HomepagePartnerLogosSection })));
const FindSPINearYouSection = lazy(() => import('./components/sections/FindSPINearYouSection').then(({ FindSPINearYouSection }) => ({ default: FindSPINearYouSection })));
const CodeversePage = lazy(() => import('./components/discover/CodeversePage').then(({ CodeversePage }) => ({ default: CodeversePage })));
const CodeverseTeaser = lazy(() => import('./components/discover/CodeversePage').then(({ CodeverseTeaser }) => ({ default: CodeverseTeaser })));
const ProgramSelectorSection = lazy(() => import('./components/sections/ProgramSelectorSection').then(({ ProgramSelectorSection }) => ({ default: ProgramSelectorSection })));
const WhySPIVideoSection = lazy(() => import('./components/sections/WhySPIVideoSection').then(({ WhySPIVideoSection }) => ({ default: WhySPIVideoSection })));
const ClassSelectionSection = lazy(() => import('./components/sections/ClassSelectionSection').then(({ ClassSelectionSection }) => ({ default: ClassSelectionSection })));
const ClassRegistrationSection = lazy(() => import('./components/sections/ClassRegistrationSection').then(({ ClassRegistrationSection }) => ({ default: ClassRegistrationSection })));
const WhyCodingAISection = lazy(() => import('./components/sections/WhyCodingAISection').then(({ WhyCodingAISection }) => ({ default: WhyCodingAISection })));
const CurriculumExplorerSection = lazy(() => import('./components/sections/CurriculumExplorerSection').then(({ CurriculumExplorerSection }) => ({ default: CurriculumExplorerSection })));
const Chatbot = lazy(() => import('./components/common/Chatbot').then(({ Chatbot }) => ({ default: Chatbot })));

// Pages load only when visitors navigate to them, keeping the home page bundle small.
const CoreProgramPage = lazy(() => import('./components/pages/CoreProgramPage').then(({ CoreProgramPage }) => ({ default: CoreProgramPage })));
const LabProgramPage = lazy(() => import('./components/pages/LabProgramPage').then(({ LabProgramPage }) => ({ default: LabProgramPage })));
const LabCategoryPage = lazy(() => import('./components/pages/LabCategoryPage').then(({ LabCategoryPage }) => ({ default: LabCategoryPage })));
const CorporateTrainingPage = lazy(() => import('./components/pages/CorporateTrainingPage').then(({ CorporateTrainingPage }) => ({ default: CorporateTrainingPage })));
const EngineeringProgramPage = lazy(() => import('./components/pages/EngineeringProgramPage').then(({ EngineeringProgramPage }) => ({ default: EngineeringProgramPage })));
const InSchoolProgramPage = lazy(() => import('./components/pages/InSchoolProgramPage').then(({ InSchoolProgramPage }) => ({ default: InSchoolProgramPage })));
const AboutPage = lazy(() => import('./components/pages/AboutPage').then(({ AboutPage }) => ({ default: AboutPage })));
const CareerPage = lazy(() => import('./components/pages/CareerPage').then(({ CareerPage }) => ({ default: CareerPage })));
const AILiteracyPage = lazy(() => import('./components/pages/AILiteracyPage').then(({ AILiteracyPage }) => ({ default: AILiteracyPage })));
const OpeningPopup = lazy(() => import('./components/common/OpeningPopup').then(({ OpeningPopup }) => ({ default: OpeningPopup })));
const ProjectsPage = lazy(() => import('./components/pages/ProjectsPage').then(({ ProjectsPage }) => ({ default: ProjectsPage })));
const LearningJourneyPage = lazy(() => import('./components/pages/LearningJourneyPage').then(({ LearningJourneyPage }) => ({ default: LearningJourneyPage })));
const PartnershipPage = lazy(() => import('./components/pages/PartnershipPage').then(({ PartnershipPage }) => ({ default: PartnershipPage })));
const BlogPage = lazy(() => import('./components/pages/BlogPage').then(({ BlogPage }) => ({ default: BlogPage })));
const SpiArticlePage = lazy(() => import('./components/pages/SpiArticlePage').then(({ SpiArticlePage }) => ({ default: SpiArticlePage })));
const JournalPage = lazy(() => import('./components/pages/JournalPage').then(({ JournalPage }) => ({ default: JournalPage })));
const BulletinPage = lazy(() => import('./components/pages/BulletinPage').then(({ BulletinPage }) => ({ default: BulletinPage })));
const AchievementPage = lazy(() => import('./components/pages/AchievementPage').then(({ AchievementPage }) => ({ default: AchievementPage })));
const GalleryPage = lazy(() => import('./components/pages/GalleryPage').then(({ GalleryPage }) => ({ default: GalleryPage })));
const EventsPage = lazy(() => import('./components/pages/EventsPage').then(({ EventsPage }) => ({ default: EventsPage })));
const WorkshopRegisterPage = lazy(() => import('./components/pages/WorkshopRegisterPage').then(({ WorkshopRegisterPage }) => ({ default: WorkshopRegisterPage })));
const EbookPage = lazy(() => import('./features/ebook/EbookPage').then(({ EbookPage }) => ({ default: EbookPage })));
const StudentReportSection = lazy(() => import('./components/sections/StudentReportSection').then(({ StudentReportSection }) => ({ default: StudentReportSection })));
const EbookCtaBand = lazy(() => import('./features/ebook/EbookCtaBand').then(({ EbookCtaBand }) => ({ default: EbookCtaBand })));
const HolidayPage = lazy(() => import('./features/holiday/HolidayPage').then(({ HolidayPage }) => ({ default: HolidayPage })));
const HolidaySuccessPage = lazy(() => import('./features/holiday/HolidaySuccessPage').then(({ HolidaySuccessPage }) => ({ default: HolidaySuccessPage })));
const HourOfCodeRegisterPage = lazy(() => import('./components/pages/HourOfCodeRegisterPage').then(({ HourOfCodeRegisterPage }) => ({ default: HourOfCodeRegisterPage })));
const AILiteracyRegisterPage = lazy(() => import('./components/pages/AILiteracyRegisterPage').then(({ AILiteracyRegisterPage }) => ({ default: AILiteracyRegisterPage })));
const CsrPage = lazy(() => import('./components/pages/CsrPage').then(({ CsrPage }) => ({ default: CsrPage })));
const AdminPage = lazy(() => import('./components/pages/AdminPage').then(({ AdminPage }) => ({ default: AdminPage })));
const ResourcesCtaBand = lazy(() => import('./features/resources/ResourcesCtaBand').then(({ ResourcesCtaBand }) => ({ default: ResourcesCtaBand })));
const FreeResourcesPage = lazy(() => import('./features/resources/FreeResourcesPage').then(({ FreeResourcesPage }) => ({ default: FreeResourcesPage })));
const PartnerPage = lazy(() => import('./features/partner/PartnerPage').then(({ PartnerPage }) => ({ default: PartnerPage })));
const DiscoveryReportPage = lazy(() => import('./components/pages/DiscoveryReportPage').then(({ DiscoveryReportPage }) => ({ default: DiscoveryReportPage })));
const PrivacyPolicyPage = lazy(() => import('./components/pages/PrivacyPolicyPage').then(({ PrivacyPolicyPage }) => ({ default: PrivacyPolicyPage })));

// Modals are requested only after a visitor opens one.
const FreeTrialModal = lazy(() => import('./components/modals/FreeTrialModal').then(({ FreeTrialModal }) => ({ default: FreeTrialModal })));
const ProjectVideoModal = lazy(() => import('./components/modals/ProjectVideoModal').then(({ ProjectVideoModal }) => ({ default: ProjectVideoModal })));

import { StudentProject } from './types';
import { ArrowUp } from 'lucide-react';

/** Vite base path without its trailing slash: '' on Vercel, '/sekolah-programming-indonesia' on the GitHub Pages build. */
const BASE_PATH = import.meta.env.BASE_URL.slice(0, -1);

/** The app path for the current URL, so a page opened directly or after a refresh shows the right screen. */
const pathFromUrl = () => {
  const { pathname } = window.location;
  const rel = BASE_PATH && pathname.startsWith(BASE_PATH) ? pathname.slice(BASE_PATH.length) : pathname;
  // A trailing slash (/holiday/) is the same page as /holiday.
  return rel === '' ? '/' : rel.length > 1 ? rel.replace(/\/+$/, '') || '/' : rel;
};

/** Pages where the opening pop-up stays away: registration forms, the free guides, the games and the admin area. */
const POPUP_QUIET_PREFIXES = [RESOURCES_PATH, PARTNER_PATH, '/admin', '/discover', '/privacy-policy', '/ai-literacy/daftar', '/acara/workshop-series-2026/daftar', '/acara/hour-of-code-2026/daftar', '/holiday', '/ebook'];

function AppContent() {
  const [currentPath, setCurrentPath] = useState<string>(pathFromUrl);
  useEffect(() => {
    const onPop = () => setCurrentPath(pathFromUrl());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const [showIntro, setShowIntro] = useState(() => {
    if (pathFromUrl() !== '/' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    try { return !sessionStorage.getItem('spi-intro'); } catch { return true; }
  });
  useEffect(() => {
    if (!showIntro) return;
    try { sessionStorage.setItem('spi-intro', '1'); } catch { /* Storage is optional. */ }
    const timer = window.setTimeout(() => setShowIntro(false), 1400);
    return () => window.clearTimeout(timer);
  }, [showIntro]);
  const [isTrialModalOpen, setIsTrialModalOpen] = useState<boolean>(false);
  const [isRegistrationMode, setIsRegistrationMode] = useState<boolean>(false);
  const { t } = useLanguage();

  // Counts clicks and page visits per day (counts only, nothing personal). See src/features/analytics/clickTracker.ts.
  useEffect(() => {
    startClickTracking(SPI_CONFIG.CLICK_TRACKER_URL, import.meta.env.VITE_CLICK_TRACKER_DEV === 'true');
  }, []);
  useEffect(() => {
    trackPageView(currentPath);
  }, [currentPath]);

  // Search snippet, share tags and canonical URL for the current page, in the visitor's language.
  // Runs after the page's own effects, so a page's own tab title is replaced by the search title listed in SEO_PAGES.
  useEffect(() => {
    const page = SEO_PAGES[currentPath];
    const article = currentPath.startsWith('/artikel/') ? getArticle(currentPath.slice('/artikel/'.length)) : undefined;
    applyPageSeo({
      path: currentPath,
      title: article ? `${article.title} | Sekolah Programming Indonesia` : page ? t(page.title) : t('seo.home.title'),
      description: article ? article.excerpt : page ? t(page.desc) : t('seo.home.desc'),
      noindex: NOINDEX_PREFIXES.some((prefix) => currentPath === prefix || currentPath.startsWith(prefix + '/')),
      canonicalPath: CANONICAL_OVERRIDES[currentPath],
    });
  }, [currentPath, t]);
  const [selectedTrialTrack, setSelectedTrialTrack] = useState<string>('SPI Core');
  const [selectedVideoProject, setSelectedVideoProject] = useState<StudentProject | null>(null);
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);


  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (path: string) => {
    if (path !== currentPath) window.history.pushState(null, '', `${BASE_PATH}${path}`);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenTrial = (trackName: string = 'SPI Core') => {
    setSelectedTrialTrack(trackName);
    setIsRegistrationMode(false);
    setIsTrialModalOpen(true);
  };

  const handleOpenRegistration = (trackName: string = 'SPI Core') => {
    setSelectedTrialTrack(trackName);
    setIsRegistrationMode(true);
    setIsTrialModalOpen(true);
  };

  const handleOpenVideo = (project: StudentProject) => {
    setSelectedVideoProject(project);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToRegistration = () => {
    const el = document.getElementById('class-registration');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#070D18] text-[#0B1220] dark:text-[#F8FAFC] selection:bg-[#1870FF] selection:text-white font-sans antialiased transition-colors">
      
      {showIntro && currentPath === '/' && <div aria-hidden="true" className="spi-entry-mark">SPI <span>Think → Build → Innovate</span></div>}
      {/* Global Navigation Bar */}
      <Navbar
        currentPath={currentPath}
        onNavigate={handleNavigate}
        onOpenTrial={() => handleOpenTrial('SPI Core')}
        onOpenRegistration={() => handleOpenRegistration('SPI Core')}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        {/* Full-screen height while a page's code arrives: otherwise the footer sits high on the screen and jumps down (layout shift). */}
        <Suspense fallback={<div className="min-h-[100svh] py-24 text-center text-sm font-medium text-slate-500" role="status">{t('common.loading')}</div>}>
        {currentPath === '/' && (
          <>
            {/* 01. Hero: Positioning & Free Trial */}
            <HeroSection onOpenTrial={() => handleOpenTrial('SPI Core')} onSelectProgram={handleNavigate} onExplorePrograms={() => {
              const el = document.getElementById('programs-section');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }} />

            <Suspense fallback={null}>
            {/* 02. Mengapa coding & AI penting sekarang, lalu Mengapa SPI Berbeda */}
            <LazyMount>
                <WhyCodingAISection />
            </LazyMount>
            <LazyMount>
                <PhoneCollapse collapsedHeight={720}><WhySPISection /></PhoneCollapse>
            </LazyMount>

            {/* 03. Think → Build → Innovate: Computational Thinking & Method Example */}
            <LazyMount>
                <PhoneCollapse collapsedHeight={760}><ComputationalThinkingSection /></PhoneCollapse>
            </LazyMount>
            <LazyMount>
                <PhoneCollapse collapsedHeight={640}><LearningExperienceSection /></PhoneCollapse>
            </LazyMount>

            {/* 04. Program SPI: 4 Core Offerings & Interactive Program Finder */}
            <LazyMount anchorId="programs-section">
                <ProgramSection onSelectProgram={handleNavigate} onOpenTrial={handleOpenTrial} />
            </LazyMount>
            <LazyMount>
                <PhoneCollapse collapsedHeight={820}><CurriculumExplorerSection onNavigate={handleNavigate} /></PhoneCollapse>
            </LazyMount>
            <LazyMount>
                <CodeverseTeaser onNavigate={handleNavigate} />
            </LazyMount>

            {/* 05. Learning Journey: From Curiosity to Creation Roadmap */}
            {/* The same story as the "Dari Rasa Ingin Tahu" flow above, so phones skip it. */}
            <div className="hidden md:block">
              <LazyMount>
                <GlobalCodingSection onOpenTrial={handleOpenTrial} />
              </LazyMount>
            </div>

            {/* 06. Bukti Pembelajaran: Real Student Projects */}
            <LazyMount anchorId="student-projects-section">
                <StudentProjectsSection />
            </LazyMount>

            {/* 07. Mentor & Kepercayaan: Nilai Orang Tua, Mentor, Prestasi, Suasana Kelas, Video & Mitra */}
            <LazyMount>
                <ParentValueSection />
            </LazyMount>
            <LazyMount>
                <EbookCtaBand onNavigate={handleNavigate} />
            </LazyMount>
            <LazyMount>
                <StudentReportSection onOpenTrial={() => handleOpenTrial('SPI Core')} />
            </LazyMount>
            <LazyMount>
                <MentorSection />
            </LazyMount>
            <LazyMount>
                <ResourcesCtaBand onNavigate={handleNavigate} />
            </LazyMount>
            <LazyMount>
                <StudentAchievementSection onNavigate={handleNavigate} />
            </LazyMount>
            <LazyMount>
                <ClassroomExperienceSection />
            </LazyMount>
            <LazyMount>
                <WhySPIVideoSection onOpenTrial={() => handleOpenTrial('SPI Core')} />
            </LazyMount>
            <LazyMount>
                <HomepagePartnerLogosSection onNavigate={handleNavigate} />
            </LazyMount>

            <AlumniUniversitySection />

            {/* SPI Digital System (LMS) Section (HOME-03) */}
            <LazyMount>
                <SpiDigitalSystemSection onNavigate={handleNavigate} />
            </LazyMount>



            {/* 08. Lokasi & FAQ: Format Belajar Fleksibel, Peta Lokasi Resmi, Kemitraan & FAQ */}
            <LazyMount>
                <OnlineOfflineSection onOpenTrial={() => handleOpenTrial('SPI Core')} />
            </LazyMount>
            <LazyMount anchorId="find-spi-section">
                <FindSPINearYouSection />
            </LazyMount>
            <LazyMount>
                <PhoneCollapse collapsedHeight={600}><PartnershipSection onNavigate={handleNavigate} /></PhoneCollapse>
            </LazyMount>
            <LazyMount anchorId="faq-section">
                <FAQSection />
            </LazyMount>

            {/* 09. Closing CTA: 4 Langkah Free Trial & Split Parents/Schools Action */}
            <LazyMount>
                <ExperienceSection onOpenTrial={() => handleOpenTrial('SPI Core')} />
            </LazyMount>
            <LazyMount>
                <CTASection
                  onOpenRegistration={() => handleOpenTrial('SPI Core')}
                  onOpenTrial={() => handleOpenTrial('SPI Core')}
                  onNavigate={handleNavigate}
                />
            </LazyMount>
            </Suspense>
          </>
        )}

        {currentPath === '/discover' && (
          <><ProgramSelectorSection onNavigate={handleNavigate} onOpenTrial={handleOpenTrial} /><CodeversePage onOpenTrial={() => handleOpenTrial('SPI Core')} /></>
        )}

        {currentPath === '/discover/report' && (
          <DiscoveryReportPage onBack={() => handleNavigate('/discover')} onNavigate={handleNavigate} />
        )}

        {currentPath === '/program/spi-core' && (
          <CoreProgramPage onBack={() => handleNavigate('/')} onOpenTrial={() => handleOpenTrial('SPI Core')} />
        )}

        {currentPath === '/program/spi-lab' && (
          <LabProgramPage onBack={() => handleNavigate('/')} onOpenTrial={() => handleOpenTrial('SPI Lab')} onNavigate={handleNavigate} />
        )}

        {labCategoryByPath(currentPath) && (
          <LabCategoryPage
            key={currentPath}
            categoryKey={labCategoryByPath(currentPath)!.key}
            onBack={() => handleNavigate('/program/spi-lab')}
            onNavigate={handleNavigate}
            onOpenTrial={() => handleOpenTrial('SPI Lab')}
          />
        )}

        {currentPath === '/program/spi-engineering' && (
          <EngineeringProgramPage onBack={() => handleNavigate('/')} onOpenTrial={() => handleOpenTrial('SPI Engineering')} />
        )}

        {currentPath === '/program/spi-inschool' && (
          <InSchoolProgramPage onBack={() => handleNavigate('/')} onOpenTrial={() => handleOpenTrial('SPI InSchool')} />
        )}

        {currentPath === '/about' && (
          <AboutPage onBack={() => handleNavigate('/')} onOpenTrial={() => handleOpenTrial('SPI Core')} onNavigate={handleNavigate} />
        )}

        {currentPath === '/gerakan-ai-literacy' && (
          <AILiteracyPage onBack={() => handleNavigate('/')} onOpenTrial={() => handleOpenTrial('SPI Core')} onNavigate={handleNavigate} />
        )}

        {currentPath === '/career' && (
          <CareerPage onBack={() => handleNavigate('/')} />
        )}

        {currentPath === '/privacy-policy' && <PrivacyPolicyPage />}

        {currentPath === RESOURCES_PATH && (
          <FreeResourcesPage onNavigate={handleNavigate} />
        )}

        {GROWTH_ENABLED && currentPath === PARTNER_PATH && <PartnerPage />}

        {currentPath === '/projects' && (
          <ProjectsPage onBack={() => handleNavigate('/')} onPlayVideo={handleOpenVideo} onOpenTrial={() => handleOpenTrial('SPI Core')} />
        )}

        {currentPath === '/learning-journey' && (
          <LearningJourneyPage onBack={() => handleNavigate('/')} onOpenTrial={() => handleOpenTrial('SPI Core')} />
        )}

        {isCorporatePath(currentPath) && (
          <CorporateTrainingPage
            key={currentPath}
            track={corporateTrackByPath(currentPath)?.key ?? null}
            onNavigate={handleNavigate}
            onBack={() => handleNavigate(currentPath === CORPORATE_OVERVIEW_PATH ? '/' : CORPORATE_OVERVIEW_PATH)}
          />
        )}

        {currentPath === '/csr' && (
          <CsrPage onBack={() => handleNavigate('/')} onNavigate={handleNavigate} />
        )}

        {currentPath === '/partnership' && (
          <PartnershipPage onBack={() => handleNavigate('/')} onOpenTrial={() => handleOpenTrial('SPI Core')} />
        )}

        {currentPath === '/blog' && (
          <BlogPage onBack={() => handleNavigate('/')} onNavigate={handleNavigate} />
        )}

        {currentPath === '/journal' && (
          <JournalPage onBack={() => handleNavigate('/')} />
        )}

        {currentPath === '/buletin' && (
          <BulletinPage onNavigate={handleNavigate} />
        )}

        {currentPath === '/achievement' && (
          <AchievementPage onBack={() => handleNavigate('/')} onOpenTrial={() => handleOpenTrial('SPI Core')} />
        )}

        {currentPath === '/ai-literacy/daftar' && (
          <AILiteracyRegisterPage onNavigate={handleNavigate} />
        )}

        {(currentPath === '/holiday' || currentPath === '/holiday/python' || currentPath === '/holiday/ai') && (
          <HolidayPage
            initialProgram={currentPath === '/holiday/python' ? 'PYTHON' : currentPath === '/holiday/ai' ? 'AI' : undefined}
            onNavigate={handleNavigate}
          />
        )}

        {currentPath === '/ebook' && <EbookPage onNavigate={handleNavigate} />}

        {currentPath === '/holiday/success' && (
          <HolidaySuccessPage onNavigate={handleNavigate} />
        )}

        {currentPath === '/acara/hour-of-code-2026/daftar' && (
          <HourOfCodeRegisterPage onNavigate={handleNavigate} />
        )}

        {currentPath === '/acara/workshop-series-2026/daftar' && (
          <WorkshopRegisterPage onNavigate={handleNavigate} />
        )}

        {currentPath === '/acara' && (
          <EventsPage onBack={() => handleNavigate('/')} onOpenTrial={() => handleOpenTrial('SPI Core')} onNavigate={handleNavigate} />
        )}

        {currentPath === '/galeri' && (
          <GalleryPage onBack={() => handleNavigate('/')} onOpenTrial={() => handleOpenTrial('SPI Core')} onNavigate={handleNavigate} />
        )}

        {currentPath.startsWith('/artikel/') && (
          <SpiArticlePage
            slug={currentPath.slice('/artikel/'.length)}
            onBack={() => handleNavigate('/blog')}
            onOpenTrial={() => handleOpenTrial('SPI Core')}
            onNavigate={handleNavigate}
          />
        )}

        {currentPath === '/classes' && (
          <div className="pt-20">
            <ClassSelectionSection onScrollToRegistration={scrollToRegistration} />
            <ClassRegistrationSection />
          </div>
        )}

        {currentPath.startsWith('/admin') && (
          <AdminPage currentPath={currentPath} onNavigate={handleNavigate} onBack={() => handleNavigate('/')} />
        )}
        </Suspense>
      </main>

      {/* Global Footer */}
      <Suspense fallback={null}>
      <Footer onNavigate={handleNavigate} onOpenTrial={() => handleOpenTrial('SPI Core')} />
      </Suspense>

      {/* Scroll to top button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="hidden lg:flex fixed bottom-6 right-24 z-40 w-11 h-11 rounded-full bg-[#1870FF] text-white flex items-center justify-center shadow-xl hover:bg-[#1059D4] transition-all cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      <Suspense fallback={null}>
        {!POPUP_QUIET_PREFIXES.some((p) => currentPath.startsWith(p)) && (
          <OpeningPopup
            onNavigate={handleNavigate}
            onRegister={() => handleOpenRegistration('SPI Core')}
            onOpenTrial={() => handleOpenTrial('SPI Core')}
          />
        )}
      </Suspense>
      <WhatsAppButton />
      <Suspense fallback={null}>
        <Chatbot />
      </Suspense>

      {/* Modals */}
      {isTrialModalOpen && (
        <Suspense fallback={null}>
          <FreeTrialModal
            isOpen={isTrialModalOpen}
            onClose={() => setIsTrialModalOpen(false)}
            initialTrack={selectedTrialTrack}
            isRegistration={isRegistrationMode}
            onViewTerms={() => {
              setIsTrialModalOpen(false);
              handleNavigate('/about');
            }}
          />
        </Suspense>
      )}

      {selectedVideoProject && (
        <Suspense fallback={null}>
          <ProjectVideoModal
            project={selectedVideoProject}
            onClose={() => setSelectedVideoProject(null)}
          />
        </Suspense>
      )}

    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}



