import Reveal from './Reveal';
import { PROFILE } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-zinc-200/80 py-20 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-teal-600 dark:text-teal-400">
            01 — About
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
            Who I Am
          </h2>
        </Reveal>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1.25fr_0.9fr]">
          <Reveal delay={80} className="space-y-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </Reveal>

          <Reveal delay={160} className="grid grid-cols-2 gap-4">
            {PROFILE.stats.map((stat) => (
              <div
                key={stat.label}
                className="group rounded-2xl border border-zinc-200/90 bg-white p-5 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-teal-500/40 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-teal-400/40"
              >
                <div className="text-2xl font-extrabold tracking-tight text-zinc-950 transition-colors group-hover:text-teal-600 dark:text-white dark:group-hover:text-teal-400">
                  {stat.value}
                </div>
                <div className="mt-1 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}