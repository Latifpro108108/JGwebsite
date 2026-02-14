import { Container } from "@/components/ui/Container";

export default function AboutPage() {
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
            About JG Group
          </h1>
          <div
            className="mt-8 max-w-2xl space-y-6 text-[var(--color-foreground-muted)]"
            style={{
              fontSize: "var(--font-body)",
              lineHeight: "var(--line-height-relaxed)",
            }}
          >
            <p>
              JG Group of Companies is a partnership founded by Jefferson Geraldo and Joseph Atedoghu, who share a focus on building solutions that make a tangible difference. We started with projects in agriculture automation and have expanded into exploring healthcare technology.
            </p>
            <p>
              Our approach is hands-on. We design systems that address specific problems, from automating poultry farm operations to conceptualizing tools that could improve medication management. Each project informs the next.
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
}
