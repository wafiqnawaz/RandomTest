import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  ArrowRight,
  Check,
  Mic,
  Plus,
  Send,
  UtensilsCrossed,
  QrCode,
  ChefHat,
  Receipt,
  BarChart3,
} from 'lucide-react'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import { ScrollReveal } from '../components/ScrollReveal'

const PALATE_LIVE_URL = 'https://palate-staging.nayaklabs-ai.workers.dev'

interface SampleDish {
  name: string
  note: string
  price: string
  tag: string
}

interface SamplePrompt {
  id: string
  query: string
  reply: string
  dishes: SampleDish[]
}

const SAMPLE_PROMPTS: SamplePrompt[] = [
  {
    id: 'spicy-veg',
    query: 'Something spicy and veg under 300',
    reply: 'Two great matches — both veg, properly spicy, under ₹300:',
    dishes: [
      {
        name: 'Paneer Tikka',
        note: 'Char-grilled cottage cheese, mint chutney · Medium spice',
        price: '₹299',
        tag: 'Veg',
      },
      {
        name: 'Aloo 65',
        note: 'Crisp, curry leaves, red chillies · Hot',
        price: '₹199',
        tag: 'Veg',
      },
    ],
  },
  {
    id: 'pairing',
    query: 'Add paneer tikka and suggest a main to share',
    reply: 'Paneer Tikka added to your shortlist. Here is a main that pairs well:',
    dishes: [
      {
        name: 'Paneer Tikka',
        note: 'Char-grilled, mint chutney · Added to shortlist',
        price: '₹299',
        tag: 'In Shortlist',
      },
      {
        name: 'House Dal & Butter Naan',
        note: 'Slow-simmered lentils with warm tandoor breads for the table',
        price: '₹340',
        tag: 'To Share',
      },
    ],
  },
  {
    id: 'mild-group',
    query: 'Make it less spicy - and something for four people',
    reply: 'Keeping it mild and easy to share for a table of four:',
    dishes: [
      {
        name: 'Chicken 65 (Mild)',
        note: 'Tossed light, curry leaves, crisp finish',
        price: '₹329',
        tag: 'Bestseller',
      },
      {
        name: 'Assorted Bread Basket',
        note: 'Fresh tandoor naan and roti set for four',
        price: '₹240',
        tag: 'Table Share',
      },
    ],
  },
]

const GUEST_FEATURES = [
  'Scan the table QR — no app download, the menu opens on the phone.',
  'Search dishes, or filter by veg, Jain, vegan, budget, spice, and allergens.',
  'Ask Palate in plain language (text or voice) and add recommended dishes in one tap.',
  'Order to the table and see the receipt when the bill is closed.',
]

const RESTAURANT_FEATURES = [
  'Upload an existing menu as a photo, PDF, CSV, or Excel file to go digital.',
  'Manage dishes, tables, and print-ready QR codes from a single dashboard.',
  'Send live orders to the kitchen, print price-free KOTs and guest receipts.',
  'Record cash, UPI, and card payments, split bills, and read analytics that matter.',
]

const FLOW_STEPS = [
  {
    num: '01',
    title: 'Upload the menu',
    desc: 'Import your current menu from a photo, PDF, CSV, or Excel file instead of retyping every dish.',
  },
  {
    num: '02',
    title: 'Put QR on tables',
    desc: 'Each table gets its own QR code, exported ready to print for your dining room.',
  },
  {
    num: '03',
    title: 'Guests order, kitchen cooks',
    desc: 'Orders flow live to the kitchen display; billing and receipts close the loop at the counter.',
  },
]

const OPS_PILLARS = [
  {
    icon: ChefHat,
    title: 'Kitchen',
    desc: 'Live table orders, kitchen display view, and clean price-free KOT printing.',
  },
  {
    icon: Receipt,
    title: 'Billing',
    desc: 'Guest bills, split payments, and receipts — kept separate from the restaurant’s Palate subscription.',
  },
  {
    icon: BarChart3,
    title: 'Insights',
    desc: 'Dish performance, revenue, table activity, and what guests actually ask Palate for.',
  },
]

