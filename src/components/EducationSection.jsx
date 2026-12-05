import { GraduationCap } from 'lucide-react';
import Reveal from './Reveal';
import { EDUCATION } from '../data/portfolioData';

export default function EducationSection() {
  return (
    <section
      id="education"
      className="border-t border-zinc-200/80 py-20 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-teal-600 dark:text-teal-400">
            04 — Education
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
            Academic Background
          </h2>
        </Reveal>

        <div className="relative mt-10 space-y-5 before:absolute before:top-2 before:bottom-2 before:left-[19px] before:hidden before:w-px before:bg-zinc-200 sm:before:block dark:before:bg-zinc-800">
          {EDUCATION.map((item, idx) => (
            <Reveal key={item.degree} delay={idx * 100}>
              <article className="group relative flex flex-col gap-4 rounded-2xl border border-zinc-200/90 bg-white p-6 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-teal-500/40 hover:shadow-md sm:ml-12 dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-teal-400/40">
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[39px] hidden h-7 w-7 items-center justify-center rounded-full border border-zinc-200 bg-white text-teal-600 shadow-2xs transition-transform duration-300 group-hover:scale-110 sm:flex dark:border-zinc-700 dark:bg-zinc-900 dark:text-teal-400"
                >
                  <GraduationCap className="h-3.5 w-3.5" />
                </span>

                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
                      {item.degree}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-teal-600 dark:text-teal-400">
                      {item.school}
                    </p>
                  </div>

                  <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300">
                    {item.period}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}