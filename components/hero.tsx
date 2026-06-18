"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Download, Mail } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons"

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-accent/40 via-background to-background"
    >
      <div className="mx-auto flex max-w-6xl flex-col-reverse items-center gap-12 px-4 pb-20 pt-32 sm:px-6 md:flex-row md:gap-8 md:pb-28 md:pt-40">
        <motion.div
          className="flex-1 text-center md:text-left"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            Available for opportunities
          </span>
          <h1 className="mt-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Hi, I&apos;m Deepak Singh
          </h1>
          <p className="mt-4 text-balance text-lg font-medium text-primary sm:text-xl">
            AI &amp; ML Enthusiast | Full Stack Learner
          </p>
          <p className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-muted-foreground md:mx-0">
            B.Tech CSE (AI &amp; ML) student passionate about Machine Learning, Data Science,
            Artificial Intelligence, and Web Development.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/25"
            >
              <Download className="size-4" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition-transform hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
            >
              <Mail className="size-4" />
              Contact Me
            </a>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4 md:justify-start">
            <a
              href="https://github.com/deepaksinghh8534-png"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-full border border-border bg-card p-2.5 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              <GithubIcon className="size-5" />
            </a>
            <a
              href="www.linkedin.com/in/deepak-singh-43997b3a3"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-full border border-border bg-card p-2.5 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              <LinkedinIcon className="size-5" />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="flex flex-1 justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
        >
          <div className="relative">
            <div className="absolute -inset-3 rounded-full bg-primary/15 blur-2xl" aria-hidden="true" />
            <div className="relative size-56 overflow-hidden rounded-full border-4 border-card shadow-xl ring-1 ring-border sm:size-72">
              <Image
                src="deepak image.jpeg"
                alt="Portrait of Deepak Singh"
                fill
                priority
                sizes="(max-width: 640px) 14rem, 18rem"
                className="object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
