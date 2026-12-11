import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail, Phone } from "lucide-react";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { AuroraText } from "@/components/ui/aurora-text";
import { BlurFade } from "@/components/ui/blur-fade";
import { Globe } from "@/components/ui/globe";
import { Particles } from "@/components/ui/particles";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { yearsLabel } from "@/lib/experience";

const SOCIAL_LINKS = [
  { href: "https://github.com/imkumardeepak", icon: Github, label: "GitHub" },
  { href: "https://www.linkedin.com/in/amikumardeepak/", icon: Linkedin, label: "LinkedIn" },
  { href: "mailto:amikumardeepak@gmail.com", icon: Mail, label: "Email" },
  { href: "tel:+918409671140", icon: Phone, label: "Phone" },
];

const TECH_BADGES = [
  ".NET 8 / ASP.NET Core",
  "React / TypeScript",
  "C#",
  "SQL Server",
  "Apache Kafka",
  "AWS / Jenkins",
  "REST APIs",
];

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-20 pb-12 px-6 overflow-hidden"
    >
      {/* Atmospheric vignette */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 65% 90% at 70% 50%, transparent 30%, hsl(250,38%,3%) 80%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-40 z-[1] pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, hsl(250,38%,3%))",
        }}
      />

      {/* Ambient starfield particles across the hero sky */}
      <Particles
        quantity={45}
        ease={70}
        size={0.7}
        color="#c4b5fd"
        className="absolute inset-0 z-[2] opacity-70"
      />

      {/* Aligned Split Content + Globe */}
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
          <div className="lg:col-span-7 flex flex-col items-start gap-7 max-w-2xl relative z-10">

            {/* Status badge */}
            <BlurFade inView={false} delay={0.08} className="flex items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full glass-panel border border-emerald-500/25 px-3.5 py-1.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                </span>
                <AnimatedShinyText className="mx-0 max-w-none text-emerald-400/90 via-white/95 font-mono text-xs sm:text-sm tracking-widest uppercase">
                  Open to relocation across India
                </AnimatedShinyText>
              </div>
            </BlurFade>

            {/* Name */}
            <div className="space-y-3">
              <BlurFade inView={false} delay={0.16}>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter">
                  Deepak Verma
                </h1>
              </BlurFade>

              <BlurFade inView={false} delay={0.24}>
                <h2 className="text-xl md:text-3xl font-medium text-muted-foreground max-w-xl">
                  Senior Full Stack{" "}
                  <AuroraText
                    colors={["#a78bfa", "#c4b5fd", "#2dd4bf", "#8c5aff"]}
                    className="font-semibold"
                  >
                    .NET Developer
                  </AuroraText>
                </h2>
              </BlurFade>
            </div>

            {/* Bio */}
            <BlurFade inView={false} delay={0.32}>
              <p className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed">
                Senior Software Engineer at NeoSOFT, with {yearsLabel()} years across
                enterprise development. I build insurance platforms and industrial
                applications with .NET, React, secure APIs, and event-driven integrations.
              </p>
            </BlurFade>

            {/* Tech badges */}
            <BlurFade inView={false} delay={0.4} className="flex flex-wrap gap-2">
              {TECH_BADGES.map((badge) => (
                <span
                  key={badge}
                  className="px-3 py-1 text-xs font-mono rounded-full border border-primary/30 bg-primary/10 text-primary/90 hover:bg-primary/20 hover:border-primary/50 transition-all duration-200"
                >
                  {badge}
                </span>
              ))}
            </BlurFade>

            {/* CTA + Social */}
            <BlurFade
              inView={false}
              delay={0.48}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mt-1 w-full sm:w-auto"
            >
              <ShimmerButton
                href="#projects"
                className="min-h-[44px] px-8 py-3 text-sm font-medium w-full sm:w-auto shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-shadow duration-300"
              >
                View my work
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </ShimmerButton>

              <div className="flex items-center gap-5">
                {SOCIAL_LINKS.map(({ href, icon: Icon, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 p-1"
                    whileHover={shouldReduceMotion ? {} : { scale: 1.15, y: -2 }}
                    whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
                  >
                    <span className="sr-only">{label}</span>
                    <Icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </BlurFade>
          </div>

          {/* Magic UI WebGL globe stage (single instance: ambient backdrop on mobile, aligned split on desktop) */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20 lg:relative lg:col-span-5 lg:opacity-100 lg:pointer-events-auto">
            <Particles
              quantity={95}
              ease={60}
              size={0.95}
              color="#c4b5fd"
              className="hidden lg:block absolute -inset-10 z-0 opacity-95 [mask-image:radial-gradient(circle_at_center,white_45%,transparent_80%)]"
            />
            <Globe className="relative z-10 w-[min(110vw,540px)] lg:w-full lg:max-w-[540px]" />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <span className="text-xs font-mono text-muted-foreground tracking-widest uppercase">Scroll</span>
        <motion.div
          className="w-[1px] h-10 bg-gradient-to-b from-primary/60 to-transparent"
          animate={shouldReduceMotion ? {} : { scaleY: [1, 0.4, 1], opacity: [0.8, 0.3, 0.8] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
