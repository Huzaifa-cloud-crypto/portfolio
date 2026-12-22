import { useMemo, useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText } from 'lucide-react';
import {
  ADDITIONAL_REPOS,
  CREDENTIALS,
  EDUCATION,
  FLAGSHIP_PROJECTS,
  PROFILE,
  SKILL_GROUPS,
  type CredentialCategory,
  type ProjectCategory,
} from './data/portfolio';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectCard } from './components/ProjectCard';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ResumeModal } from './components/ResumeModal';

type ProjectFilter = 'All' | ProjectCategory;
type CredentialFilter = 'All' | CredentialCategory;

export default function App() {
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>('All');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [activeSkillTab, setActiveSkillTab] = useState<string>('all');
  const [certFilter, setCertFilter] = useState<CredentialFilter>('All');
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'All') return FLAGSHIP_PROJECTS;
    return FLAGSHIP_PROJECTS.filter((p) => p.category === projectFilter);
  }, [projectFilter]);

  const selectedProject = useMemo(
    () => FLAGSHIP_PROJECTS.find((p) => p.id === selectedProjectId) ?? null,
    [selectedProjectId]
  );

  const visibleSkillGroups = useMemo(() => {
    if (activeSkillTab === 'all') return SKILL_GROUPS;
    return SKILL_GROUPS.filter((g) => g.id === activeSkillTab);
  }, [activeSkillTab]);

  const filteredCredentials = useMemo(() => {
    if (certFilter === 'All') return CREDENTIALS;
    return CREDENTIALS.filter((c) => c.category === certFilter);
  }, [certFilter]);

  const projectCounts = useMemo(
    () => ({
      All: FLAGSHIP_PROJECTS.length,
      'AI & Agentic': FLAGSHIP_PROJECTS.filter((p) => p.category === 'AI & Agentic').length,
      'Cloud & Systems': FLAGSHIP_PROJECTS.filter((p) => p.category === 'Cloud & Systems').length,
    }),
    []
  );

  const certCounts = useMemo(
    () => ({
      All: CREDENTIALS.length,
      Cloud: CREDENTIALS.filter((c) => c.category === 'Cloud').length,
      AI: CREDENTIALS.filter((c) => c.category === 'AI').length,
      'Engineering & Agile': CREDENTIALS.filter((c) => c.category === 'Engineering & Agile').length,
    }),
    []
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      const input = document.createElement('input');
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#090B0E] text-[#F1F5F9]">
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      <main>
        <HeroSection onOpenResume={() => setIsResumeOpen(true)} />

        {/* Featured Projects Section */}
        <section id="projects" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#F1F5F9] sm:text-3xl">
                Selected Engineering Work
              </h2>
              <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[#B7C3D4]">
                Production deployments, multi-agent architectures, RAG pipelines, and distributed
                systems drawn from my resume and public GitHub repositories.
              </p>
            </div>

            {/* Interactive Category Filter Segmented Control */}
            <div
              role="tablist"
              aria-label="Filter projects by domain"
              className="inline-flex w-fit flex-wrap items-center gap-1 rounded-lg border border-[#1F2833] bg-[#0D1117] p-1"
            >
              {(['All', 'AI & Agentic', 'Cloud & Systems'] as const).map((tab) => {
                const active = projectFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setProjectFilter(tab)}
                    className={`rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#22D3EE] text-[#090B0E] font-semibold'
                        : 'text-[#B7C3D4] hover:text-[#F1F5F9]'
                    }`}
                  >
                    {tab}
                    <span
                      className={`ml-1.5 font-mono tabular-nums ${
                        active ? 'text-[#090B0E]/75' : 'text-[#8E9BAD]'
                      }`}
                    >
                      {projectCounts[tab]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2-Column Flagship Case Study Grid */}
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                featured={project.featured}
                onInspect={(id) => setSelectedProjectId(id)}
              />
            ))}
          </div>

          {/* Additional Open-Source Repositories Index */}
          <div className="mt-16 border-t border-[#1F2833] pt-12">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-baseline">
              <div>
                <h3 className="text-lg font-semibold tracking-tight text-[#F1F5F9]">
                  Additional Open-Source Work
                </h3>
                <p className="mt-1 text-sm text-[#8E9BAD]">
                  More repositories exploring full-stack engineering, relational modeling, and tooling.
                </p>
              </div>
              <a
                href={`${PROFILE.githubUrl}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-[#22D3EE] whitespace-nowrap transition-colors hover:text-[#67E8F9]"
              >
                <span>View all 22 repos on GitHub</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-6 divide-y divide-[#1F2833] border-y border-[#1F2833]">
              {ADDITIONAL_REPOS.map((repo) => (
                <div
                  key={repo.id}
                  className="grid gap-3 py-5 sm:grid-cols-12 sm:items-center sm:gap-6"
                >
                  <div className="sm:col-span-4">
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-display text-[15px] font-semibold text-[#F1F5F9] transition-colors hover:text-[#22D3EE]"
                    >
                      <span>{repo.title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#8E9BAD]" />
                    </a>
                    <div className="mt-0.5 font-mono text-xs text-[#8E9BAD]">{repo.repoName}</div>
                  </div>
                  <p className="text-sm leading-relaxed text-[#B7C3D4] sm:col-span-5">
                    {repo.description}
                  </p>
                  <div className="text-xs text-[#8E9BAD] sm:col-span-3 sm:text-right">
                    {repo.language}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technical Stack Section */}
        <section
          id="skills"
          className="border-t border-[#1F2833] bg-[#0B0E13] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[#F1F5F9] sm:text-3xl">
                  Technical Stack
                </h2>
                <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[#B7C3D4]">
                  Core cloud, infrastructure, backend, database, and AI engineering technologies
                  verified across production projects and open-source repositories.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveSkillTab('all')}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    activeSkillTab === 'all'
                      ? 'bg-[#22D3EE] text-[#090B0E] font-semibold'
                      : 'border border-[#1F2833] text-[#B7C3D4] hover:border-[#2D3A4B] hover:text-[#F1F5F9]'
                  }`}
                >
                  All Domains
                </button>
                {SKILL_GROUPS.map((group) => (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => setActiveSkillTab(group.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      activeSkillTab === group.id
                        ? 'bg-[#22D3EE] text-[#090B0E] font-semibold'
                        : 'border border-[#1F2833] text-[#B7C3D4] hover:border-[#2D3A4B] hover:text-[#F1F5F9]'
                    }`}
                  >
                    {group.title.split(' & ')[0]}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {visibleSkillGroups.map((group) => (
                <div key={group.id} className="border-t border-[#1F2833] pt-5">
                  <h3 className="text-[15px] font-semibold text-[#F1F5F9]">{group.title}</h3>
                  <p className="mt-3 text-sm leading-[1.85] text-[#B7C3D4]">
                    {group.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Credentials & Education Section */}
        <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
            {/* Credentials Column */}
            <div id="credentials" className="lg:col-span-7">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-[#F1F5F9] sm:text-3xl">
                    Certifications &amp; Hackathons
                  </h2>
                  <p className="mt-2 text-sm text-[#8E9BAD]">
                    Verified credentials across AWS, Azure, Google, GitHub, and Agile delivery.
                  </p>
                </div>
              </div>

              <div
                role="tablist"
                aria-label="Filter credentials"
                className="mt-6 inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#1F2833] bg-[#0D1117] p-1"
              >
                {(['All', 'Cloud', 'AI', 'Engineering & Agile'] as const).map((tab) => {
                  const active = certFilter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCertFilter(tab)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                        active
                          ? 'bg-[#22D3EE] text-[#090B0E] font-semibold'
                          : 'text-[#B7C3D4] hover:text-[#F1F5F9]'
                      }`}
                    >
                      {tab}
                      <span
                        className={`ml-1.5 font-mono tabular-nums ${
                          active ? 'text-[#090B0E]/75' : 'text-[#8E9BAD]'
                        }`}
                      >
                        {certCounts[tab]}
                      </span>
                    </button>
                  );
                })}
              </div>

              <ul className="mt-6 divide-y divide-[#1F2833] border-y border-[#1F2833]">
                {filteredCredentials.map((cred) => (
                  <li
                    key={cred.title}
                    className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-4"
                  >
                    <div>
                      <div className="text-[14.5px] font-medium text-[#F1F5F9]">{cred.title}</div>
                      <div className="mt-0.5 text-xs text-[#8E9BAD]">
                        {cred.issuer} · {cred.category}
                      </div>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-[#8E9BAD] shrink-0">
                      {cred.date}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Education Column */}
            <div id="education" className="lg:col-span-5">
              <h2 className="text-2xl font-bold tracking-tight text-[#F1F5F9] sm:text-3xl">
                Education
              </h2>
              <p className="mt-2 text-sm text-[#8E9BAD]">Academic foundation in software engineering.</p>

              <div className="mt-6 rounded-xl border border-[#1F2833] bg-[#10141A] p-6">
                <div className="font-mono text-xs tabular-nums text-[#22D3EE]">
                  {EDUCATION.period}
                </div>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#F1F5F9]">
                  {EDUCATION.degree}
                </h3>
                <p className="mt-1 text-sm text-[#CBD5E1]">{EDUCATION.institution}</p>

                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-[#1F2833] py-4 text-sm">
                  <div>
                    <span className="text-[#8E9BAD]">GPA </span>
                    <span className="font-mono font-semibold tabular-nums text-[#F1F5F9]">
                      {EDUCATION.gpa}
                    </span>
                  </div>
                  <span className="text-[#475569]" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#B7C3D4]">{EDUCATION.location}</span>
                </div>

                <div className="mt-5">
                  <h4 className="text-xs font-medium text-[#8E9BAD]">Relevant Coursework</h4>
                  <p className="mt-2 text-sm leading-[1.8] text-[#B7C3D4]">
                    {EDUCATION.coursework.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Contact Footer */}
      <footer className="border-t border-[#1F2833] bg-[#0B0E13]">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#F1F5F9]">
                Get in touch
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#B7C3D4]">
                Open to backend, cloud infrastructure, DevOps, and agentic AI engineering roles
                and collaborations worldwide.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-[42px] items-center rounded-lg bg-[#22D3EE] px-4 py-2 text-sm font-semibold text-[#090B0E] whitespace-nowrap transition-colors hover:bg-[#67E8F9]"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#263140] bg-[#10141A] px-4 py-2 text-sm font-medium text-[#F1F5F9] whitespace-nowrap transition-colors hover:border-[#22D3EE]/50 hover:bg-[#151B23]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 text-[#22D3EE]" />
                      <span>Email copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#8E9BAD]" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-sm text-[#B7C3D4]">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 whitespace-nowrap transition-colors hover:text-[#F1F5F9]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 whitespace-nowrap transition-colors hover:text-[#F1F5F9]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setIsResumeOpen(true)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-[#F1F5F9]"
              >
                <FileText className="h-3.5 w-3.5 text-[#22D3EE]" />
                <span>Resume PDF</span>
              </button>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-2 border-t border-[#1F2833] pt-6 text-xs text-[#8E9BAD] sm:flex-row sm:items-center">
            <span>© {new Date().getFullYear()} {PROFILE.name}</span>
            <span>{PROFILE.location}</span>
          </div>
        </div>
      </footer>

      {/* Case Study Architecture Modal */}
      <CaseStudyModal
        project={selectedProject}
        projects={FLAGSHIP_PROJECTS}
        onClose={() => setSelectedProjectId(null)}
        onSelectProject={(id) => setSelectedProjectId(id)}
      />

      {/* Resume Preview & Download Modal */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
}
