import Link from 'next/link';
import { ArrowRight, Calculator, ChartLine, Check, ShieldCheck, Wallet } from 'lucide-react';
import { LivePrices } from '@/components/live-prices';

const features = [
  {
    icon: ShieldCheck,
    title: 'Halal stock screener',
    body: 'AAOIFI debt, cash and revenue screens, with the purification amount worked out for you.',
    wide: true,
  },
  {
    icon: Calculator,
    title: 'Zakat calculator',
    body: 'Nisab-aware, step by step, with a saved history for every hawl.',
  },
  {
    icon: ChartLine,
    title: 'Portfolio tracking',
    body: 'Holdings, gain/loss and a compliance badge on every position.',
  },
  {
    icon: Wallet,
    title: 'Budgets and cash flow',
    body: 'Category budgets, reports and net worth in one place.',
    wide: true,
  },
];

const steps = [
  { title: 'Add your holdings', body: 'Enter what you own, or start with a watchlist.' },
  { title: 'See what is compliant', body: 'Every position gets a clear halal or review badge.' },
  { title: 'Settle your zakat', body: 'Know what is due and what to purify, with a history.' },
];

export default function Home() {
  return (
    <div className="relative flex w-full flex-1 flex-col overflow-hidden">
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute inset-x-0 top-0 -z-10 h-136"
      />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-24 px-6 py-16 sm:py-24">
        <section className="grid items-center gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium tracking-wide text-emerald-800 uppercase dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300">
              BarakahFi
            </p>
            <h1 className="max-w-xl text-4xl leading-tight font-semibold tracking-tight sm:text-6xl">
              Personal finance that{' '}
              <span className="text-emerald-700 dark:text-emerald-400">respects your faith.</span>
            </h1>
            <p className="max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
              Track investments, screen stocks for Sharia compliance, calculate zakat and manage
              budgets, all in one place.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/register"
                className="group inline-flex items-center gap-2 rounded-full bg-emerald-700 px-6 py-3 font-medium text-white shadow-sm transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                Get started
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/login"
                className="rounded-full border border-zinc-300 px-6 py-3 font-medium transition-colors hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500 dark:border-zinc-700 dark:hover:bg-zinc-900"
              >
                Sign in
              </Link>
            </div>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              {['AAOIFI screening methodology', 'Nisab-aware zakat', 'Your data stays yours'].map(
                (t) => (
                  <li key={t} className="inline-flex items-center gap-1.5">
                    <Check className="size-4 text-emerald-700 dark:text-emerald-400" />
                    {t}
                  </li>
                ),
              )}
            </ul>
          </div>

          <div className="flex justify-center lg:justify-end">
            <LivePrices />
          </div>
        </section>

        <section aria-labelledby="features" className="flex flex-col gap-8">
          <div className="max-w-2xl">
            <h2 id="features" className="text-3xl font-semibold tracking-tight">
              Everything your money needs, in line with your values
            </h2>
            <p className="mt-3 text-zinc-600 dark:text-zinc-400">
              One place to invest, purify, give and plan, without a spreadsheet.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {features.map((f) => (
              <article
                key={f.title}
                className={`group rounded-2xl border border-zinc-200 p-6 transition-all hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-900/5 dark:border-zinc-800 dark:hover:border-emerald-800 ${
                  f.wide ? 'lg:col-span-4' : 'lg:col-span-2'
                }`}
              >
                <span className="inline-flex size-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                  <f.icon className="size-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                <p className="mt-1.5 text-zinc-600 dark:text-zinc-400">{f.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="how" className="flex flex-col gap-8">
          <h2 id="how" className="text-3xl font-semibold tracking-tight">
            How it works
          </h2>
          <ol className="grid gap-6 sm:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="flex flex-col gap-2">
                <span className="flex size-9 items-center justify-center rounded-full border border-emerald-300 text-sm font-semibold text-emerald-800 dark:border-emerald-800 dark:text-emerald-300">
                  {i + 1}
                </span>
                <h3 className="font-semibold">{s.title}</h3>
                <p className="text-zinc-600 dark:text-zinc-400">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-emerald-800 px-8 py-10 text-white sm:flex-row sm:items-center dark:bg-emerald-900">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              Start with a clear conscience.
            </h2>
            <p className="mt-1 text-emerald-100">Create a free account in under a minute.</p>
          </div>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-medium text-emerald-900 transition-colors hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Get started
            <ArrowRight className="size-4" />
          </Link>
        </section>
      </main>

      <footer className="border-t border-zinc-200 py-6 text-center text-sm text-zinc-500 dark:border-zinc-800">
        BarakahFi. Built with Next.js, NestJS and PostgreSQL.
      </footer>
    </div>
  );
}
