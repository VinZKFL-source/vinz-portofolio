const works = [
  {
    index: "01",
    title: "Clip Production — Two TikTok Channels",
    meta: "Short-form video · 2026",
    body: "I produce vertical clips end to end: finding the moment in long livestreams, editing to 1080×1920, syncing subtitles with corrected names, and writing copy-ready titles and hashtags. @vinz_footballclipper covers football punditry moments; @vinz_funnyclip covers streamer comedy. Quality over quantity — only moments that actually land get posted.",
    links: [
      { label: "@vinz_footballclipper", href: "https://www.tiktok.com/@vinz_footballclipper" },
      { label: "@vinz_funnyclip", href: "https://www.tiktok.com/@vinz_funnyclip" },
    ],
  },
  {
    index: "02",
    title: "VinZ HQ Landing Page",
    meta: "Web · Next.js · 2026",
    body: "An English landing page with an async chat/email funnel for an AI automation concept aimed at home-services businesses. Built as a working demo of positioning, page structure, and funnel design. Honest status: pre-client, no outreach sent, revenue Rp0.",
    links: [],
  },
  {
    index: "03",
    title: "VinZ Bridge — Personal AI Operator Setup",
    meta: "AI agents · Windows · 2026",
    body: "A personal setup connecting a cloud AI operator to my own PC through an audited task queue, a tray companion, and a screen-permission switch I control (off by default, forced off on every start). Stages 1–5B proven on my own machine in December 2026.",
    links: [],
  },
  {
    index: "04",
    title: "Faceless UGC & Podcast Clips",
    meta: "Short-form video · 2026",
    body: "Faceless UGC pieces and podcast clips with natural voiceover, word-synced captions, and editorial styling. Produced as portfolio pieces; nothing sold or published for a brand yet.",
    links: [],
  },
  {
    index: "05",
    title: "Animated Cartoon Pipeline — Local AI Video",
    meta: "ComfyUI · Wan 2.2 · 2026",
    body: "An eight-scene English family cartoon produced locally with ComfyUI and Wan 2.2 on my own GPU: keyframes, scene renders, voice, captions, and assembly. A pipeline proof, not yet a published opener.",
    links: [],
  },
  {
    index: "06",
    title: "This Portfolio",
    meta: "Web · Next.js · Vercel",
    body: "Designed and built as an editorial single page, deployed on Vercel. It records work I have actually done; new proof projects get added here as they are finished.",
    links: [{ label: "GitHub", href: "https://github.com/VinZKFL-source" }],
  },
];

const credentials = [
  "Certified Network Security Practitioner (CNSP) — With Merit, The SecOps Group (2025)",
  "Google Cybersecurity Professional Certificate (2025)",
  "Microsoft Cybersecurity Analyst Professional Certificate (2025)",
  "Blue Team Junior Analyst (BTJA), Security Blue Team (2025)",
  "IBM Cybersecurity Analyst Professional Certificate (2025)",
];

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-[1100px] px-5 py-14 sm:px-8 sm:py-20">
      <header className="border-b border-hairline pb-12">
        <p className="font-mono text-xs tracking-widest text-muted uppercase">
          Portfolio — Tangerang, Indonesia
        </p>
        <h1 className="mt-5 text-[clamp(2.4rem,7vw,5rem)] leading-[0.95] font-extrabold tracking-[-0.03em] text-ink">
          Kevin Ferdinand
          <br />
          Lieman
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/85">
          Computer Science student at Binus University (semester 7), working on
          AI agents and cybersecurity. I build short-form video pipelines,
          landing pages, and personal AI operator setups — and I document what
          actually works, honestly.
        </p>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
          <a className="underline underline-offset-4" href="https://www.linkedin.com/in/kevinferdinandlieman/" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a className="underline underline-offset-4" href="https://github.com/VinZKFL-source" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a className="underline underline-offset-4" href="https://www.tiktok.com/@vinz_footballclipper" target="_blank" rel="noopener noreferrer">
            TikTok Football
          </a>
          <a className="underline underline-offset-4" href="https://www.tiktok.com/@vinz_funnyclip" target="_blank" rel="noopener noreferrer">
            TikTok Funny
          </a>
        </div>
      </header>

      <section className="py-12">
        <h2 className="font-mono text-xs font-semibold tracking-widest text-muted uppercase">
          Selected work
        </h2>
        <div className="mt-8 divide-y divide-hairline border-y border-hairline">
          {works.map((work) => (
            <article key={work.index} className="grid gap-3 py-8 sm:grid-cols-[64px_1fr] sm:gap-6">
              <p className="font-mono text-sm text-muted">{work.index}</p>
              <div>
                <h3 className="text-2xl font-bold tracking-[-0.02em] text-ink">{work.title}</h3>
                <p className="mt-1 font-mono text-xs tracking-wider text-muted uppercase">{work.meta}</p>
                <p className="mt-3 max-w-3xl leading-relaxed text-ink/85">{work.body}</p>
                {work.links.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-sm">
                    {work.links.map((link) => (
                      <a key={link.href} className="underline underline-offset-4" href={link.href} target="_blank" rel="noopener noreferrer">
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-hairline py-12">
        <h2 className="font-mono text-xs font-semibold tracking-widest text-muted uppercase">
          Education &amp; credentials
        </h2>
        <p className="mt-6 max-w-3xl leading-relaxed text-ink/85">
          B.Sc. Computer Science, Binus University — semester 7 (2026). Focus:
          AI engineering, AI automation, SOC and cloud security.
        </p>
        <ul className="mt-6 space-y-3">
          {credentials.map((item) => (
            <li key={item} className="flex gap-3 leading-relaxed text-ink/85">
              <span aria-hidden="true" className="font-mono text-muted">—</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <footer className="border-t border-hairline pt-8 font-mono text-xs tracking-widest text-muted uppercase">
        <p>© 2026 Kevin Ferdinand Lieman</p>
        <p className="mt-2">Built with Next.js · Deployed on Vercel</p>
      </footer>
    </main>
  );
}
