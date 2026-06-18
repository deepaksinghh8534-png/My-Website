import { Mail, Phone, MapPin } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"

const details = [
  {
    icon: Mail,
    label: "Email",
    value: "deepaksinghh8534@gmail.com",
    href: "mailto:your-email@example.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 8534032735",
    href: "tel:+91 8534032735",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Uttar Pradesh, India",
    href: undefined,
  },
]

const socials = [
  { icon: GithubIcon, label: "GitHub", href: "https://github.com/" },
  { icon: LinkedinIcon, label: "LinkedIn", href: "https://linkedin.com/" },
]

export function Contact() {
  return (
    <section id="contact" className="bg-secondary/40">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <SectionHeading eyebrow="Let's connect" title="Get In Touch" />

        <Reveal>
          <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card p-8 text-center shadow-sm sm:p-10">
            <p className="mx-auto max-w-xl text-pretty leading-relaxed text-muted-foreground">
              I&apos;m always open to discussing new projects, opportunities, or collaborations.
              Feel free to reach out through any of the channels below.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {details.map((item) => {
                const content = (
                  <>
                    <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <item.icon className="size-5" />
                    </span>
                    <span className="mt-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {item.label}
                    </span>
                    <span className="mt-1 text-sm font-medium text-foreground break-words">
                      {item.value}
                    </span>
                  </>
                )
                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex flex-col items-center rounded-xl border border-border bg-background p-5 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
                  >
                    {content}
                  </a>
                ) : (
                  <div
                    key={item.label}
                    className="flex flex-col items-center rounded-xl border border-border bg-background p-5"
                  >
                    {content}
                  </div>
                )
              })}
            </div>

            <div className="mt-8 flex items-center justify-center gap-4">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
                >
                  <social.icon className="size-4" />
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
