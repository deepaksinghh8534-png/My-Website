import { Trophy, Cpu, BookOpen } from "lucide-react"
import { GithubIcon } from "@/components/brand-icons"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"

const achievements = [
  {
    icon: Trophy,
    title: "AI & ML Projects Completed",
    description: "Built and delivered multiple machine learning projects end to end.",
  },
  {
    icon: Cpu,
    title: "Machine Learning Model Development",
    description: "Trained and evaluated regression and classification models on real datasets.",
  },
  {
    icon: GithubIcon,
    title: "GitHub Portfolio Projects",
    description: "Maintained an active GitHub with documented, open-source projects.",
  },
  {
    icon: BookOpen,
    title: "Continuous Learning in Data Science",
    description: "Constantly exploring new tools, techniques, and concepts in data science.",
  },
]

export function Achievements() {
  return (
    <section id="achievements" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
      <SectionHeading eyebrow="Milestones" title="Achievements" />

      <div className="grid gap-6 sm:grid-cols-2">
        {achievements.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.1}>
            <div className="flex h-full items-start gap-4 rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <item.icon className="size-6" />
              </span>
              <div>
                <h3 className="font-semibold text-foreground">{item.title}</h3>
                <p className="mt-1.5 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
