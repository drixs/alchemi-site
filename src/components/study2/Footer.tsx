/* eslint-disable @next/next/no-img-element */
const COLUMNS = [
  { heading: "Company", links: ["About Us", "Team", "Careers", "Blog"] },
  { heading: "Services", links: ["AI Consultation", "Development", "Integration", "Support"] },
  { heading: "Legal", links: ["Privacy", "Terms", "Security"] },
];

export default function Footer() {
  return (
    <footer className="bg-white py-12 md:py-16">
      <div className="mx-auto w-full max-w-[1350px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-12 lg:flex-row">
          <div className="max-w-[355px]">
            <img
              src="/assets/alchemi-logo-nav.png"
              alt="Alchemi — A Chemonics Company"
              className="h-[77px] w-auto"
            />
            <p className="mt-6 text-lg text-gray-2">
              Empowering businesses with intelligent automation.
            </p>
          </div>
          <div className="flex flex-col gap-12 md:flex-row">
            {COLUMNS.map((col) => (
              <div key={col.heading} className="w-[220px]">
                <p className="font-alt text-2xl font-semibold text-gray-1">{col.heading}</p>
                <ul className="mt-4 space-y-2">
                  {col.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-base text-gray-2 hover:text-dark-aqua">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-10 border-t md:mt-14 border-rule pt-8 text-center text-base text-gray-2">
          © 2026 Alchemi. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
