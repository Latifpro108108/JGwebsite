import Link from "next/link";

export function Footer() {
  return (
    <footer
      className="border-t border-[var(--color-border)] bg-[var(--color-background-alt)]"
      role="contentinfo"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p
              className="font-semibold text-[var(--color-foreground)]"
              style={{ fontSize: "var(--font-body)" }}
            >
              JG Group of Companies
            </p>
            <p
              className="mt-1 text-[var(--color-foreground-muted)]"
              style={{ fontSize: "var(--font-small)" }}
            >
              Innovation in agriculture and healthcare technology
            </p>
          </div>
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-6">
              <li>
                <Link
                  href="/"
                  className="text-[var(--font-small)] text-[var(--color-foreground-muted)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--color-foreground)]"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-[var(--font-small)] text-[var(--color-foreground-muted)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--color-foreground)]"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="text-[var(--font-small)] text-[var(--color-foreground-muted)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--color-foreground)]"
                >
                  Projects
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <div
          className="mt-8 border-t border-[var(--color-border)] pt-8 text-[var(--color-foreground-muted)]"
          style={{ fontSize: "var(--font-caption)" }}
        >
          © {new Date().getFullYear()} JG Group of Companies. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
