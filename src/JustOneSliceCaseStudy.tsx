import { useEffect } from 'react'

const palette = {
  coral: '#F25A3C',
  ink: '#1E1A1D',
  cream: '#FFF4E6',
  mint: '#8FD6B0',
  biscoff: '#C47A3D',
  berry: '#E0264F',
}

const deliverables = [
  'Logo system: horizontal, stacked, symbol, wordmark, dark, mono, compact JOS lockup',
  'Brand board and usage guidelines',
  'Colour palette, type system, iconography, photography and illustration direction',
  'Packaging: cake box, lid, cup sleeve, car banner',
  'Menu board, flavour cards, order slip and bulk-order checklist',
  'Social posts, cover art, app icons, favicon and email signature',
  'Business card, letterhead, presentation and promotional banner',
  'Tote bag, T-shirt, cup, sticker and stamp card',
  'Mascot illustration system with one mood per flavour',
]

function ImageFrame({
  src,
  alt,
  caption,
  className = '',
  frameClassName = '',
}: {
  src: string
  alt: string
  caption?: string
  className?: string
  frameClassName?: string
}) {
  return (
    <figure className={className}>
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        className={`group block overflow-hidden rounded-2xl border-[3px] border-[#1E1A1D] bg-[#FFF4E6] shadow-[8px_8px_0_#1E1A1D] transition-transform duration-300 hover:-translate-y-1 ${frameClassName}`}
        aria-label={`Open ${alt} at full size`}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.015]"
        />
      </a>
      {caption ? (
        <figcaption className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] opacity-55">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  )
}

function SectionLabel({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p
      className={`mb-5 font-mono text-[11px] font-semibold uppercase tracking-[0.24em] ${
        dark ? 'text-[#8FD6B0]' : 'text-[#C43F27]'
      }`}
    >
      {children}
    </p>
  )
}

export default function JustOneSliceCaseStudy() {
  useEffect(() => {
    const previousTitle = document.title
    document.title = 'Just One Slice — Brand Kit Case Study | Bylance Technologies'

    const description = 'A complete brand kit for Just One Slice: logo system, guidelines, packaging, menus, social templates, print and mascot system by Bylance Technologies.'
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    const previousDescription = meta.getAttribute('content')
    meta.setAttribute('content', description)

    return () => {
      document.title = previousTitle
      if (previousDescription) meta?.setAttribute('content', previousDescription)
    }
  }, [])

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FFF4E6] text-[#1E1A1D]">
      <header className="sticky top-0 z-50 border-b-2 border-[#1E1A1D]/10 bg-[#FFF4E6]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="/" className="group flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border-2 border-[#1E1A1D] bg-white p-0.5 shadow-[3px_3px_0_#1E1A1D]">
              <img src="/bylance-logo.png" alt="Bylance Technologies" className="h-full w-full rounded-lg object-contain" />
            </span>
            <span className="font-['Sora'] text-sm font-bold tracking-tight">Bylance Technologies</span>
          </a>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="/#clients"
              className="hidden rounded-full border-2 border-[#1E1A1D] px-4 py-2 text-xs font-bold transition-transform hover:-translate-y-0.5 sm:inline-flex"
            >
              Back to work
            </a>
            <a
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#1E1A1D] bg-[#F25A3C] px-4 py-2 text-xs font-bold text-[#1E1A1D] shadow-[3px_3px_0_#1E1A1D] transition-transform hover:-translate-y-0.5"
            >
              Start a project
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full bg-[#8FD6B0]/45 blur-3xl" />
          <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#F25A3C]/20 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:pb-28">
            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border-2 border-[#1E1A1D] bg-[#8FD6B0] px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] shadow-[3px_3px_0_#1E1A1D]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1E1A1D]" />
                Brand systems / 2026
              </div>

              <h1
                className="max-w-[11ch] text-[clamp(3.6rem,9.5vw,8.2rem)] font-black leading-[0.88] tracking-[-0.055em]"
                style={{ fontFamily: "'Bagel Fat One', cursive" }}
              >
                Just One <span className="text-[#F25A3C]">Slice</span>
              </h1>

              <p
                className="mt-5 text-[clamp(1.35rem,2.6vw,2rem)] font-medium text-[#C43F27]"
                style={{ fontFamily: "'Caveat', cursive" }}
              >
                ...or the whole cake.
              </p>

              <p className="mt-8 max-w-xl text-base leading-7 text-[#1E1A1D]/72 sm:text-lg sm:leading-8">
                A complete brand kit for a homemade cheesecake stall — built to hold together on a cake box, a car
                banner, a menu, a stamp card, a social post, and a phone screen.
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {['Brand identity', 'Packaging', 'Print', 'Social', 'Art direction'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border-2 border-[#1E1A1D] bg-[#FFF4E6] px-3 py-1.5 text-xs font-bold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[560px] lg:mx-0">
              <div className="absolute -inset-4 rotate-2 rounded-[2rem] border-2 border-[#1E1A1D]/10 bg-[#F25A3C]" />
              <img
                src="/work/just-one-slice/brand-board.png"
                alt="Just One Slice brand board with coral, ink, biscoff, mint and cream palette"
                className="relative w-full rounded-[1.6rem] border-[3px] border-[#1E1A1D] shadow-[10px_10px_0_#1E1A1D]"
              />
              <div className="absolute -bottom-5 -left-3 rotate-[-4deg] rounded-xl border-2 border-[#1E1A1D] bg-[#FFF4E6] px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] shadow-[4px_4px_0_#1E1A1D] sm:-left-6">
                Cheesecakes · hot chocolate · whole cakes
              </div>
            </div>
          </div>
        </section>

        {/* Marquee strip */}
        <div className="overflow-hidden border-y-2 border-[#1E1A1D] bg-[#1E1A1D] py-4 text-[#FFF4E6]">
          <div className="flex w-max animate-[marquee_28s_linear_infinite] items-center gap-8 whitespace-nowrap px-4 font-mono text-xs font-bold uppercase tracking-[0.24em]">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} className="flex items-center gap-8">
                <span>Just one slice</span>
                <span className="text-[#8FD6B0]">✶</span>
                <span>Okay, two</span>
                <span className="text-[#F25A3C]">✶</span>
                <span>Whole cake?</span>
                <span className="text-[#C47A3D]">✶</span>
              </span>
            ))}
          </div>
        </div>

        {/* Project meta */}
        <section className="border-b-2 border-[#1E1A1D]/10 bg-[#FFF4E6]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px overflow-hidden px-5 py-10 sm:px-8 md:grid-cols-4">
            {[
              ['Client', 'Just One Slice'],
              ['Scope', 'Brand identity, packaging, print, social'],
              ['Year', '2026'],
              ['Studio', 'Bylance Technologies'],
            ].map(([label, value]) => (
              <div key={label} className="border-l-2 border-[#1E1A1D]/10 px-4 py-2 first:border-l-0 md:px-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-45">{label}</p>
                <p className="mt-2 text-sm font-semibold leading-snug sm:text-base">{value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Brief + system */}
        <section className="bg-[#1E1A1D] px-5 py-20 text-[#FFF4E6] sm:px-8 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
            <div>
              <SectionLabel dark>The brief</SectionLabel>
              <h2 className="max-w-xl text-4xl font-bold leading-[1.05] tracking-[-0.035em] sm:text-5xl">
                Make a street-stall dessert brand feel like a real brand — without losing the handmade warmth.
              </h2>
              <p className="mt-7 max-w-xl text-base leading-7 text-[#FFF4E6]/58 sm:text-lg sm:leading-8">
                Just One Slice sells cheesecakes, hot chocolate, and a strawberry chocolate dessert from a stall. The
                brand had to work at close range and from across a street, on cheap print and on a phone screen, without
                needing a designer to babysit every new asset.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  num: '01',
                  title: 'Built for distance',
                  body: 'Chunky rounded forms, thick ink outlines, and a high-contrast palette make the brand legible from a car banner or a stall table.',
                },
                {
                  num: '02',
                  title: 'Built for reproduction',
                  body: 'A small palette, a clear type hierarchy, and explicit usage rules keep the brand consistent across cheap print, stickers, and screen.',
                },
                {
                  num: '03',
                  title: 'Built for every surface',
                  body: 'One system stretches from the cake box and menu board to social posts, app icons, stationery, and a mascot with flavour-specific moods.',
                },
              ].map((item) => (
                <div key={item.num} className="rounded-2xl border border-[#FFF4E6]/14 bg-[#FFF4E6]/[0.045] p-5">
                  <span className="font-mono text-xs font-bold text-[#8FD6B0]">{item.num}</span>
                  <h3 className="mt-4 text-lg font-bold leading-snug">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#FFF4E6]/55">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Identity */}
        <section className="bg-[#F25A3C] px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div className="order-2 lg:order-1">
              <SectionLabel>01 / Identity</SectionLabel>
              <h2 className="max-w-md text-4xl font-bold leading-[1.03] tracking-[-0.035em] sm:text-5xl">
                A logo system, not a single logo.
              </h2>
              <p className="mt-6 max-w-lg text-base leading-7 text-[#1E1A1D]/70 sm:text-lg sm:leading-8">
                The mark had to work as a horizontal lockup, a stacked lockup, a standalone symbol, a wordmark, a
                one-colour print version, and a compact JOS badge when the space gets tight.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-3 text-sm font-semibold">
                {['Primary + stacked', 'Symbol + wordmark', 'Light / dark / mono', 'Compact under 120px'].map((item) => (
                  <div key={item} className="flex items-start gap-2 border-t-2 border-[#1E1A1D]/20 pt-3">
                    <span className="mt-0.5 text-[#1E1A1D]">●</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <ImageFrame
              src="/work/just-one-slice/logo-system.png"
              alt="Just One Slice logo system showing horizontal, stacked, symbol, wordmark, mono and compact lockups"
              caption="Logo system / nine lockups"
              className="order-1 lg:order-2"
            />
          </div>
        </section>

        {/* Guidelines */}
        <section className="bg-[#FFF4E6] px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <div>
                <SectionLabel>02 / Guidelines</SectionLabel>
                <h2 className="max-w-xl text-4xl font-bold leading-[1.03] tracking-[-0.035em] sm:text-5xl">
                  Rules that keep the brand recognisable.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-7 text-[#1E1A1D]/62 sm:text-lg sm:leading-8 lg:justify-self-end">
                Clear space, minimum sizes, colour specs, typography, iconography, photography direction, illustration
                rules, voice, and the misuse cases that would break the system.
              </p>
            </div>

            <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
              <ImageFrame
                src="/work/just-one-slice/brand-guidelines.png"
                alt="Just One Slice brand guidelines covering logo construction, clear space, minimum sizes, colour, type, iconography, photography and misuse"
                caption="Brand guidelines / construction to misuse"
              />
              <div className="grid gap-5">
                <ImageFrame
                  src="/work/just-one-slice/business-card.png"
                  alt="Just One Slice business card front and back with founder details"
                  caption="Stationery / business card"
                />
                <div className="rounded-2xl border-[3px] border-[#1E1A1D] bg-[#8FD6B0] p-6 shadow-[8px_8px_0_#1E1A1D]">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">Voice</p>
                  <p
                    className="mt-4 text-3xl leading-tight text-[#1E1A1D]"
                    style={{ fontFamily: "'Caveat', cursive" }}
                  >
                    “A friend who says ‘just one’ and means three.”
                  </p>
                  <p className="mt-4 text-sm leading-6 text-[#1E1A1D]/65">
                    Cheeky, warm, concise. Never corporate, never preachy, never shaming cravings.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Packaging */}
        <section className="bg-[#1E1A1D] px-5 py-20 text-[#FFF4E6] sm:px-8 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <div>
                <SectionLabel dark>03 / Packaging</SectionLabel>
                <h2 className="max-w-xl text-4xl font-bold leading-[1.03] tracking-[-0.035em] sm:text-5xl">
                  The brand has to survive the street.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-7 text-[#FFF4E6]/55 sm:text-lg sm:leading-8 lg:justify-self-end">
                Cake boxes, lids, cup sleeves, and a car banner carry the same chunky type, ink outlines, and warm
                palette — with enough contrast to read in daylight and enough personality to feel handmade.
              </p>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              <ImageFrame
                src="/work/just-one-slice/packaging.png"
                alt="Just One Slice packaging including cake box lid, cup sleeve, car banner and slice of the day board"
                caption="Packaging / box, sleeve, banner"
              />
              <ImageFrame
                src="/work/just-one-slice/product-branding.png"
                alt="Just One Slice product branding including flavour cards, order slip, cake box, chalkboard system and status states"
                caption="Product / ordering and status system"
              />
            </div>
          </div>
        </section>

        {/* Menu + social */}
        <section className="bg-[#8FD6B0] px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <div>
                <SectionLabel>04 / Menu + social</SectionLabel>
                <h2 className="max-w-xl text-4xl font-bold leading-[1.03] tracking-[-0.035em] sm:text-5xl">
                  One voice, from the stall to the feed.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-7 text-[#1E1A1D]/65 sm:text-lg sm:leading-8 lg:justify-self-end">
                The menu board, flavour cards, stamp card, Instagram posts, stickers, and story templates all use the
                same palette and tone. Nothing looks like it came from a different brand.
              </p>
            </div>

            <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
              <ImageFrame
                src="/work/just-one-slice/menu-board.png"
                alt="Just One Slice menu board with cheesecake, hot chocolate and specials pricing"
                caption="Menu / The Slice List"
              />
              <ImageFrame
                src="/work/just-one-slice/social-stickers.png"
                alt="Just One Slice social post, sticker and stamp card designs"
                caption="Social / posts, stickers, stamp card"
              />
            </div>
          </div>
        </section>

        {/* Digital + mascot */}
        <section className="bg-[#FFF4E6] px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <div>
                <SectionLabel>05 / Digital + mascot</SectionLabel>
                <h2 className="max-w-xl text-4xl font-bold leading-[1.03] tracking-[-0.035em] sm:text-5xl">
                  A mascot with range, not a single pose.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-7 text-[#1E1A1D]/62 sm:text-lg sm:leading-8 lg:justify-self-end">
                The cheesecake mascot gets one mood per flavour — Berry Happy, Biscoff Boss, and Oreo Mischief — plus a
                digital kit for app icons, favicons, cover art, email signatures, and loading states.
              </p>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              <ImageFrame
                src="/work/just-one-slice/mascot-moods.png"
                alt="Just One Slice mascot moods: Berry Happy, Biscoff Boss and Oreo Mischief"
                caption="Mascot / one mood per flavour"
              />
              <div className="grid gap-5">
                <ImageFrame
                  src="/work/just-one-slice/digital-assets.png"
                  alt="Just One Slice digital assets including app icons, favicon, social profile, cover, email signature and splash screen"
                  caption="Digital / icons, cover, signature"
                />
                <ImageFrame
                  src="/work/just-one-slice/marketing-print.png"
                  alt="Just One Slice marketing and print assets including letterhead, presentation, social templates, promotional banner, tote, T-shirt and cup"
                  caption="Marketing / print and merchandise"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Deliverables */}
        <section className="bg-[#F25A3C] px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <SectionLabel>06 / Deliverables</SectionLabel>
              <h2 className="max-w-md text-4xl font-bold leading-[1.03] tracking-[-0.035em] sm:text-5xl">
                One kit. Every surface.
              </h2>
              <p className="mt-6 max-w-md text-base leading-7 text-[#1E1A1D]/68">
                The value is not the number of files. It is that a new menu, sticker, post, or box can be made without
                guessing what the brand is supposed to look like.
              </p>
            </div>

            <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 border-t-2 border-[#1E1A1D]/20 pt-3.5 text-sm font-semibold leading-6">
                  <span className="mt-1 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full border-2 border-[#1E1A1D] bg-[#FFF4E6] text-[9px]">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Proof + CTA */}
        <section className="bg-[#1E1A1D] px-5 py-20 text-[#FFF4E6] sm:px-8 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <div>
                <SectionLabel dark>What this proves</SectionLabel>
                <h2 className="max-w-xl text-4xl font-bold leading-[1.03] tracking-[-0.035em] sm:text-5xl">
                  A brand system is a product decision.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-7 text-[#FFF4E6]/58 sm:text-lg sm:leading-8 lg:justify-self-end">
                This project shows identity design, art direction, packaging, print production thinking, and a visual
                system that holds up across very different surfaces. It is the same design-engineering mindset Bylance
                applies to digital products.
              </p>
            </div>

            <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-[#FFF4E6]/15 pt-8 sm:flex-row sm:items-center">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8FD6B0]">Next</p>
                <p className="mt-2 max-w-lg text-xl font-semibold leading-snug">
                  Need a brand that survives every touchpoint — or a product built around it?
                </p>
              </div>
              <a
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#FFF4E6] bg-[#F25A3C] px-6 py-3 text-sm font-bold text-[#1E1A1D] shadow-[4px_4px_0_#FFF4E6] transition-transform hover:-translate-y-0.5"
              >
                Start a project
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1E1A1D] px-5 pb-10 pt-4 text-[#FFF4E6]/45 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 border-t border-[#FFF4E6]/12 pt-6 text-xs sm:flex-row sm:items-center">
          <p>Just One Slice brand kit · Designed by Bylance Technologies</p>
          <a href="/" className="transition-colors hover:text-[#FFF4E6]">
            bylance.in
          </a>
        </div>
      </footer>
    </div>
  )
}
