import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function HomePage() {
  return (
    <div className="flex-1">
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <h1
            className="font-semibold text-[var(--color-foreground)]"
            style={{
              fontSize: "var(--font-display)",
              lineHeight: "var(--line-height-tight)",
              letterSpacing: "-0.02em",
            }}
          >
            JG Group of Companies
          </h1>
          <p
            className="mt-4 max-w-2xl text-[var(--color-foreground-muted)]"
            style={{
              fontSize: "var(--font-body)",
              lineHeight: "var(--line-height-relaxed)",
            }}
          >
            We build practical solutions that address real challenges in agriculture and healthcare. Our work ranges from automated farming systems to medical technology concepts.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-primary)] px-5 py-2.5 font-medium text-white transition-colors duration-[var(--duration-fast)] hover:bg-[var(--color-primary-hover)]"
              style={{ fontSize: "var(--font-body)" }}
            >
              View Projects
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-background-alt)] px-5 py-2.5 font-medium text-[var(--color-foreground)] transition-colors duration-[var(--duration-fast)] hover:border-[var(--color-neutral-400)] hover:bg-[var(--color-neutral-50)]"
              style={{ fontSize: "var(--font-body)" }}
            >
              About Us
            </Link>
          </div>
        </Container>
      </section>
      <section className="border-t border-[var(--color-border)] bg-[var(--color-background-alt)] py-16 sm:py-20">
        <Container>
          <h2
            className="font-semibold text-[var(--color-foreground)]"
            style={{ fontSize: "var(--font-h2)" }}
          >
            Recent Work
          </h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <Link
              href="/projects#poultry-farm"
              className="group block rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-background)] p-6 transition-transform duration-[var(--duration-normal)] [transition-timing-function:var(--ease-out-expo)] hover:-translate-y-0.5"
            >
              <h3
                className="font-semibold text-[var(--color-foreground)]"
                style={{ fontSize: "var(--font-h3)" }}
              >
                Automatic Poultry Farm
              </h3>
              <p
                className="mt-2 text-[var(--color-foreground-muted)]"
                style={{
                  fontSize: "var(--font-body)",
                  lineHeight: "var(--line-height-relaxed)",
                }}
              >
                A completed automation system for poultry farming operations.
              </p>
              <span
                className="mt-4 inline-block text-[var(--color-primary)]"
                style={{ fontSize: "var(--font-small)", fontWeight: 500 }}
              >
                View project →
              </span>
            </Link>
            <Link
              href="/projects#medicine-dispenser"
              className="group block rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-background)] p-6 transition-transform duration-[var(--duration-normal)] [transition-timing-function:var(--ease-out-expo)] hover:-translate-y-0.5"
            >
              <h3
                className="font-semibold text-[var(--color-foreground)]"
                style={{ fontSize: "var(--font-h3)" }}
              >
                Robot Medicine Dispenser
              </h3>
              <p
                className="mt-2 text-[var(--color-foreground-muted)]"
                style={{
                  fontSize: "var(--font-body)",
                  lineHeight: "var(--line-height-relaxed)",
                }}
              >
                A concept for automated medication dispensing technology.
              </p>
              <span
                className="mt-4 inline-block text-[var(--color-primary)]"
                style={{ fontSize: "var(--font-small)", fontWeight: 500 }}
              >
                View project →
              </span>
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
