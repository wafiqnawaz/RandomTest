import React from 'react'
import { Link } from 'react-router-dom'
import { ScrollReveal } from '../ScrollReveal'
import { SectionEyebrow } from '../SectionEyebrow'
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  GraduationCap,
  CheckCircle2,
  Database,
  Bot,
  Layers,
  Globe,
  Palette,
  MessageSquare,
  QrCode,
  ChefHat,
  Receipt,
} from 'lucide-react'

const PALATE_HIGHLIGHTS = [
  {
    icon: MessageSquare,
    title: 'Ask Palate (Text & Voice)',
    desc: 'Guests describe what they want in plain language and add real dishes from the live menu in one tap.',
  },
  {
    icon: QrCode,
    title: 'Zero-App Table QR',
    desc: 'Import a menu from photo, PDF, CSV, or Excel and export print-ready QR codes per table.',
  },
  {
    icon: ChefHat,
    title: 'Kitchen & KOTs',
    desc: 'Live orders hit the kitchen display with clean, price-free KOT printing.',
  },
  {
    icon: Receipt,
    title: 'Billing & Insights',
    desc: 'Record cash, UPI, or card payments, split bills, and see what dishes and questions drive demand.',
  },
]

export function PillarStack() {
  return (
    <div className="w-full">
      {/* =========================================================================
          DIVISION 01: SIGNATURE PRODUCT — PALATE
          ========================================================================= */}
      <section
        id="products"
        className="py-16 md:py-24 flex flex-col justify-center border-t border-[var(--border-base)] relative scroll-mt-20"
      >
        <div className="max-w-[1240px] mx-auto px-6 md:px-10">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-6 gap-3">
            <ScrollReveal delay={0}>
              <SectionEyebrow label="Signature Product" />
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.08}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-10">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border-base)] bg-[var(--bg-surface)] text-[11px] font-mono text-[var(--accent-primary)] font-medium mb-4">
                  <span>palate.</span>
                  <span className="text-[var(--text-muted)]">· AI-Powered QR Menus</span>
                </div>

                <h2 className="text-section-h font-display font-bold text-[var(--text-primary)] tracking-tight leading-[1.08] mb-4">
                  Talk to the menu. Order in your own words.
                </h2>

                <p className="font-body text-base text-[var(--text-secondary)] leading-relaxed max-w-[60ch] mb-6">
                  Palate turns a restaurant’s menu into a living, conversational ordering experience. Guests scan a QR code at the table, ask for what they feel like eating by text or voice, and order from the live menu. Restaurants run menu, kitchen, billing, and insights from one workspace.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to="/products"
                    className="btn-primary inline-flex items-center gap-2"
                  >
                    <span>Explore Palate</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href="https://palate-staging.nayaklabs-ai.workers.dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost inline-flex items-center gap-2"
                  >
                    <span>Try live preview</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Clean, calm capability list (hairline-divided, zero box clutter) */}
              <div className="lg:col-span-5 divide-y divide-[var(--border-base)] border-t border-b border-[var(--border-base)]">
                {PALATE_HIGHLIGHTS.map((item) => {
                  const Icon = item.icon
                  return (
                    <div key={item.title} className="py-4 flex items-start gap-3.5">
                      <div className="p-2 rounded-lg bg-[var(--bg-surface-elevated)] border border-[var(--border-base)] text-[var(--accent-primary)] shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-display font-semibold text-sm text-[var(--text-primary)] mb-0.5">
                          {item.title}
                        </h3>
                        <p className="font-body text-xs text-[var(--text-secondary)] leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </ScrollReveal>

          {/* Quiet sample prompts strip */}
          <ScrollReveal delay={0.14}>
            <div className="pt-6 border-t border-[var(--border-base)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mr-1">
                  Guests ask:
                </span>
                {[
                  '“Something spicy and veg under 300”',
                  '“Add paneer tikka and suggest a main to share”',
                ].map((prompt) => (
                  <span
                    key={prompt}
                    className="px-3 py-1.5 rounded-full border border-[var(--border-base)] bg-[var(--bg-card)] text-xs font-body text-[var(--text-secondary)]"
                  >
                    {prompt}
                  </span>
                ))}
              </div>

              <span className="font-mono text-xs text-[var(--text-muted)] shrink-0">
                Scan. Ask. Order.
              </span>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =========================================================================
          DIVISION 02: SERVICES
          ========================================================================= */}
      <section
        id="services"
        className="py-14 md:py-18 flex flex-col justify-center border-t border-[var(--border-base)] relative scroll-mt-20"
      >
        <div className="max-w-[1240px] mx-auto px-6 md:px-10">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-6 gap-3">
            <ScrollReveal delay={0}>
              <SectionEyebrow label="Engineering Services" />
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.08}>
            <div className="max-w-3xl mb-8">
              <h2 className="text-section-h font-display font-bold text-[var(--text-primary)] tracking-tight leading-[1.1] mb-3">
                Senior engineering teams for your product.
              </h2>
              <p className="font-body text-base text-[var(--text-secondary)] leading-relaxed">
                We partner with founders and product teams to design, code, and ship full-stack web applications, FastAPI backends, and cloud infrastructure.
              </p>
            </div>
          </ScrollReveal>

          {/* 4 Core Service Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            <ScrollReveal delay={0.12}>
              <div className="card-tactile p-6 sm:p-7 flex flex-col justify-between h-full border border-[var(--border-base)]">
                <div className="p-3 rounded-2xl bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] w-fit mb-4 shadow-sm">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-[var(--text-primary)] mb-2">
                    FastAPI Backends
                  </h3>
                  <p className="font-body text-xs text-[var(--text-secondary)] leading-relaxed">
                    High-performance Python APIs, asynchronous task workers, and clean database integrations.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.16}>
              <div className="card-tactile p-6 sm:p-7 flex flex-col justify-between h-full border border-[var(--border-base)]">
                <div className="p-3 rounded-2xl bg-[var(--accent-secondary)]/10 text-[var(--accent-secondary)] w-fit mb-4 shadow-sm">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-[var(--text-primary)] mb-2">
                    Full-Stack Web Apps
                  </h3>
                  <p className="font-body text-xs text-[var(--text-secondary)] leading-relaxed">
                    Customer portals, admin dashboards, and SaaS platforms built with Next.js, TypeScript, and clean code.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="card-tactile p-6 sm:p-7 flex flex-col justify-between h-full border border-[var(--border-base)]">
                <div className="p-3 rounded-2xl bg-[var(--accent-tertiary)]/10 text-[var(--accent-tertiary)] w-fit mb-4 shadow-sm">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-[var(--text-primary)] mb-2">
                    Cloud & Databases
                  </h3>
                  <p className="font-body text-xs text-[var(--text-secondary)] leading-relaxed">
                    PostgreSQL schemas, Redis caching, and zero-lock-in cloud architecture deployed directly to your accounts.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.24}>
              <div className="card-tactile p-6 sm:p-7 flex flex-col justify-between h-full border border-[var(--border-base)]">
                <div className="p-3 rounded-2xl bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] w-fit mb-4 shadow-sm">
                  <Palette className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-[var(--text-primary)] mb-2">
                    UI & Product Design
                  </h3>
                  <p className="font-body text-xs text-[var(--text-secondary)] leading-relaxed">
                    Clean interfaces, accessible component systems, and smooth micro-interactions that make software feel fast.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Full Services Showcase Action Trigger (3D Tactile Banner) */}
          <ScrollReveal delay={0.28}>
            <Link
              to="/services"
              className="card-tactile p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group cursor-pointer border border-[var(--border-base)] transition-all duration-300 hover:shadow-2xl"
            >
              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-2xl bg-[var(--accent-secondary)] text-white font-bold shadow-md group-hover:scale-105 group-hover:shadow-[0_0_20px_var(--accent-glow)] transition-all duration-300">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display font-bold text-base text-[var(--text-primary)] group-hover:text-[var(--accent-secondary)] transition-colors">
                    Explore our engineering capabilities & architecture
                  </div>
                  <div className="font-body text-xs text-[var(--text-secondary)]">
                    View our core stack, system architecture patterns, and engineering engagement models.
                  </div>
                </div>
              </div>
              <div className="btn-primary py-2 px-4 text-xs font-body font-semibold shrink-0">
                <span>View services</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* =========================================================================
          DIVISION 03: ACADEMICS / TRAINING
          ========================================================================= */}
      <section
        id="academics"
        className="py-14 md:py-18 flex flex-col justify-center border-t border-[var(--border-base)] relative scroll-mt-20"
      >
        <div className="max-w-[1240px] mx-auto px-6 md:px-10">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-6 gap-3">
            <ScrollReveal delay={0}>
              <SectionEyebrow label="Technical Training" />
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.08}>
            <div className="max-w-3xl mb-8">
              <h2 className="text-section-h font-display font-bold text-[var(--text-primary)] tracking-tight leading-[1.1] mb-3">
                Learn by building real software, not watching videos.
              </h2>
              <p className="font-body text-base text-[var(--text-secondary)] leading-relaxed">
                Hands-on training in real-world systems architecture, backend engineering, and production codebases taught live by practicing builders.
              </p>
            </div>
          </ScrollReveal>

          {/* Curriculum Teaser Cards (3D Tactile Cards) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <ScrollReveal delay={0.12}>
              <div className="card-tactile p-6 sm:p-7 flex flex-col justify-between h-full border border-[var(--border-base)]">
                <div>
                  <span className="font-body text-xs px-2.5 py-0.5 rounded-full border border-[var(--border-base)] bg-[var(--bg-surface)] text-[var(--accent-tertiary)] font-semibold shadow-xs">
                    Track 01
                  </span>
                  <h3 className="font-display font-bold text-lg text-[var(--text-primary)] mt-3 mb-2">
                    FastAPI & Backend Systems
                  </h3>
                  <p className="font-body text-xs text-[var(--text-secondary)] leading-relaxed mb-4">
                    10 weeks of building asynchronous APIs, database migrations, authentication, and background task workers.
                  </p>
                </div>
                <div className="pt-3 border-t border-[var(--border-base)] flex items-center gap-2 text-xs font-body text-[var(--text-primary)]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-tertiary)]" />
                  <span>Capstone: Production FastAPI microservice</span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.16}>
              <div className="card-tactile p-6 sm:p-7 flex flex-col justify-between h-full border border-[var(--border-base)]">
                <div>
                  <span className="font-body text-xs px-2.5 py-0.5 rounded-full border border-[var(--border-base)] bg-[var(--bg-surface)] text-[var(--accent-tertiary)] font-semibold shadow-xs">
                    Track 02
                  </span>
                  <h3 className="font-display font-bold text-lg text-[var(--text-primary)] mt-3 mb-2">
                    DSA & Systems Design
                  </h3>
                  <p className="font-body text-xs text-[var(--text-secondary)] leading-relaxed mb-4">
                    10 weeks of hands-on data structures, concurrency, caching, rate limiting, and distributed architecture fundamentals.
                  </p>
                </div>
                <div className="pt-3 border-t border-[var(--border-base)] flex items-center gap-2 text-xs font-body text-[var(--text-primary)]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-tertiary)]" />
                  <span>Capstone: Distributed URL shortener & cache</span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="card-tactile p-6 sm:p-7 flex flex-col justify-between h-full border border-[var(--border-base)]">
                <div>
                  <span className="font-body text-xs px-2.5 py-0.5 rounded-full border border-[var(--border-base)] bg-[var(--bg-surface)] text-[var(--accent-tertiary)] font-semibold shadow-xs">
                    Track 03
                  </span>
                  <h3 className="font-display font-bold text-lg text-[var(--text-primary)] mt-3 mb-2">
                    Production Full-Stack Craft
                  </h3>
                  <p className="font-body text-xs text-[var(--text-secondary)] leading-relaxed mb-4">
                    8 weeks of building and launching a complete production SaaS product with auth, database migrations, and CI/CD.
                  </p>
                </div>
                <div className="pt-3 border-t border-[var(--border-base)] flex items-center gap-2 text-xs font-body text-[var(--text-primary)]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-tertiary)]" />
                  <span>Capstone: Live production SaaS app</span>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Full Academics Showcase Action Trigger (3D Tactile Banner) */}
          <ScrollReveal delay={0.24}>
            <Link
              to="/academics"
              className="card-tactile p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group cursor-pointer border border-[var(--border-base)] transition-all duration-300 hover:shadow-2xl"
            >
              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-2xl bg-[var(--accent-tertiary)] text-white font-bold shadow-md group-hover:scale-105 group-hover:shadow-[0_0_20px_var(--accent-glow)] transition-all duration-300">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display font-bold text-base text-[var(--text-primary)] group-hover:text-[var(--accent-tertiary)] transition-colors">
                    Explore training schedules & syllabus
                  </div>
                  <div className="font-body text-xs text-[var(--text-secondary)]">
                    Review weekly session breakdowns, capstone projects, and enrollment details.
                  </div>
                </div>
              </div>
              <div className="btn-primary py-2 px-4 text-xs font-body font-semibold shrink-0">
                <span>View all tracks</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}

