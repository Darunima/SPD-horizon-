import {
  ArrowUpRight,
  CheckCircle2,
  Copy,
  Globe,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState, type FormEvent } from 'react';
import { BRAND, CORE_SERVICES, PRICING_CATEGORIES } from '../data/spdContent';
import { GlassTiltCard } from './GlassTiltCard';
import { SpdHexMark } from './HexagonCluster';

const TOPIC_OPTIONS = [
  'Free 15-Minute Consultation',
  ...PRICING_CATEGORIES.map((p) => p.category),
  ...CORE_SERVICES.map((s) => s.title),
  'Auto Manufacturer (Coimbatore)',
  'Real Estate (Chennai)',
  'Textile Exporter (Tiruppur)',
];

export function ContactAndFooter({ selectedTopic }: { selectedTopic: string }) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [contactInput, setContactInput] = useState('');
  const [topic, setTopic] = useState(selectedTopic || TOPIC_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (selectedTopic) {
      setTopic(selectedTopic);
      setSubmitted(false);
    }
  }, [selectedTopic]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedName = name.trim();
    const trimmedContact = contactInput.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your name so our team knows who to address.');
      return;
    }

    const emailLike = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const phoneLike = /^[+\d\s()-]{8,18}$/.test(trimmedContact);
    if (!emailLike && !phoneLike) {
      setError('Please enter a valid email address or 10-digit phone number.');
      return;
    }

    if (trimmedMessage.length < 8) {
      setError('Please share a brief note about your business goals or workflow challenge.');
      return;
    }

    setSubmitted(true);
  };

  const mailtoHref = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    `SPD Horizon Inquiry: ${topic}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nCompany: ${company || 'N/A'}\nContact: ${contactInput}\nInterest: ${topic}\n\n${message}`
  )}`;

  return (
    <>
      {/* Section 14: Premium Contact Section */}
      <section id="contact" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Direct Contact Details + Portfolio Link */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col justify-between lg:col-span-5"
            >
              <div>
                <p className="text-xs font-medium tracking-wide text-sky-400">
                  Let&apos;s Connect
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white text-balance sm:text-4xl">
                  Start with a free 15-minute discovery consultation.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  Share your workflow challenge or growth goal. We will review your needs,
                  identify practical AI opportunities, and share an upfront, transparent quote.
                </p>

                <div className="mt-8 space-y-3.5">
                  <a
                    href={BRAND.phoneHref}
                    className="glass-surface glass-surface-hover flex items-center gap-4 rounded-xl p-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 text-sky-300">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Phone &amp; WhatsApp</p>
                      <p className="font-mono-tabular text-sm font-semibold text-white">
                        {BRAND.phoneDisplay}
                      </p>
                    </div>
                  </a>

                  <div className="glass-surface flex items-center justify-between gap-3 rounded-xl p-4">
                    <a href={BRAND.emailHref} className="flex items-center gap-4 min-w-0">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-300">
                        <Mail className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-slate-400">Email</p>
                        <p className="truncate text-sm font-semibold text-white">
                          {BRAND.email}
                        </p>
                      </div>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs text-slate-300 hover:bg-white/10 hover:text-white shrink-0 cursor-pointer"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>

                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-surface glass-surface-hover flex items-center gap-4 rounded-xl p-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-500/15 text-sky-300">
                      <Instagram className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Instagram</p>
                      <p className="text-sm font-semibold text-white">
                        {BRAND.instagramHandle}
                      </p>
                    </div>
                  </a>

                  <a
                    href={BRAND.portfolioUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-surface glass-surface-hover caustic-rim flex items-center justify-between gap-4 rounded-xl p-4"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-400/15 text-amber-200">
                        <Globe className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-slate-400">Official Portfolio</p>
                        <p className="truncate text-sm font-semibold text-white">
                          spd-horizon.netlify.app
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-sky-300" />
                  </a>

                  <div className="flex items-center gap-2.5 pt-2 text-xs text-slate-400">
                    <MapPin className="h-4 w-4 shrink-0 text-sky-400" />
                    <span>{BRAND.location}</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Interactive Consultation Form */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-7"
            >
              <GlassTiltCard caustic className="h-full rounded-2xl p-7 sm:p-9">
                {submitted ? (
                  <div className="flex h-full flex-col justify-center py-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-300">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-semibold text-white">
                      Consultation request prepared
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      Thank you, <span className="font-semibold text-white">{name}</span>. Your
                      inquiry regarding <span className="text-sky-300">{topic}</span> is ready.
                      Send it directly via your email app or call us on{' '}
                      <span className="font-mono-tabular text-white">{BRAND.phoneDisplay}</span>{' '}
                      for immediate scheduling.
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <a
                        href={mailtoHref}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2.5 text-xs font-semibold text-white transition-all hover:brightness-110 whitespace-nowrap"
                      >
                        <Mail className="h-4 w-4" />
                        <span>Send via Email App</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setName('');
                          setCompany('');
                          setContactInput('');
                          setMessage('');
                        }}
                        className="min-h-[44px] rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-slate-200 hover:bg-white/10 cursor-pointer whitespace-nowrap"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="spd-name" className="block text-xs font-medium text-slate-300">
                          Full Name *
                        </label>
                        <input
                          id="spd-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="mt-2 w-full rounded-xl border border-white/15 bg-slate-950/75 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="spd-company" className="block text-xs font-medium text-slate-300">
                          Company / Sector
                        </label>
                        <input
                          id="spd-company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="e.g., Automotive, Textile, Real Estate"
                          className="mt-2 w-full rounded-xl border border-white/15 bg-slate-950/75 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="spd-contact" className="block text-xs font-medium text-slate-300">
                          Email or Phone Number *
                        </label>
                        <input
                          id="spd-contact"
                          type="text"
                          required
                          value={contactInput}
                          onChange={(e) => setContactInput(e.target.value)}
                          placeholder="name@company.com or +91..."
                          className="mt-2 w-full rounded-xl border border-white/15 bg-slate-950/75 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="spd-topic" className="block text-xs font-medium text-slate-300">
                          Primary Area of Interest
                        </label>
                        <select
                          id="spd-topic"
                          value={topic}
                          onChange={(e) => setTopic(e.target.value)}
                          className="mt-2 w-full rounded-xl border border-white/15 bg-slate-950/90 px-4 py-3 text-sm text-white focus:border-sky-400 focus:outline-none"
                        >
                          {!TOPIC_OPTIONS.includes(topic) && (
                            <option value={topic}>{topic}</option>
                          )}
                          {TOPIC_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="spd-message" className="block text-xs font-medium text-slate-300">
                        Workflow Challenge or Project Goals *
                      </label>
                      <textarea
                        id="spd-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Briefly describe what you want to streamline, automate, or grow..."
                        className="mt-2 w-full rounded-xl border border-white/15 bg-slate-950/75 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-xs font-medium text-rose-300">
                        {error}
                      </p>
                    )}

                    <div className="flex flex-col justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                      <p className="text-xs text-slate-400">
                        Includes a free 15-minute discovery call &amp; transparent scope quote.
                      </p>
                      <button
                        type="submit"
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-xs font-semibold text-white shadow-[0_8px_28px_rgba(37,99,235,0.35)] transition-all duration-200 hover:brightness-110 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Request Free Consultation</span>
                        <Send className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </form>
                )}
              </GlassTiltCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 15: Sophisticated Footer */}
      <footer className="border-t border-white/10 bg-[#02050d] py-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-2.5">
                <SpdHexMark className="h-7 w-7" />
                <span className="font-display text-lg font-bold tracking-[0.06em] text-white">
                  {BRAND.name}
                </span>
              </div>
              <p className="mt-2.5 text-sm text-slate-300">{BRAND.tagline}</p>
              <p className="mt-1 text-xs text-slate-500">
                {BRAND.visionHeadline} · {BRAND.location}
              </p>
            </div>

            <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-400">
              <a href="#why-spd" className="hover:text-white transition-colors">
                Why SPD
              </a>
              <a href="#services" className="hover:text-white transition-colors">
                Services
              </a>
              <a href="#process" className="hover:text-white transition-colors">
                Process
              </a>
              <a href="#scenarios" className="hover:text-white transition-colors">
                Scenarios
              </a>
              <a href="#pricing" className="hover:text-white transition-colors">
                Pricing
              </a>
              <a href="#founders" className="hover:text-white transition-colors">
                Founders
              </a>
              <a
                href={BRAND.portfolioUrl}
                target="_blank"
                rel="noreferrer"
                className="text-sky-300 hover:text-sky-200 transition-colors"
              >
                Portfolio
              </a>
            </nav>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} SPD HORIZON. All rights reserved.</p>
            <p>
              {BRAND.phoneDisplay} · {BRAND.email} ·{' '}
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="text-sky-300 hover:text-sky-200 transition-colors"
              >
                Instagram {BRAND.instagramHandle}
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
