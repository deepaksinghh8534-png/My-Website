import { GraduationCap } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"

export function Education() {
  return (
    <section id="education" className="bg-secondary/40">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <SectionHeading eyebrow="My background" title="Education" />

        <Reveal>
          <div className="mx-auto max-w-2xl">
            <div className="relative rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/40 hover:shadow-lg sm:p-8">
              <div className="flex items-start gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <GraduationCap className="size-6" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    B.Tech in Computer Science Engineering (AI &amp; ML)
                  </h3>
                  <p className="mt-1 text-sm font-medium text-primary">3rd Year Student</p>
                  <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                    Currently pursuing my bachelor&apos;s degree with a specialization in
                    Artificial Intelligence and Machine Learning, building a strong foundation in
                    programming, data science, and intelligent systems.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
