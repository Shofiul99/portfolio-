import { ArrowUpRight, ExternalLink, FolderGit2, Github, Globe } from 'lucide-react';
import Reveal from './Reveal';
import { FEATURED_PROJECTS, MORE_PROJECTS, PROFILE } from '../data/portfolioData';

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="border-t border-zinc-200/80 py-20 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-teal-600 dark:text-teal-400">
                03 — Projects
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
                Things I&apos;ve Built
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Click any project to open the live deployment directly, or inspect the source code
                on GitHub.
              </p>
            </div>

            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-teal-600 transition-colors hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-300"
            >
              All on GitHub
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {FEATURED_PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 80} className="h-full">
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-6 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-teal-500/45 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900/80 dark:hover:border-teal-400/45">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="block focus:outline-none"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-teal-700 dark:text-teal-300">
                      <Globe className="h-3 w-3" />
                      {project.label}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal-600 dark:group-hover:text-teal-400" />
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-zinc-950 transition-colors group-hover:text-teal-600 dark:text-white dark:group-hover:text-teal-400">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {project.description}
                  </p>
                </a>

                <div className="mt-5 space-y-3 border-t border-zinc-100 pt-3.5 dark:border-zinc-800/80">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 pt-1 text-xs font-semibold">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-teal-600 transition-colors hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-300"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Project
                    </a>
                    <span className="text-zinc-300 dark:text-zinc-700">|</span>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                    >
                      <Github className="h-3.5 w-3.5" />
                      Code
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-12">
          <Reveal>
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              <FolderGit2 className="h-4 w-4 text-teal-600 dark:text-teal-400" />
              More Projects
            </h3>
          </Reveal>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {MORE_PROJECTS.map((project, idx) => (
              <Reveal key={project.name} delay={idx * 70} className="h-full">
                <article className="group flex h-full flex-col justify-between rounded-2xl border border-zinc-200/80 bg-white/80 p-5 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-zinc-300 hover:bg-white hover:shadow-md dark:border-zinc-800/80 dark:bg-zinc-900/50 dark:hover:border-zinc-700 dark:hover:bg-zinc-900">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="block focus:outline-none"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="text-base font-bold text-zinc-900 transition-colors group-hover:text-teal-600 dark:text-zinc-100 dark:group-hover:text-teal-400">
                        {project.title}
                      </h4>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal-600 dark:group-hover:text-teal-400" />
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {project.description}
                    </p>
                  </a>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-3 dark:border-zinc-800/70">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-zinc-200 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:text-zinc-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3 text-xs font-semibold">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-teal-600 transition-colors hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-300"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live
                      </a>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                      >
                        <Github className="h-3.5 w-3.5" />
                        Code
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}