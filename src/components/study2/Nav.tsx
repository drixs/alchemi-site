/* eslint-disable @next/next/no-img-element */
const LINKS = ["Who We Are", "What We Build", "The Thesis", "Ventures", "Careers"];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-rule/50 bg-surface/90 backdrop-blur">
      <div className="mx-auto flex h-[66px] w-full max-w-[1350px] items-center justify-between px-6 md:px-10">
        <a href="#" className="shrink-0">
          <img
            src="/assets/alchemi-logo-nav.png"
            alt="Alchemi — A Chemonics Company"
            className="h-9 w-auto md:h-10"
          />
        </a>

        {/* desktop nav */}
        <nav className="hidden items-center gap-5 md:flex lg:gap-8">
          {LINKS.map((l) => (
            <a key={l} href="#" className="text-sm font-medium text-ink hover:text-dark-aqua">
              {l}
            </a>
          ))}
          <a
            href="#"
            className="rounded-full bg-dark-aqua px-5 py-2 text-sm font-semibold text-white hover:bg-aqua"
          >
            Contact Us
          </a>
        </nav>

        {/* mobile: disclosure menu (works without JS) */}
        <details className="group relative md:hidden">
          <summary className="flex size-10 cursor-pointer list-none items-center justify-center rounded-lg text-ink [&::-webkit-details-marker]:hidden">
            <span className="sr-only">Menu</span>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </summary>
          <div className="absolute right-0 top-12 w-56 rounded-xl border border-rule bg-white p-2 shadow-lg">
            {LINKS.map((l) => (
              <a
                key={l}
                href="#"
                className="block rounded-lg px-3 py-2 text-sm font-medium text-ink hover:bg-mist"
              >
                {l}
              </a>
            ))}
            <a
              href="#"
              className="mt-1 block rounded-lg bg-dark-aqua px-3 py-2 text-center text-sm font-semibold text-white"
            >
              Contact Us
            </a>
          </div>
        </details>
      </div>
    </header>
  );
}
