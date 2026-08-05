// Gradient footer per the Figma design studies (wireframe 520:8626, styled
// footer 369:23680): teal→lime sweep, brand column with contact CTA, two link
// columns, thin copyright rule.
const COLUMNS = [
  {
    heading: "What we build",
    links: [
      { label: "Fintech", href: "#" },
      { label: "Decision Intelligence", href: "#" },
      { label: "Supply Chain", href: "#" },
      { label: "Investor Collective", href: "#" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "Who we are", href: "/about" },
      { label: "The thesis", href: "#" },
      { label: "The Lab", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Privacy policy", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-dark-aqua to-green">
      <div className="mx-auto w-full max-w-[1350px] px-6 md:px-10">
        <div className="flex flex-col gap-12 pb-16 pt-16 md:pt-20 lg:flex-row lg:gap-8">
          <div className="max-w-[451px] lg:flex-1">
            <p className="font-alt text-[22px] font-bold tracking-tight text-white">
              alchemi
            </p>
            <p className="mt-3 max-w-[248px] text-sm leading-relaxed text-white/80">
              Technology and capital for the developing world.
            </p>
            <a
              href="#"
              className="mt-8 inline-block rounded-full bg-white px-5 py-2 text-sm font-semibold text-dark-aqua hover:bg-surface"
            >
              Contact us
            </a>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.heading} className="lg:w-[322px]">
              <p className="font-alt text-[15px] font-semibold text-white">
                {col.heading}
              </p>
              <ul className="mt-3.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="inline-block py-[3px] text-sm leading-6 text-white/85 hover:text-white"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/30 pb-8 pt-5">
          <p className="text-[13px] text-white/80">
            Copyright Alchemi © 2026 · All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
