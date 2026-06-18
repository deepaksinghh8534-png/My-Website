import { Code2, BrainCircuit, Globe, Wrench } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"

const groups = [
  {
    icon: Code2,
    title: "Programming",
    skills: ["Python", "Java", "JavaScript", "SQL"],
  },
  {
    icon: BrainCircuit,
    title: "AI / ML",
    skills: [
      "Machine Learning",
      "Data Science",
      "Pandas",
      "NumPy",
      "Scikit-Learn",
      "Data Visualization",
    ],
  },
  {
    icon: Globe,
    title: "Web Development",
    skills: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    icon: Wrench,
    title: "Tools",
    skills: ["Git", "GitHub", "VS Code", "Jupyter Notebook"],
  },
]

export function Skills() {
  return (
    <section id="skills" className="bg-secondary/40">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <SectionHeading eyebrow="What I work with" title="Skills & Technologies" />

        <div className="grid gap-6 sm:grid-cols-2">
          {groups.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.1}>
              <div className="h-full rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <group.icon className="size-6" />
                  </span>
                  <h3 className="text-lg font-semibold text-foreground">{group.title}</h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-border bg-background px-3.5 py-1.5 text-sm font-medium text-secondary-foreground transition-colors hover:border-primary/40 hover:text-primary"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
