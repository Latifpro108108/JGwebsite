import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/projects/ProjectCard";

const projects = [
  {
    id: "poultry-farm",
    title: "Automatic Poultry Farm",
    description:
      "An automation system for poultry farming that streamlines feeding, climate control, and monitoring. Built to improve efficiency and reduce manual labor in farm operations.",
    imageSrc: undefined,
    imageAlt: undefined,
    status: "completed" as const,
  },
  {
    id: "medicine-dispenser",
    title: "Robot Medicine Dispenser",
    description:
      "A concept for an automated medication dispensing system designed to support accurate dosing and adherence. Currently in the ideation and design phase.",
    imageSrc: undefined,
    imageAlt: undefined,
    status: "in-development" as const,
  },
];

export default function ProjectsPage() {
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
            Projects
          </h1>
          <p
            className="mt-4 max-w-2xl text-[var(--color-foreground-muted)]"
            style={{
              fontSize: "var(--font-body)",
              lineHeight: "var(--line-height-relaxed)",
            }}
          >
            Our work spans agriculture automation and healthcare technology. Images for each project will be added as they become available.
          </p>
          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {projects.map((project) => (
              <div key={project.id} id={project.id}>
                <ProjectCard
                  title={project.title}
                  description={project.description}
                  imageSrc={project.imageSrc}
                  imageAlt={project.imageAlt}
                  status={project.status}
                />
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
