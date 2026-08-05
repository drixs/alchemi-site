import { Montserrat, Montserrat_Alternates } from "next/font/google";

// The About page shares Design Study #2's type system: Montserrat for
// body/nav/labels, Montserrat Alternates for headings (font-alt utility).
// next/font vars must be re-declared on the wrapper (see .study2-fonts note
// in globals.css), so we reuse the same wrapper class.
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

const montserratAlternates = Montserrat_Alternates({
  variable: "--font-montserrat-alt",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${montserrat.variable} ${montserratAlternates.variable} study2-fonts font-mont`}
    >
      {children}
    </div>
  );
}
