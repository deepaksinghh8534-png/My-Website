export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 sm:flex-row sm:px-6">
        <a href="#home" className="text-base font-bold tracking-tight text-foreground">
          Deepak<span className="text-primary">.</span>
        </a>
        <p className="text-sm text-muted-foreground">
          &copy; 2026 Deepak Singh. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
