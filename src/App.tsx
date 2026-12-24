import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  Moon,
  SlidersHorizontal,
  Sun,
} from 'lucide-react';
import { DEFAULT_PORTFOLIO } from './data/defaultPortfolio';
import { PortfolioData, ProjectCategory, ProjectItem } from './types/portfolio';
import { PortfolioImage } from './components/PortfolioImage';
import { ProjectLightbox } from './components/ProjectLightbox';
import { ResumeModal } from './components/ResumeModal';
import { CustomizeDrawer } from './components/CustomizeDrawer';

const STORAGE_KEY = 'portfolio_studio_data_v1';
const THEME_KEY = 'portfolio_studio_theme_v1';

const FILTER_OPTIONS: Array<'All' | ProjectCategory> = [
  'All',
  'Product Design',
  'Engineering',
  'Design Systems',
  'Brand & Visual',
];

const MARQUEE_ITEMS = [
  'Selected Works',
  'Product Design',
  'Full-Stack Engineering',
  'Design Systems',
  'Interactive Prototyping',
  'Editorial Direction',
];

function loadInitialPortfolio(): PortfolioData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO;
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    return {
      ...DEFAULT_PORTFOLIO,
      ...parsed,
      projects: Array.isArray(parsed.projects) && parsed.projects.length > 0
        ? parsed.projects
        : DEFAULT_PORTFOLIO.projects,
    };
  } catch {
    return DEFAULT_PORTFOLIO;
  }
}

