"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header
      className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-background-alt)]/95 backdrop-blur supports-[backdrop-filter]:bg-[var(--color-background-alt)]/80"
      role="banner"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-[var(--color-foreground)] transition-opacity duration-[var(--duration-fast)] hover:opacity-80"
          style={{ fontSize: "var(--font-h3)" }}
        >
          JG Group
        </Link>
        <nav aria-label="Main navigation">
          <ul className="flex items-center gap-1 sm:gap-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`block px-3 py-2 text-[var(--font-small)] font-medium transition-colors duration-[var(--duration-fast)] rounded-[var(--radius-sm)] ${
                      isActive
                        ? "text-[var(--color-primary)] bg-[var(--color-primary)]/5"
                        : "text-[var(--color-foreground-muted)] hover:text-[var(--color-foreground)] hover:bg-[var(--color-neutral-100)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
