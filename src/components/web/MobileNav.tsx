"use client";

import React, { useState } from "react";
import Link from "next/link";
import { X, Menu, MessageCircle } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

interface NavLink {
  href: string;
  label: string;
  id: number;
}

interface MobileNavProps {
  links: NavLink[];
  children?: React.ReactNode;
}

export default function MobileNav({ links, children }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full flex flex-col">
      {/* Header Bar Row */}
      <div className="w-full flex items-center justify-between py-3 px-5">
        {children}

        {/* Mobile Hamburger Toggle Button */}
        <div className="flex md:hidden items-center">
          <button
            type="button"
            className="p-2 text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white rounded-lg transition-colors cursor-pointer focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu with Height-Slide Animation */}
      {isOpen && (
          <div id="mobile-navigation" key="mobile-menu" className="mobile-menu-panel md:hidden w-full overflow-hidden border-t border-neutral-200/80 bg-white/95 backdrop-blur-md dark:border-neutral-800/80 dark:bg-neutral-900/95">
            <div className="flex flex-col gap-2 p-4">
              {links.map((link, index) => (
                <div key={link.id} style={{ animationDelay: `${index * 35}ms` }} className="mobile-menu-item">
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-2.5 rounded-xl text-neutral-800 dark:text-neutral-200 hover:text-black dark:hover:text-white hover:bg-neutral-100/80 dark:hover:bg-neutral-800/80 font-geist text-xs uppercase tracking-widest font-semibold transition-all"
                  >
                    {link.label}
                  </Link>
                </div>
              ))}

              <div className="flex items-center justify-between px-4 py-2 text-sm font-medium text-neutral-700 dark:text-neutral-300">
                <span>Appearance</span>
                <ThemeToggle />
              </div>
              <a href="mailto:devsharma2057@gmail.com" className="mt-2 inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground">
                <MessageCircle className="w-4 h-4" /> Email me
              </a>
            </div>
          </div>
      )}
    </div>
  );
}