export default function App() {
  const [portfolio, setPortfolio] = useState<PortfolioData>(loadInitialPortfolio);
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return false;
    } catch {
      return false;
    }
  });

  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Contact form state
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [projectScope, setProjectScope] = useState('Product Design');
  const [message, setMessage] = useState('');
  const [submittedReceipt, setSubmittedReceipt] = useState<{
    name: string;
    email: string;
    scope: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolio));
    } catch {
      // ignore storage errors
    }
    document.title = `${portfolio.brandName} — ${portfolio.roleLine.split('·')[0].trim()}`;
  }, [portfolio]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return portfolio.projects;
    return portfolio.projects.filter((project) => project.category === activeFilter);
  }, [portfolio.projects, activeFilter]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) return;
    setSubmittedReceipt({
      name: senderName.trim(),
      email: senderEmail.trim(),
      scope: projectScope,
      message: message.trim(),
    });
    setSenderName('');
    setSenderEmail('');
    setMessage('');
  };

  const handleResetPortfolio = () => {
    setPortfolio(DEFAULT_PORTFOLIO);
    setActiveFilter('All');
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  };

  const mailtoHref = submittedReceipt
    ? `mailto:${encodeURIComponent(portfolio.email)}?subject=${encodeURIComponent(
        `${submittedReceipt.scope} Inquiry from ${submittedReceipt.name}`
      )}&body=${encodeURIComponent(
        `${submittedReceipt.message}\n\n— ${submittedReceipt.name} (${submittedReceipt.email})`
      )}`
    : `mailto:${encodeURIComponent(portfolio.email)}`;

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-[#F7F8FA] dark:bg-[#0B0D11] text-[#0F1115] dark:text-[#F1F3F6] transition-colors duration-200">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 border-b border-[#E2E5EB]/85 dark:border-[#1E232E] bg-[#F7F8FA]/90 dark:bg-[#0B0D11]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-[#0F1115] dark:text-[#F1F3F6] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
          >
            {portfolio.brandName}
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4B5563] dark:text-[#A3ACBC]"
          >
            <a
              href="#work"
              className="hover:text-[#0F1115] dark:hover:text-[#F1F3F6] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Work
            </a>
            <a
              href="#about"
              className="hover:text-[#0F1115] dark:hover:text-[#F1F3F6] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              About
            </a>
            <a
              href="#experience"
              className="hover:text-[#0F1115] dark:hover:text-[#F1F3F6] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Experience
            </a>
            <a
              href="#contact"
              className="hover:text-[#0F1115] dark:hover:text-[#F1F3F6] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          <a
            href="#contact"
            className="inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-medium rounded-lg bg-[#0F1115] dark:bg-[#F1F3F6] text-[#FFFFFF] dark:text-[#0F1115] hover:bg-[#1D4ED8] dark:hover:bg-[#60A5FA] dark:hover:text-[#0B0D11] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            Get in Touch
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero Split */}
        <section className="max-w-7xl mx-auto px-6 lg:px-10 pt-10 lg:pt-14 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-6 space-y-8">
              <div className="space-y-6">
                <p className="text-xs sm:text-sm text-[#5B6472] dark:text-[#9AA3B2] tracking-normal">
                  <span>{portfolio.roleLine}</span>
                  <span aria-hidden="true" className="mx-2 text-[#B8C0CC] dark:text-[#3A4352]">
                    ·
                  </span>
                  <span>{portfolio.location}</span>
                </p>

                <h1
                  className="font-display font-semibold tracking-tight leading-[1.08] text-[#0F1115] dark:text-[#F1F3F6] max-w-xl"
                  style={{
                    fontSize: 'clamp(2.25rem, 4vw, 3.75rem)',
                    textWrap: 'balance',
                  }}
                >
                  {portfolio.heroHeadline}
                </h1>

                <p className="text-base sm:text-lg leading-relaxed text-[#4B5563] dark:text-[#A9B2C1] max-w-lg">
                  {portfolio.heroLead}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-lg bg-[#1D4ED8] text-white hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  View Selected Work
                  <ArrowDownRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={() => setCustomizeOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#374151] dark:text-[#C4CBD6] hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Customize Portfolio
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <PortfolioImage
                src={portfolio.heroImageUrl}
                alt={portfolio.heroImageAlt}
                title={portfolio.fullName}
                loading="eager"
                containerClassName="w-full min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] lg:h-full rounded-2xl border border-[#E2E5EB] dark:border-[#1E232E]"
              />
            </div>
          </div>

          {/* Full-width 4-column metrics strip below hero split */}
          <div className="mt-12 lg:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-8 py-8 border-y border-[#E2E5EB] dark:border-[#1E232E]">
            {portfolio.metrics.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <div className="font-display text-2xl sm:text-3xl font-semibold tracking-tight font-mono-tabular text-[#0F1115] dark:text-[#F1F3F6]">
                  {metric.value}
                </div>
                <div className="text-sm font-medium text-[#2A313D] dark:text-[#D1D7E2]">
                  {metric.label}
                </div>
                <div className="text-xs text-[#646E7D] dark:text-[#8E98A8]">
                  {metric.detail}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Subtle editorial marquee ribbon */}
        <div
          className="marquee-wrapper overflow-hidden border-b border-[#E2E5EB] dark:border-[#1E232E] py-4 bg-[#FFFFFF] dark:bg-[#0E1117]"
          aria-hidden="true"
        >
          <div className="animate-marquee flex items-center gap-10">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
              (item, index) => (
                <span
                  key={`${item}-${index}`}
                  className="inline-flex items-center gap-10 text-sm text-[#5B6472] dark:text-[#8E98A8] whitespace-nowrap shrink-0"
                >
                  <span className="font-serif-editorial italic text-base text-[#2E3542] dark:text-[#C4CBD6]">
                    {item}
                  </span>
                  <span className="text-[#C2C9D4] dark:text-[#333B48]">·</span>
                </span>
              )
            )}
          </div>
        </div>

        {/* Selected Works Section */}
        <section id="work" className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-xl">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-balance text-[#0F1115] dark:text-[#F1F3F6]">
                Selected work
              </h2>
              <p className="text-sm sm:text-base text-[#5B6472] dark:text-[#9AA3B2] leading-relaxed">
                Case studies spanning product architecture, design engineering, and multi-brand systems. Select any project to read the full breakdown.
              </p>
            </div>

            {/* Interactive Filter Control (buttons) */}
            <div
              role="group"
              aria-label="Filter projects by discipline"
              className="flex items-center gap-1 p-1 rounded-xl bg-[#ECEFF4] dark:bg-[#161A22] overflow-x-auto max-w-full"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setActiveFilter(option)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1D4ED8] ${
                      isActive
                        ? 'bg-[#FFFFFF] dark:bg-[#252C38] text-[#0F1115] dark:text-[#F1F3F6] shadow-xs'
                        : 'text-[#525B6A] dark:text-[#9AA3B2] hover:text-[#0F1115] dark:hover:text-[#F1F3F6]'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="py-16 text-center rounded-2xl border border-[#E2E5EB] dark:border-[#1E232E] bg-[#FFFFFF] dark:bg-[#12151C] space-y-3">
              <p className="text-sm text-[#5B6472] dark:text-[#9AA3B2]">
                No projects match this category yet.
              </p>
              <button
                type="button"
                onClick={() => setActiveFilter('All')}
                className="text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA] hover:underline cursor-pointer"
              >
                Show all projects
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
              {filteredProjects.map((project, index) => {
                const isWide =
                  activeFilter === 'All' &&
                  (project.featured || index === 0 || index === filteredProjects.length - 1);
                const colClass = isWide ? 'lg:col-span-7' : 'lg:col-span-5';
                const aspectClass = isWide ? 'aspect-[16/10]' : 'aspect-[4/3]';

                return (
                  <article
                    key={project.id}
                    className={`group flex flex-col ${colClass}`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="flex flex-col text-left cursor-pointer w-full h-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] rounded-2xl"
                    >
                      <div
                        className={`relative w-full ${aspectClass} rounded-2xl overflow-hidden border border-[#E2E5EB] dark:border-[#1E232E] bg-[#FFFFFF] dark:bg-[#12151C]`}
                      >
                        <PortfolioImage
                          src={project.imageUrl}
                          alt={project.imageAlt}
                          title={project.title}
                          containerClassName="w-full h-full"
                          className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>

                      <div className="pt-4 space-y-1.5 flex-1 flex flex-col">
                        <div className="flex items-start justify-between gap-4">
                          <h3 className="font-display text-xl font-semibold tracking-tight text-[#0F1115] dark:text-[#F1F3F6] group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] transition-colors">
                            {project.title}
                          </h3>
                          <ArrowUpRight className="w-4 h-4 mt-1.5 text-[#7A8494] group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                        </div>

                        <p className="text-xs text-[#5B6472] dark:text-[#8E98A8]">
                          <span>{project.category}</span>
                          <span aria-hidden="true" className="mx-1.5">
                            ·
                          </span>
                          <span>{project.client}</span>
                          <span aria-hidden="true" className="mx-1.5">
                            ·
                          </span>
                          <span className="font-mono-tabular">{project.year}</span>
                        </p>

                        <p className="text-sm leading-relaxed text-[#4B5563] dark:text-[#A9B2C1] pt-1 max-w-xl">
                          {project.summary}
                        </p>
                      </div>
                    </button>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* About & Capabilities */}
        <section
          id="about"
          className="border-t border-[#E2E5EB] dark:border-[#1E232E] bg-[#FFFFFF] dark:bg-[#0E1117]"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-balance text-[#0F1115] dark:text-[#F1F3F6]">
                  Approach &amp; practice
                </h2>
                <blockquote className="font-serif-editorial italic text-xl sm:text-2xl leading-snug text-[#1F2530] dark:text-[#E2E6EE]">
                  “{portfolio.aboutQuote}”
                </blockquote>
              </div>

              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#4B5563] dark:text-[#A9B2C1]">
                <p>{portfolio.aboutBio}</p>
                <p>{portfolio.aboutSecondary}</p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-[#D7DCE4] dark:border-[#2A313E] text-[#0F1115] dark:text-[#F1F3F6] hover:border-[#1D4ED8] hover:text-[#1D4ED8] dark:hover:border-[#60A5FA] dark:hover:text-[#60A5FA] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <FileText className="w-4 h-4" />
                  View Resume
                </button>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  Start a conversation
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#E2E5EB] dark:divide-[#1E232E] border-t border-b border-[#E2E5EB] dark:border-[#1E232E]">
              {portfolio.capabilities.map((cap) => (
                <div
                  key={cap.index}
                  className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-1 font-mono-tabular text-xs text-[#646E7D] dark:text-[#8E98A8]">
                    {cap.index}
                  </div>
                  <div className="sm:col-span-11 space-y-2">
                    <h3 className="font-display text-lg font-semibold text-[#0F1115] dark:text-[#F1F3F6]">
                      {cap.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#4B5563] dark:text-[#A9B2C1] max-w-xl">
                      {cap.description}
                    </p>
                    <p className="text-xs text-[#646E7D] dark:text-[#8E98A8] pt-1">
                      {cap.tools}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience & Recognition */}
        <section
          id="experience"
          className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28 space-y-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-2">
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F1115] dark:text-[#F1F3F6]">
                  Experience
                </h2>
                <p className="text-sm sm:text-base text-[#5B6472] dark:text-[#9AA3B2]">
                  Six years shipping software with product, design, and engineering teams.
                </p>
              </div>

              <div className="divide-y divide-[#E2E5EB] dark:divide-[#1E232E] border-y border-[#E2E5EB] dark:border-[#1E232E]">
                {portfolio.experience.map((item) => (
                  <div
                    key={item.id}
                    className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6"
                  >
                    <div className="sm:col-span-3 text-xs font-mono-tabular text-[#646E7D] dark:text-[#8E98A8] sm:pt-1">
                      {item.period}
                    </div>
                    <div className="sm:col-span-9 space-y-1.5">
                      <h3 className="font-display text-base font-semibold text-[#0F1115] dark:text-[#F1F3F6]">
                        {item.role}
                      </h3>
                      <p className="text-xs text-[#5B6472] dark:text-[#9AA3B2]">
                        {item.company} · {item.location}
                      </p>
                      <p className="text-sm leading-relaxed text-[#4B5563] dark:text-[#A9B2C1] pt-0.5">
                        {item.impact}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-10 lg:pt-16">
              <figure className="p-7 sm:p-8 rounded-2xl bg-[#FFFFFF] dark:bg-[#12151C] border border-[#E2E5EB] dark:border-[#1E232E] space-y-5">
                <blockquote className="font-serif-editorial text-lg leading-relaxed text-[#1B212C] dark:text-[#E5E9F0]">
                  “{portfolio.testimonial.quote}”
                </blockquote>
                <figcaption className="text-xs text-[#5B6472] dark:text-[#9AA3B2]">
                  <span className="font-semibold text-[#0F1115] dark:text-[#F1F3F6]">
                    {portfolio.testimonial.author}
                  </span>
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  <span>
                    {portfolio.testimonial.role}, {portfolio.testimonial.company}
                  </span>
                </figcaption>
              </figure>

              <div className="space-y-4">
                <h3 className="font-display text-lg font-semibold text-[#0F1115] dark:text-[#F1F3F6]">
                  Recognition
                </h3>
                <div className="divide-y divide-[#E2E5EB] dark:divide-[#1E232E] border-y border-[#E2E5EB] dark:border-[#1E232E]">
                  {portfolio.recognition.map((rec) => (
                    <div
                      key={`${rec.year}-${rec.title}`}
                      className="py-3.5 flex items-baseline justify-between gap-4 text-sm"
                    >
                      <div className="min-w-0">
                        <span className="font-medium text-[#0F1115] dark:text-[#F1F3F6]">
                          {rec.title}
                        </span>
                        <span className="text-[#646E7D] dark:text-[#8E98A8] text-xs ml-2">
                          {rec.issuer}
                        </span>
                      </div>
                      <span className="font-mono-tabular text-xs text-[#646E7D] dark:text-[#8E98A8] shrink-0">
                        {rec.year}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="border-t border-[#E2E5EB] dark:border-[#1E232E] bg-[#FFFFFF] dark:bg-[#0E1117]"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-balance text-[#0F1115] dark:text-[#F1F3F6]">
                  Have a project in mind?
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#4B5563] dark:text-[#A9B2C1]">
                  {portfolio.availability}. Reach out for product design partnerships, frontend architecture, or advisory conversations.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <div className="text-xs text-[#646E7D] dark:text-[#8E98A8]">Direct Email</div>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${portfolio.email}`}
                    className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#0F1115] dark:text-[#F1F3F6] hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors"
                  >
                    {portfolio.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-[#D7DCE4] dark:border-[#2A313E] text-[#374151] dark:text-[#C4CBD6] hover:border-[#1D4ED8] hover:text-[#1D4ED8] dark:hover:border-[#60A5FA] dark:hover:text-[#60A5FA] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    aria-label="Copy email address"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-[#E2E5EB] dark:border-[#1E232E]">
                {portfolio.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#374151] dark:text-[#B4BCC9] hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors whitespace-nowrap shrink-0"
                  >
                    {social.label}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              {submittedReceipt ? (
                <div className="p-8 rounded-2xl bg-[#F7F8FA] dark:bg-[#12151C] border border-[#E2E5EB] dark:border-[#1E232E] space-y-5">
                  <div className="space-y-2">
                    <h3 className="font-display text-xl font-semibold text-[#0F1115] dark:text-[#F1F3F6]">
                      Inquiry ready to send
                    </h3>
                    <p className="text-sm leading-relaxed text-[#4B5563] dark:text-[#A9B2C1]">
                      Thanks, {submittedReceipt.name}. Your {submittedReceipt.scope.toLowerCase()} note has been formatted for {portfolio.email}. Open your mail client to send it directly.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg bg-[#1D4ED8] text-white hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Mail className="w-4 h-4" />
                      Open Email Client
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedReceipt(null)}
                      className="px-4 py-2.5 text-sm font-medium text-[#4B5563] dark:text-[#A9B2C1] hover:text-[#0F1115] dark:hover:text-[#F1F3F6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Write Another
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleInquirySubmit}
                  className="p-6 sm:p-8 rounded-2xl bg-[#F7F8FA] dark:bg-[#12151C] border border-[#E2E5EB] dark:border-[#1E232E] space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#374151] dark:text-[#B4BCC9] mb-1.5"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Alex Rivera"
                        className="w-full rounded-lg border border-[#D7DCE4] dark:border-[#2A313E] bg-[#FFFFFF] dark:bg-[#171B23] px-3.5 py-2.5 text-sm text-[#0F1115] dark:text-[#F1F3F6] placeholder:text-[#8690A0] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/35 focus:border-[#1D4ED8]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#374151] dark:text-[#B4BCC9] mb-1.5"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="w-full rounded-lg border border-[#D7DCE4] dark:border-[#2A313E] bg-[#FFFFFF] dark:bg-[#171B23] px-3.5 py-2.5 text-sm text-[#0F1115] dark:text-[#F1F3F6] placeholder:text-[#8690A0] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/35 focus:border-[#1D4ED8]"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-medium text-[#374151] dark:text-[#B4BCC9] mb-2">
                      Project Focus
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {['Product Design', 'Engineering', 'Design System', 'Advisory'].map(
                        (scope) => {
                          const active = projectScope === scope;
                          return (
                            <button
                              key={scope}
                              type="button"
                              onClick={() => setProjectScope(scope)}
                              className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                                active
                                  ? 'border-[#1D4ED8] bg-[#EFF4FF] dark:bg-[#172554]/50 text-[#1D4ED8] dark:text-[#93C5FD]'
                                  : 'border-[#D7DCE4] dark:border-[#2A313E] bg-[#FFFFFF] dark:bg-[#171B23] text-[#4B5563] dark:text-[#A9B2C1] hover:border-[#9AA4B5]'
                              }`}
                            >
                              {scope}
                            </button>
                          );
                        }
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#374151] dark:text-[#B4BCC9] mb-1.5"
                    >
                      Project Details
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share a brief outline of your goals, timeline, and team."
                      className="w-full rounded-lg border border-[#D7DCE4] dark:border-[#2A313E] bg-[#FFFFFF] dark:bg-[#171B23] px-3.5 py-2.5 text-sm text-[#0F1115] dark:text-[#F1F3F6] placeholder:text-[#8690A0] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/35 focus:border-[#1D4ED8]"
                    />
                  </div>

                  <div className="flex items-center justify-end">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg bg-[#1D4ED8] text-white hover:bg-[#1E40AF] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                    >
                      Send Inquiry
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#E2E5EB] dark:border-[#1E232E] bg-[#F7F8FA] dark:bg-[#0B0D11]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#5B6472] dark:text-[#8E98A8]">
          <div>
            © <span className="font-mono-tabular">{currentYear}</span> {portfolio.fullName}
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            <span>{portfolio.location}</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setCustomizeOpen(true)}
              className="hover:text-[#0F1115] dark:hover:text-[#F1F3F6] transition-colors cursor-pointer whitespace-nowrap"
            >
              Customize
            </button>
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="hover:text-[#0F1115] dark:hover:text-[#F1F3F6] transition-colors cursor-pointer whitespace-nowrap"
            >
              Resume
            </button>
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              className="inline-flex items-center gap-1.5 hover:text-[#0F1115] dark:hover:text-[#F1F3F6] transition-colors cursor-pointer whitespace-nowrap"
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              {isDark ? 'Light' : 'Dark'}
            </button>
            <a
              href="#top"
              className="hover:text-[#0F1115] dark:hover:text-[#F1F3F6] transition-colors whitespace-nowrap"
            >
              Back to top
            </a>
          </div>
        </div>
      </footer>

      <ProjectLightbox
        project={selectedProject}
        projects={filteredProjects}
        onClose={() => setSelectedProject(null)}
        onSelect={(project) => setSelectedProject(project)}
      />

      <ResumeModal
        open={resumeOpen}
        data={portfolio}
        onClose={() => setResumeOpen(false)}
      />

      <CustomizeDrawer
        open={customizeOpen}
        data={portfolio}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onUpdate={setPortfolio}
        onReset={handleResetPortfolio}
        onClose={() => setCustomizeOpen(false)}
      />
    </div>
  );
}
