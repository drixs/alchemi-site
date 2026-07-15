"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/cn";
import Button from "./ui/Button";
import logo from "../../public/assets/alchemi-logo.png";

const links = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Enterprise Solutions", href: "#solutions" },
  { label: "Ventures", href: "#ventures" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Vanilla scroll listener — Tailwind can't react to scroll position.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
        scrolled || open
          ? "bg-white/90 shadow-sm backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <nav className="mx-auto flex h-[72px] max-w-[1500px] items-center justify-between px-5 sm:px-8 lg:h-[100px] lg:px-[60px]">
        <Link href="#top" className="relative block shrink-0" aria-label="Alchemi Ventures home">
          <Image
            src={logo}
            alt="Alchemi, a Chemonics company"
            className="h-11 w-auto lg:h-14"
            priority
          />
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="text-base text-gray-1 transition-colors hover:text-aqua"
            >
              {l.label}
            </Link>
          ))}
          <span className="text-gray-1/40" aria-hidden>
            |
          </span>
          <Button href="#partner" size="md">
            Partner with Us
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-gray-1 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-gray-1/10 bg-white lg:hidden">
          <div className="flex flex-col gap-1 px-5 py-4 sm:px-8">
            {links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="rounded-md px-2 py-3 text-base text-gray-1 transition-colors hover:bg-surface hover:text-aqua"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <Button href="#partner" size="md" className="mt-2 w-full">
              Partner with Us
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
