import Image from "next/image";

interface ProjectCardProps {
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
  status?: "completed" | "in-development";
}

export function ProjectCard({
  title,
  description,
  imageSrc,
  imageAlt,
  status = "completed",
}: ProjectCardProps) {
  return (
    <article
      className="group overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-background-alt)] transition-transform duration-[var(--duration-normal)] [transition-timing-function:var(--ease-out-expo)] hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)]"
      style={{ transform: "translateY(0)" }}
    >
      <div className="relative aspect-[4/3] bg-[var(--color-neutral-100)]">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={imageAlt ?? title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center text-[var(--color-neutral-400)]"
            style={{ fontSize: "var(--font-small)" }}
          >
            Image coming soon
          </div>
        )}
        {status === "in-development" && (
          <span
            className="absolute right-3 top-3 rounded-[var(--radius-sm)] bg-[var(--color-background-alt)] px-2 py-1 text-[var(--font-caption)] font-medium text-[var(--color-foreground-muted)]"
            style={{ fontSize: "var(--font-caption)" }}
          >
            In development
          </span>
        )}
      </div>
      <div className="p-6">
        <h3
          className="font-semibold text-[var(--color-foreground)]"
          style={{ fontSize: "var(--font-h3)" }}
        >
          {title}
        </h3>
        <p
          className="mt-2 text-[var(--color-foreground-muted)]"
          style={{
            fontSize: "var(--font-body)",
            lineHeight: "var(--line-height-relaxed)",
          }}
        >
          {description}
        </p>
      </div>
    </article>
  );
}
