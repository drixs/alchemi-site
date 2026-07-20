import { Montserrat, Montserrat_Alternates } from "next/font/google";

// Design Study #2 uses the Figma file's fonts: Montserrat for body/nav/labels,
// Montserrat Alternates for all headings (see font-alt utility in globals.css).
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

export default function Study2Layout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${montserrat.variable} ${montserratAlternates.variable} study2-fonts font-mont`}
    >
      {children}
    </div>
  );
}
