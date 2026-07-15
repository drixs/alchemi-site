import Image from "next/image";
import Link from "next/link";
import logo from "../../public/assets/alchemi-logo.png";

const columns = [
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "#about" },
      { label: "Team", href: "#team" },
      { label: "Careers", href: "#" },
      { label: "Blog", href: "#" },
    ],
  },
  {
    heading: "Services",
    links: [
      { label: "AI Consultation", href: "#solutions" },
      { label: "Development", href: "#solutions" },
      { label: "Integration", href: "#solutions" },
      { label: "Support", href: "#" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
      { label: "Security", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#e9eaeb] bg-white">
      <div className="mx-auto max-w-[1500px] px-5 pb-12 pt-16 sm:px-8 lg:px-[100px]">
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-16">
          {/* Brand */}
          <div className="flex flex-col gap-6 lg:w-[355px]">
            <Image src={logo} alt="Alchemi, a Chemonics company" className="h-16 w-auto self-start lg:h-[77px]" />
            <p className="max-w-[280px] text-pretty text-lg leading-[1.65] text-gray-2">
              Empowering businesses with intelligent automation.
            </p>
          </div>

          {/* Link columns */}
          <div className="grid flex-1 grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <nav key={col.heading} aria-label={col.heading} className="flex flex-col gap-4">
                <h3 className="text-xl font-semibold text-gray-1 lg:text-2xl">
                  {col.heading}
                </h3>
                <ul className="flex flex-col gap-2">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-base text-gray-2 transition-colors hover:text-aqua"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-[#e9eaeb] pt-8">
          <p className="text-center text-base text-gray-2">
            © 2026 Alchemi. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
