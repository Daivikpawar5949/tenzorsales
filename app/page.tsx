import { LeadCaptureForm } from '@/components/lead-capture-form';
import { TenzorLogo } from '@/components/tenzor-logo';

const logoNames = ['Apollo', 'Clay', 'Instantly', 'HubSpot', 'Salesforce', 'Smartlead'];
const processCards = [
  {
    title: 'Data Mining',
    body: 'Build lists from high-signal accounts, enriched around the exact buying committee you want in the funnel.'
  },
  {
    title: 'AI Enrichment',
    body: 'Validate fit, detect context, and keep every contact tied to a real revenue hypothesis instead of generic data.'
  },
  {
    title: 'Multi-channel Outreach',
    body: 'Run email, LinkedIn, and follow-up sequences that stay direct, relevant, and conversion-focused.'
  }
];

const stats = [
  { value: '40+', label: 'meetings booked in a single campaign window' },
  { value: '3.8x', label: 'pipeline efficiency lift over cold outbound baselines' },
  { value: '72h', label: 'to launch a first controlled outreach system' }
];

export default function HomePage() {
  return (
    <main className="bg-white text-black">
      <header className="sticky top-0 z-50 border-b-2 border-black bg-white/95 backdrop-blur-0">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
          <a href="#top" className="text-black">
            <TenzorLogo size="sm" />
          </a>
          <nav className="hidden gap-8 font-mono text-xs uppercase tracking-[0.3em] text-black md:flex">
            <a className="transition hover:translate-y-[-1px]" href="#proof">Proof</a>
            <a className="transition hover:translate-y-[-1px]" href="#engine">Engine</a>
            <a className="transition hover:translate-y-[-1px]" href="#stack">Stack</a>
            <a className="transition hover:translate-y-[-1px]" href="#results">Results</a>
            <a className="transition hover:translate-y-[-1px]" href="#contact">Contact</a>
          </nav>
          <a
            href="#contact"
            className="border-2 border-black bg-black px-4 py-2 font-mono text-xs uppercase tracking-[0.3em] text-white transition hover:bg-white hover:text-black"
          >
            Schedule Call
          </a>
        </div>
      </header>

      <section id="top" className="border-b-2 border-black">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-[1.4fr_0.8fr] md:px-8 md:py-24">
          <div className="space-y-8">
            <div className="text-black">
              <TenzorLogo size="lg" />
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.45em] text-[#4d4d4d]">
              Predictable Revenue. Qualified Pipeline.
            </p>
            <h1 className="max-w-4xl text-5xl font-black uppercase tracking-tighter text-black md:text-7xl lg:text-8xl">
              Build a pipeline system that sells the meeting before your team joins the call.
            </h1>
            <p className="max-w-2xl font-mono text-base leading-8 text-[#1a1a1a] md:text-lg">
              Tenzor is a B2B lead generation agency for teams that want a controlled outbound engine, cleaner targeting,
              and meetings that look like real opportunities.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#contact"
                className="border-2 border-black bg-black px-5 py-3 font-mono text-xs uppercase tracking-[0.3em] text-white transition hover:bg-white hover:text-black"
              >
                Book Strategy Call
              </a>
              <a
                href="#engine"
                className="border-2 border-black bg-white px-5 py-3 font-mono text-xs uppercase tracking-[0.3em] text-black transition hover:bg-black hover:text-white"
              >
                See the Engine
              </a>
            </div>
          </div>

          <div className="grid gap-4 self-end">
            <div className="border-2 border-black bg-black p-6 text-white shadow-brutal">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#d9d9d9]">Current focus</p>
              <p className="mt-4 text-3xl font-black uppercase tracking-tighter">Qualified pipeline over vanity volume.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <MetricCard title="Launch speed" value="72h" />
              <MetricCard title="Primary output" value="Meetings" />
            </div>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-b-2 border-black bg-[#f5f5f5] py-4">
        <div className="animate-[marquee_22s_linear_infinite] whitespace-nowrap font-mono text-xs uppercase tracking-[0.4em] text-black">
          {logoNames.map((name) => (
            <span key={name} className="mx-8 inline-block border border-black px-4 py-1">
              {name}
            </span>
          ))}
          {logoNames.map((name) => (
            <span key={`${name}-repeat`} className="mx-8 inline-block border border-black px-4 py-1">
              {name}
            </span>
          ))}
        </div>
      </div>

      <section id="proof" className="border-b-2 border-black bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.45em] text-[#4d4d4d]">The proof</p>
              <h2 className="mt-3 max-w-3xl text-3xl font-black uppercase tracking-tighter md:text-5xl">
                We work like an operator, not a creative agency.
              </h2>
            </div>
            <p className="max-w-xl font-mono text-sm leading-7 text-[#1a1a1a]">
              Every list, sequence, and handoff is designed to produce cleaner conversations with buyers who already fit.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {logoNames.map((name) => (
              <div key={name} className="flex h-24 items-center justify-center border-2 border-black bg-[#f5f5f5] font-black uppercase tracking-[0.35em] text-black">
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="engine" className="border-b-2 border-black bg-[#f5f5f5]">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
          <p className="font-mono text-xs uppercase tracking-[0.45em] text-[#4d4d4d]">The Tenzor engine</p>
          <h2 className="mt-3 max-w-4xl text-3xl font-black uppercase tracking-tighter md:text-5xl">
            A narrow process that creates consistent pipeline.
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {processCards.map((card, index) => (
              <article key={card.title} className="border-2 border-black bg-white p-6 shadow-brutal transition hover:-translate-y-1">
                <p className="font-mono text-xs uppercase tracking-[0.4em] text-[#4d4d4d]">0{index + 1}</p>
                <h3 className="mt-4 text-2xl font-black uppercase tracking-tighter">{card.title}</h3>
                <p className="mt-4 font-mono text-sm leading-7 text-[#1a1a1a]">{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="stack" className="border-b-2 border-black bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-[0.9fr_1.1fr] md:px-8 md:py-24">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.45em] text-[#4d4d4d]">Tech stack</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-black uppercase tracking-tighter md:text-5xl">
              Tools chosen for signal, speed, and traceability.
            </h2>
            <p className="mt-6 max-w-xl font-mono text-sm leading-7 text-[#1a1a1a]">
              Apollo for data depth. Clay for enrichment. Instantly for delivery. Everything stays measured and explicit.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {['Apollo', 'Clay', 'Instantly', 'Smartlead', 'HubSpot', 'LinkedIn'].map((tool) => (
              <div key={tool} className="border-2 border-black bg-[#f5f5f5] p-6 font-black uppercase tracking-[0.35em] text-black transition hover:bg-black hover:text-white">
                {tool}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="results" className="border-b-2 border-black bg-[#f5f5f5]">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
          <p className="font-mono text-xs uppercase tracking-[0.45em] text-[#4d4d4d]">Case study / results</p>
          <h2 className="mt-3 max-w-4xl text-3xl font-black uppercase tracking-tighter md:text-5xl">
            Measurable output, not campaign theater.
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.value} className="border-2 border-black bg-white p-6 shadow-brutal">
                <p className="text-4xl font-black uppercase tracking-tighter">{stat.value}</p>
                <p className="mt-4 font-mono text-sm leading-7 text-[#1a1a1a]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-[1fr_0.9fr] md:px-8 md:py-24">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.45em] text-[#4d4d4d]">Lead capture</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-black uppercase tracking-tighter md:text-5xl">
              Tell us your target, and we will map the route to meetings.
            </h2>
            <p className="mt-6 max-w-xl font-mono text-sm leading-7 text-[#1a1a1a]">
              Use the form to share your current motion, the pipeline number that matters, and how fast you want the system live.
            </p>
          </div>
          <LeadCaptureForm />
        </div>
      </section>

      <footer className="border-t-2 border-black bg-[#f5f5f5]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 font-mono text-xs uppercase tracking-[0.35em] text-black md:flex-row md:items-center md:justify-between md:px-8">
          <TenzorLogo size="sm" />
          <span>Predictable revenue. Qualified pipeline.</span>
        </div>
      </footer>
    </main>
  );
}

function MetricCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="border-2 border-black bg-white p-5 shadow-brutal">
      <p className="font-mono text-xs uppercase tracking-[0.35em] text-[#4d4d4d]">{title}</p>
      <p className="mt-3 text-3xl font-black uppercase tracking-tighter text-black">{value}</p>
    </div>
  );
}
