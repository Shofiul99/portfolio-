import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Github, Globe, Linkedin, Mail, Send } from 'lucide-react';
import Reveal from './Reveal';
import { PROFILE } from '../data/portfolioData';

export default function ContactSection() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${formState.name.trim()}\nEmail: ${formState.email.trim()}\n\n${formState.message.trim()}`,
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="contact"
      className="border-t border-zinc-200/80 py-20 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr]">
          <Reveal>
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-teal-600 dark:text-teal-400">
              05 — Contact
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
              Let&apos;s Talk
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              I&apos;m open to freelance projects, internship opportunities, and collaborations. If
              you have something interesting in mind, I&apos;d love to hear about it.
            </p>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group flex items-center justify-between rounded-2xl border border-zinc-200/90 bg-white p-4 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-teal-500/40 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-teal-400/40"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-zinc-950 dark:text-white">Email</p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">{PROFILE.email}</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal-600 dark:group-hover:text-teal-400" />
              </a>

              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-zinc-200/90 bg-white p-4 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-teal-500/40 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-teal-400/40"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
                    <Linkedin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-zinc-950 dark:text-white">LinkedIn</p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      in/shofiul-azam-34100b312
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal-600 dark:group-hover:text-teal-400" />
              </a>

              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-zinc-200/90 bg-white p-4 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-teal-500/40 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-teal-400/40"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900/5 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100">
                    <Github className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-zinc-950 dark:text-white">GitHub</p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">github.com/Shofiul99</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal-600 dark:group-hover:text-teal-400" />
              </a>

              <a
                href={PROFILE.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-zinc-200/90 bg-white p-4 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-teal-500/40 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-teal-400/40"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                    <Globe className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-zinc-950 dark:text-white">Facebook</p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      Gazi Mohammad Shofiul Azam
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal-600 dark:group-hover:text-teal-400" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-xs sm:p-8 dark:border-zinc-800 dark:bg-zinc-900/70">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-500/15 text-teal-600 dark:text-teal-400">
                    <CheckCircle2 className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-zinc-950 dark:text-white">
                    Opening your email client
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-zinc-600 dark:text-zinc-400">
                    Your message is pre-filled for {PROFILE.email}. You can also connect directly
                    on LinkedIn or Facebook anytime.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-xl border border-zinc-200 px-4 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 outline-none transition-colors focus:border-teal-500 focus:bg-white dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-teal-400 dark:focus:bg-zinc-900"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 outline-none transition-colors focus:border-teal-500 focus:bg-white dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-teal-400 dark:focus:bg-zinc-900"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Tell me about your project or opportunity..."
                      className="mt-1.5 w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 outline-none transition-colors focus:border-teal-500 focus:bg-white dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-teal-400 dark:focus:bg-zinc-900"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-zinc-800 hover:shadow-md active:translate-y-0 dark:bg-teal-500 dark:text-zinc-950 dark:hover:bg-teal-400"
                  >
                    Send Message
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}