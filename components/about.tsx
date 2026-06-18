import { GraduationCap, Code2, BrainCircuit, BarChart3, Layers, Puzzle } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"

const highlights = [
  { icon: GraduationCap, label: "B.Tech CSE (AI & ML)" },
  { icon: Code2, label: "Strong foundation in Python" },
  { icon: BrainCircuit, label: "Machine Learning" },
  { icon: BarChart3, label: "Data Analysis" },
  { icon: Layers, label: "Basic Full Stack Development" },
  { icon: Puzzle, label: "Problem Solving" },
]

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
      <SectionHeading eyebrow="Get to know me" title="About Me" />

      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <Reveal>
          <div className="space-y-4 text-pretty leading-relaxed text-muted-foreground">
            <p>
              I&apos;m a 3rd-year B.Tech student specializing in Computer Science Engineering with
              a focus on Artificial Intelligence &amp; Machine Learning. My academic journey has
              given me a solid understanding of the core concepts behind intelligent systems and
              data-driven decision making.
            </p>
            <p>
              I enjoy building machine learning models, exploring datasets, and turning raw data
              into meaningful insights. Alongside AI/ML, I&apos;m continuously sharpening my web
              development skills to build complete, end-to-end applications.
            </p>
            <p>
              I believe in continuous learning and solving real-world problems through technology.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <item.icon className="size-5" />
                </span>
                <span className="text-sm font-medium text-foreground">{item.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
