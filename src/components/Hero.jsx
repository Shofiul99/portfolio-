import { ArrowUpRight, Github, Linkedin, MapPin, Code2, Mail } from 'lucide-react';
import { PROFILE, SKILLS } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute inset-x-0 -top-12 -z-10 h-[28rem] bg-[radial-gradient(ellipse_at_top,rgba(20,184,166,0.14),transparent_65%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(45,212,191,0.12),transparent_65%)]"
      />

      <div className="mx-auto max-w-5xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_0.9fr]">
          <div>
            <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
              <span className="animate-pulse-soft h-2 w-2 rounded-full bg-teal-500" />
              <span>{PROFILE.availability}</span>
              <span className="text-zinc-300 dark:text-zinc-700">|</span>
              <span className="inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
                <MapPin className="h-3 w-3" />
                {PROFILE.location}
              </span>
            </div>

            <h1 className="animate-fade-up animate-delay-100 mt-6 text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1] dark:text-white">
              {PROFILE.name}
            </h1>

            <p className="animate-fade-up animate-delay-200 mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
              {PROFILE.headlineBio}
            </p>

            <div className="animate-fade-up animate-delay-300 mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-zinc-800 hover:shadow-md active:translate-y-0 dark:bg-teal-500 dark:text-zinc-950 dark:hover:bg-teal-400"
              >
                View Projects
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-800 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-zinc-300 hover:bg-zinc-100 active:translate-y-0 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
              >
                Get In Touch
              </a>

              <div className="ml-1 flex items-center gap-2">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Send email"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="animate-fade-up animate-delay-200 group rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-teal-500/35 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900/80 dark:hover:border-teal-400/35">
            <div className="flex items-center gap-4">
              <img
                src={PROFILE.avatarUrl}
                alt={PROFILE.name}
                className="h-16 w-16 rounded-2xl border border-zinc-200 object-cover transition-transform duration-300 group-hover:scale-105 dark:border-zinc-700"
              />
              <div>
                <p className="text-sm font-semibold text-zinc-950 dark:text-white">{PROFILE.role}</p>
                <p className="mt-0.5 font-mono text-xs text-teal-600 dark:text-teal-400">
                  BGC Trust University · @Shofiul99
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-zinc-200/80 bg-zinc-50 p-4 font-mono text-xs leading-relaxed text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
              <div className="mb-2 flex items-center justify-between text-[11px] text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <Code2 className="h-3.5 w-3.5 text-teal-500" />
                  developer.profile.js
                </span>
                <span>UTF-8</span>
              </div>
              <pre className="overflow-x-auto">
                <code>{`const developer = {
  name: "${PROFILE.name}",
  degree: "B.Sc. in CSE (2023—Present)",
  languages: ["C", "C++", "Java", "JS"],
  frontend: ["HTML", "CSS", "Tailwind"],
};`}</code>
              </pre>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {SKILLS.map((skill) => (
                <span
                  key={skill.name}
                  className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-700 transition-colors hover:border-teal-500/40 hover:text-teal-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-teal-400/40 dark:hover:text-teal-300"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}