import { ArrowUp, Github, Linkedin, Mail, Phone } from "lucide-react";

import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { Dock, DockIcon } from "@/components/ui/dock";
import { useIsMobile } from "@/hooks/use-mobile";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";

const FOOTER_NAV = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const FOOTER_LINKS = [
  { href: "https://github.com/imkumardeepak", icon: Github, label: "GitHub" },
  {
    href: "https://www.linkedin.com/in/amikumardeepak/",
    icon: Linkedin,
    label: "LinkedIn",
  },
  { href: "mailto:amikumardeepak@gmail.com", icon: Mail, label: "Email" },
  { href: "tel:+918409671140", icon: Phone, label: "Phone" },
];

function scrollToSection(
  e: React.MouseEvent<HTMLAnchorElement>,
  href: string,
  reduceMotion: boolean,
) {
  e.preventDefault();
  if (href === "#top") {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
    return;
  }
  const target = document.getElementById(href.slice(1));
  if (target) {
    window.scrollTo({
      top: target.offsetTop - 80,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  }
}

export function Footer() {
  const isMobile = useIsMobile();
  const shouldReduceMotion = useReducedMotionPreference();

  return (
    <footer className="relative z-10 bg-background/95 pt-10 sm:pt-14 pb-8 sm:pb-10 px-6">
      {/* Subtle gradient top divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
      />

      <div className="container mx-auto max-w-6xl space-y-7 sm:space-y-10">
        {/* Main responsive row */}
        <div className="flex flex-col items-center text-center md:flex-row md:items-center md:justify-between md:text-left gap-8">
          {/* Identity & availability */}
          <div className="space-y-2">
            <a
              href="#top"
              onClick={(e) => scrollToSection(e, "#top", shouldReduceMotion)}
              className="inline-block text-xl font-bold tracking-tight text-foreground hover:text-primary transition-colors"
            >
              Deepak Verma
            </a>
            <p className="text-sm text-muted-foreground">
              Senior Full Stack .NET Developer
            </p>
            <div className="inline-flex items-center gap-2 pt-1">
              <span
                className="h-2 w-2 rounded-full bg-emerald-400"
                aria-hidden="true"
              />
              <AnimatedShinyText className="mx-0 max-w-none text-xs font-mono uppercase tracking-wider text-emerald-400/90 via-white/95">
                Open to relocation across India
              </AnimatedShinyText>
            </div>
          </div>

          {/* Interactive social Dock */}
          <div className="flex flex-col items-center md:items-end gap-3">
            <Dock
              direction="middle"
              iconSize={44}
              iconMagnification={60}
              disableMagnification={isMobile}
              className="mt-0 h-[64px] gap-2.5 rounded-2xl border-white/15 bg-white/[0.03] px-3 shadow-lg shadow-black/30"
            >
              {FOOTER_LINKS.map(({ href, icon: Icon, label }) => (
                <DockIcon
                  key={label}
                  className="border border-white/10 bg-white/[0.05] hover:border-primary/50 hover:bg-primary/15 transition-colors"
                >
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                    aria-label={label}
                    title={label}
                    className="flex h-full w-full items-center justify-center text-foreground/80 hover:text-primary transition-colors"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                </DockIcon>
              ))}
            </Dock>
          </div>
        </div>

        {/* Quick navigation strip */}
        <nav
          aria-label="Footer navigation"
          className="grid grid-cols-3 justify-items-center sm:flex sm:flex-wrap sm:items-center sm:justify-center md:justify-start gap-x-6 gap-y-2 border-t border-white/8 pt-5 sm:pt-6"
        >
          {FOOTER_NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => scrollToSection(e, item.href, shouldReduceMotion)}
              className="min-h-[36px] inline-flex items-center text-xs font-mono text-muted-foreground hover:text-primary transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Copyright & Back to top */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/8 pt-6 text-xs font-mono text-muted-foreground">
          <p>
            Designed &amp; Built by{" "}
            <span className="text-foreground/90">Deepak Verma</span>
          </p>

          <div className="flex items-center gap-6">
            <p className="opacity-75">
              &copy; {new Date().getFullYear()} All Rights Reserved
            </p>
            <a
              href="#top"
              onClick={(e) => scrollToSection(e, "#top", shouldReduceMotion)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-foreground/80 hover:border-primary/40 hover:text-primary transition-colors"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
