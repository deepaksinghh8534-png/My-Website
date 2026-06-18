import { ExternalLink, LineChart, GraduationCap, LayoutTemplate } from "lucide-react"
import { GithubIcon } from "@/components/brand-icons"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"

const projects = [
  {
    icon: LineChart,
    title: "Housing Price Prediction",
    description:
      "Machine Learning model to predict house prices using regression techniques.",
    tags: ["Python", "Scikit-Learn", "Pandas"],
    github: "https://github.com/",
    demo: "#",
  },
  {
    icon: GraduationCap,
    title: "Student Performance Prediction",
    description: "Predict student scores using machine learning algorithms.",
    tags: ["Python", "NumPy", "Data Science"],
    github: "https://github.com/",
    demo: "#",
  },
  {
    icon: LayoutTemplate,
    title: "Personal Portfolio Website",
    description: "Responsive portfolio built using Next.js and Tailwind CSS.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/",
    demo: "#",
  },
]

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
      <SectionHeading eyebrow="Things I've built" title="Featured Projects" />

      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={i * 0.1}>
            <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-lg">
              <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <project.icon className="size-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-foreground">{project.title}</h3>
              <p className="mt-2 flex-1 text-pretty text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-center gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <GithubIcon className="size-4" />
                  Code
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  <ExternalLink className="size-4" />
                  Live Demo
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