export default function ProductsPage() {
  const [activePromptId, setActivePromptId] = useState<string>(SAMPLE_PROMPTS[0].id)
  const [addedDishes, setAddedDishes] = useState<Record<string, boolean>>({})

  const activePrompt =
    SAMPLE_PROMPTS.find((p) => p.id === activePromptId) ?? SAMPLE_PROMPTS[0]

  const toggleDish = (name: string) => {
    setAddedDishes((prev) => ({ ...prev, [name]: !prev[name] }))
  }

  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] relative selection:bg-[var(--accent-primary)] selection:text-white transition-colors duration-300">
      <Navbar />

      <main className="pt-28 sm:pt-36 pb-24 px-6 md:px-10 max-w-[1160px] mx-auto">
        {/* ── HERO ── */}
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pb-16 sm:pb-20 border-b border-[var(--border-base)]">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border-base)] bg-[var(--bg-surface)] text-[11px] font-mono text-[var(--accent-primary)] mb-5">
                <UtensilsCrossed className="w-3.5 h-3.5" />
                <span>Signature Product · palate.</span>
              </div>

              <h1 className="font-display font-bold text-[clamp(2.4rem,5.2vw,4rem)] leading-[1.06] tracking-tight text-[var(--text-primary)] mb-5">
                Talk to the menu.
                <br />
                Order in your own words.
              </h1>

              <p className="font-body text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-[54ch] mb-8">
                Palate turns a restaurant’s menu into a living, conversational ordering experience. Guests scan a QR code at the table, ask for what they feel like eating — by text or voice — and order from the live menu. The restaurant runs menu, kitchen, billing, and insights from one workspace.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={PALATE_LIVE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center gap-2"
                >
                  <span>Try Palate live</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="https://www.instagram.com/nayaklabs.si"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost inline-flex items-center gap-2"
                >
                  <span>@nayaklabs.si</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Quiet Interactive Ask Palate Preview */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[var(--border-base)] bg-[var(--bg-card)] overflow-hidden">
                <div className="px-5 py-3.5 border-b border-[var(--border-base)] flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-display font-bold text-sm text-[var(--text-primary)]">
                      palate.
                    </span>
                    <span className="text-[var(--text-muted)]">·</span>
                    <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                      Ask Palate
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    Table 4 · Live menu
                  </span>
                </div>

                {/* Prompt switcher */}
                <div className="px-5 pt-4 flex flex-wrap gap-2">
                  {SAMPLE_PROMPTS.map((item) => {
                    const active = item.id === activePrompt.id
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActivePromptId(item.id)}
                        className={`px-3 py-1.5 rounded-full text-xs font-body border transition-colors cursor-pointer text-left ${
                          active
                            ? 'bg-[var(--accent-primary)]/12 border-[var(--accent-primary)] text-[var(--text-primary)] font-medium'
                            : 'bg-transparent border-[var(--border-base)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        “{item.query}”
                      </button>
                    )
                  })}
                </div>

                {/* Conversation preview */}
                <div className="p-5 space-y-4">
                  <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-[var(--accent-primary)] text-white px-4 py-2.5 text-sm font-body">
                    {activePrompt.query}
                  </div>

                  <div className="space-y-3">
                    <p className="text-xs font-body text-[var(--text-secondary)]">
                      {activePrompt.reply}
                    </p>

                    <div className="space-y-2.5">
                      {activePrompt.dishes.map((dish) => {
                        const isAdded = !!addedDishes[dish.name]
                        return (
                          <div
                            key={dish.name}
                            className="p-3.5 rounded-xl border border-[var(--border-base)] bg-[var(--bg-surface)] flex items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="font-display font-semibold text-sm text-[var(--text-primary)]">
                                  {dish.name}
                                </span>
                                <span className="font-mono text-[10px] px-2 py-0.5 rounded-full border border-[var(--border-base)] text-[var(--text-muted)]">
                                  {dish.tag}
                                </span>
                              </div>
                              <p className="font-body text-xs text-[var(--text-secondary)] mt-0.5">
                                {dish.note}
                              </p>
                              <div className="font-mono text-xs font-medium text-[var(--text-primary)] mt-1">
                                {dish.price}
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => toggleDish(dish.name)}
                              className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-body font-medium border inline-flex items-center gap-1 transition-colors cursor-pointer ${
                                isAdded
                                  ? 'bg-[var(--accent-primary)] border-[var(--accent-primary)] text-white'
                                  : 'bg-[var(--bg-card)] border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]'
                              }`}
                            >
                              {isAdded ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  <span>Added</span>
                                </>
                              ) : (
                                <>
                                  <Plus className="w-3.5 h-3.5" />
                                  <span>Add</span>
                                </>
                              )}
                            </button>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Mock input bar */}
                  <div className="pt-2 flex items-center gap-2">
                    <div className="flex-1 px-3.5 py-2 rounded-full border border-[var(--border-base)] bg-[var(--bg-surface-inset)] text-xs font-body text-[var(--text-muted)]">
                      Ask anything about the menu…
                    </div>
                    <span
                      className="w-8 h-8 rounded-full border border-[var(--border-base)] bg-[var(--bg-surface)] flex items-center justify-center text-[var(--text-secondary)]"
                      aria-hidden="true"
                    >
                      <Mic className="w-3.5 h-3.5" />
                    </span>
                    <span
                      className="w-8 h-8 rounded-full bg-[var(--accent-primary)] flex items-center justify-center text-white"
                      aria-hidden="true"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
              <p className="font-mono text-[11px] text-[var(--text-muted)] mt-3 text-right">
                Interactive sample using dishes from the Palate showcase doc.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* ── FOR GUESTS & FOR RESTAURANTS ── */}
        <ScrollReveal>
          <section className="py-16 sm:py-20 border-b border-[var(--border-base)]">
            <div className="max-w-2xl mb-10">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent-primary)] mb-2">
                What Palate Does
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-4xl tracking-tight text-[var(--text-primary)] leading-tight">
                One QR menu for guests. One workspace for the restaurant.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              <div className="p-6 sm:p-8 rounded-2xl border border-[var(--border-base)] bg-[var(--bg-card)]">
                <div className="flex items-center gap-2.5 mb-5">
                  <QrCode className="w-4 h-4 text-[var(--accent-primary)]" />
                  <h3 className="font-display font-bold text-lg text-[var(--text-primary)]">
                    For guests
                  </h3>
                </div>
                <ul className="space-y-3.5 font-body text-sm text-[var(--text-secondary)] leading-relaxed">
                  {GUEST_FEATURES.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)] shrink-0 mt-2" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl border border-[var(--border-base)] bg-[var(--bg-card)]">
                <div className="flex items-center gap-2.5 mb-5">
                  <UtensilsCrossed className="w-4 h-4 text-[var(--accent-primary)]" />
                  <h3 className="font-display font-bold text-lg text-[var(--text-primary)]">
                    For restaurants
                  </h3>
                </div>
                <ul className="space-y-3.5 font-body text-sm text-[var(--text-secondary)] leading-relaxed">
                  {RESTAURANT_FEATURES.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)] shrink-0 mt-2" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* ── 3-STEP FLOW ── */}
        <ScrollReveal>
          <section className="py-16 sm:py-20 border-b border-[var(--border-base)]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {FLOW_STEPS.map((step) => (
                <div key={step.num} className="space-y-2.5">
                  <div className="font-mono text-xs text-[var(--accent-primary)] font-semibold">
                    {step.num}
                  </div>
                  <h3 className="font-display font-bold text-xl text-[var(--text-primary)]">
                    {step.title}
                  </h3>
                  <p className="font-body text-sm text-[var(--text-secondary)] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* ── BEHIND THE TABLE ── */}
        <ScrollReveal>
          <section className="py-16 sm:py-20 border-b border-[var(--border-base)]">
            <div className="max-w-2xl mb-10">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent-primary)] mb-2">
                Behind the table
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[var(--text-primary)] mb-3">
                Built for real dining rooms, not dashboards for their own sake.
              </h2>
              <p className="font-body text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                Voice works on both sides too: guests can speak their order, and owners can add menu items by dictating them instead of typing through forms.
              </p>
            </div>

            <div className="divide-y divide-[var(--border-base)] border-t border-b border-[var(--border-base)]">
              {OPS_PILLARS.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.title}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start sm:items-center"
                  >
                    <div className="sm:col-span-3 flex items-center gap-3">
                      <Icon className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
                      <span className="font-display font-semibold text-base text-[var(--text-primary)]">
                        {item.title}
                      </span>
                    </div>
                    <p className="sm:col-span-9 font-body text-sm text-[var(--text-secondary)] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                )
              })}
            </div>
          </section>
        </ScrollReveal>

        {/* ── LIVE PREVIEW CTA ── */}
        <ScrollReveal>
          <section className="pt-16 sm:pt-20 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="font-mono text-xs text-[var(--accent-primary)] mb-1">
                Scan. Ask. Order.
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[var(--text-primary)]">
                See Palate running live.
              </h2>
              <p className="font-body text-sm text-[var(--text-secondary)] mt-1">
                palate-staging.nayaklabs-ai.workers.dev
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={PALATE_LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2"
              >
                <span>Open live preview</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <Link
                to="/services"
                className="btn-ghost inline-flex items-center gap-2"
              >
                <span>Work with us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        </ScrollReveal>
      </main>

      <Footer />
    </div>
  )
}
