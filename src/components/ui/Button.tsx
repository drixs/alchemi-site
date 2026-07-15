import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "outlineDark";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center rounded-[2px] font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua";

const variants: Record<Variant, string> = {
  primary: "bg-aqua text-white hover:bg-dark-aqua active:bg-dark-aqua shadow-sm hover:shadow-md",
  outline:
    "bg-white border border-dashed border-[#adb2b6] text-gray-2 hover:border-aqua hover:text-aqua",
  outlineDark:
    "bg-transparent border border-dashed border-white/50 text-white hover:border-white hover:bg-white/10",
};

const sizes: Record<Size, string> = {
  md: "h-[45px] px-4 text-sm sm:text-base",
  lg: "h-[58px] lg:h-[65px] px-6 py-2.5 text-lg lg:text-2xl",
};

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
} & Omit<ComponentProps<"a">, "href">;

export default function Button({
  children,
  href = "#partner",
  variant = "primary",
  size = "md",
  className = "",
  ...rest
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={cn(base, variants[variant], sizes[size], className)}
      {...rest}
    >
      {children}
    </Link>
  );
}
