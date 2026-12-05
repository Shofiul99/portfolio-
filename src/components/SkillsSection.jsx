import { useState } from 'react';
import { Layers, Terminal } from 'lucide-react';
import Reveal from './Reveal';
import { SKILLS, SUPPORTING_SKILLS } from '../data/portfolioData';

const CATEGORIES = ['All', 'Core Languages', 'Web & Styling'];

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState('All');

  const visibleSkills =
    activeCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  return (
    <section
      id="skills"
      className="border-t border-zinc-200/80 py-20 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-teal-600 dark:text-teal-400">
                02 — Skills &amp; Tech Stack
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
                What I Work With
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                From foundational systems &amp; OOP programming in C, C++, and Java to responsive
                interfaces built with HTML, CSS, Tailwind CSS, and JavaScript.
              </p>
            </div>

            <div
              className="inline-flex w-fit rounded-xl border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-900"
              role="tablist"
              aria-label="Filter skills by category"
            >
              {CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                      active
                        ? 'bg-zinc-900 text-white shadow-2xs dark:bg-teal-500 dark:text-zinc-950'
                        : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleSkills.map((skill, idx) => (
            <article
              key={`${activeCategory}-${skill.name}`}
              style={{ animationDelay: `${idx * 55}ms` }}
              className="animate-fade-up group flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-5 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-teal-500/40 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-teal-400/40"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border bg-gradient-to-br font-mono text-sm font-bold transition-transform duration-300 group-hover:scale-105 ${skill.accent}`}
                  >
                    {skill.badge}
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-zinc-200 px-2.5 py-0.5 text-[11px] font-medium text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                    {skill.category === 'Core Languages' ? (
                      <Terminal className="h-3 w-3" />
                    ) : (
                      <Layers className="h-3 w-3" />
                    )}
                    {skill.category}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-zinc-950 dark:text-white">
                  {skill.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-teal-600 dark:text-teal-400">
                  {skill.focus}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {skill.summary}
                </p>
              </div>
            </article>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SUPPORTING_SKILLS.map((group) => (
              <div
                key={group.group}
                className="rounded-2xl border border-zinc-200/80 bg-white/70 p-4 transition-colors duration-200 hover:border-zinc-300 dark:border-zinc-800/80 dark:bg-zinc-900/40 dark:hover:border-zinc-700"
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {group.group}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}