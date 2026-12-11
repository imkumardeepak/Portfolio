import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Cloud, Code2, Cpu, Database, Layers, Monitor, Server, Zap } from "lucide-react";
import { getYearsOfExperience, yearsLabel } from "@/lib/experience";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { BlurFade } from "@/components/ui/blur-fade";
import { NumberTicker } from "@/components/ui/number-ticker";
import { Particles } from "@/components/ui/particles";

const HIGHLIGHTS = [
  { icon: Code2, label: `${yearsLabel()} Years`, desc: "Enterprise .NET development" },
  { icon: Layers, label: "Full Stack", desc: "ASP.NET Core to React frontends" },
  { icon: Zap, label: "Insurance / BFSI", desc: "End-to-end insurance journeys" },
];

const STATS = [
  { value: getYearsOfExperience(), suffix: "", label: "Years Experience" },
  { value: 60, suffix: "+", label: "Statim API Controllers" },
  { value: 10, suffix: "+", label: "Downstream Integrations" },
  { value: 15, suffix: "", label: "Statim Team Members" },
];

function ArchitectureBeamCard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reactRef = useRef<HTMLDivElement>(null);
  const deviceRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<HTMLDivElement>(null);
  const kafkaRef = useRef<HTMLDivElement>(null);
  const dataRef = useRef<HTMLDivElement>(null);

  return (
    <BlurFade
      delay={0.22}
      className="mt-14 glass-panel rounded-2xl border border-white/8 p-4 sm:p-6 md:p-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
        <p className="text-xs font-mono uppercase tracking-widest text-primary">
          Integration Architecture
        </p>
        <p className="text-xs text-muted-foreground">
          Client portals &amp; industrial devices connected through resilient .NET 8 services
        </p>
      </div>

      <div
        ref={containerRef}
        className="relative flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4 py-4"
      >
        {/* Left inputs */}
        <div className="relative z-10 flex flex-wrap justify-center md:flex-col gap-2.5 sm:gap-4 md:gap-8">
          <div
            ref={reactRef}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-background/90 px-3 py-2 sm:px-3.5 sm:py-2.5 text-xs font-mono shadow-lg"
          >
            <Monitor className="w-4 h-4 text-primary shrink-0" />
            <span>React 18 UI</span>
          </div>
          <div
            ref={deviceRef}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-background/90 px-3 py-2 sm:px-3.5 sm:py-2.5 text-xs font-mono shadow-lg"
          >
            <Cpu className="w-4 h-4 text-teal-400 shrink-0" />
            <span>RFID / SAP / Scanners</span>
          </div>
        </div>

        {/* Center hub */}
        <div
          ref={apiRef}
          className="relative z-10 flex items-center gap-2.5 sm:gap-3 rounded-2xl border border-primary/40 bg-primary/15 px-4 py-3 sm:px-5 sm:py-3.5 text-xs sm:text-sm font-semibold text-foreground shadow-[0_0_30px_rgba(140,90,255,0.2)]"
        >
          <Server className="w-4 h-4 sm:w-5 sm:h-5 text-primary shrink-0" />
          <span>.NET 8 APIs &amp; Auth</span>
        </div>

        {/* Right outputs */}
        <div className="relative z-10 flex flex-wrap justify-center md:flex-col gap-2.5 sm:gap-4 md:gap-8">
          <div
            ref={kafkaRef}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-background/90 px-3 py-2 sm:px-3.5 sm:py-2.5 text-xs font-mono shadow-lg"
          >
            <Zap className="w-4 h-4 text-primary shrink-0" />
            <span>Kafka &amp; Downstream</span>
          </div>
          <div
            ref={dataRef}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-background/90 px-3 py-2 sm:px-3.5 sm:py-2.5 text-xs font-mono shadow-lg"
          >
            <Database className="w-4 h-4 text-teal-400 shrink-0" />
            <span className="inline-flex items-center gap-1.5">
              SQL / AWS <Cloud className="w-3.5 h-3.5 text-muted-foreground" />
            </span>
          </div>
        </div>

        <AnimatedBeam containerRef={containerRef} fromRef={reactRef} toRef={apiRef} curvature={-24} duration={4.5} />
        <AnimatedBeam containerRef={containerRef} fromRef={deviceRef} toRef={apiRef} curvature={24} duration={4.5} delay={0.6} />
        <AnimatedBeam containerRef={containerRef} fromRef={apiRef} toRef={kafkaRef} curvature={-24} duration={4.5} delay={0.3} />
        <AnimatedBeam containerRef={containerRef} fromRef={apiRef} toRef={dataRef} curvature={24} duration={4.5} delay={0.9} />
      </div>
    </BlurFade>
  );
}

export function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="py-28 px-6 relative">
      <div className="container mx-auto max-w-5xl">
        <BlurFade className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-16 items-center">
          {/* Avatar + stats side */}
          <div className="flex flex-col gap-6">
            <div className="relative group">
              <motion.div
                whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="relative z-10 flex items-center justify-center overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.18),_rgba(255,255,255,0.02)_45%),linear-gradient(160deg,_rgba(14,165,233,0.16),_rgba(249,115,22,0.12)_55%,_rgba(15,23,42,0.92))] px-6 py-10 shadow-2xl shadow-primary/10"
              >
                <Particles quantity={60} size={0.9} className="absolute inset-0 z-0 opacity-85" />
                <div className="absolute -left-10 top-6 h-24 w-24 rounded-full bg-sky-400/20 blur-2xl transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute -right-6 bottom-10 h-28 w-28 rounded-full bg-orange-400/20 blur-2xl transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute h-44 w-44 rounded-full bg-slate-950/25 blur-3xl" />

                <div className="relative z-10 mx-auto flex items-center justify-center">
                  <div className="absolute h-[20rem] w-[20rem] rounded-full border border-white/10" />
                  <div className="absolute h-[18rem] w-[18rem] rounded-full border border-primary/20" />

                  <motion.div
                    whileHover={shouldReduceMotion ? {} : { y: -6 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="relative h-[16rem] w-[16rem] overflow-hidden rounded-full border-4 border-white/70 bg-white/10 shadow-[0_24px_60px_rgba(15,23,42,0.35)] md:h-[18rem] md:w-[18rem]"
                  >
                    <img
                      src="/about-bitmoji.png"
                      alt="Deepak Verma bitmoji waving hello"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      width={512}
                      height={512}
                      loading="lazy"
                      decoding="async"
                    />
                  </motion.div>
                </div>
              </motion.div>
              <div className="absolute -inset-4 border border-primary/20 rounded-2xl -z-10 group-hover:rotate-3 transition-transform duration-500" />
              <div className="absolute -inset-4 border border-secondary/10 rounded-2xl -z-10 group-hover:-rotate-2 transition-transform duration-500 delay-75" />
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-3">
              {STATS.map(({ value, suffix, label }, index) => (
                <BlurFade
                  key={label}
                  delay={0.08 + index * 0.05}
                  className="glass-panel p-4 rounded-xl text-center border border-white/5 hover:border-primary/20 transition-colors duration-300"
                >
                  <p className="text-2xl font-extrabold text-primary">
                    <NumberTicker value={value} className="text-primary" />
                    {suffix}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
                </BlurFade>
              ))}
            </div>
          </div>

          {/* Text side */}
          <div className="space-y-8">
            <BlurFade delay={0.1}>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-2">
                Behind the code.
              </h2>
              <div className="w-20 h-1 bg-primary rounded-full" />
            </BlurFade>

            <BlurFade delay={0.18} className="space-y-5 text-base md:text-lg text-muted-foreground">
              <p>
                I'm <span className="text-foreground font-medium">Deepak Verma</span>,
                a Senior Software Engineer at{" "}
                <span className="text-foreground font-medium">NeoSOFT</span>.
                I work across .NET backend services, React frontends, integrations,
                and cloud delivery.
              </p>
              <p>
                My current work on{" "}
                <span className="text-foreground font-medium">Statim Agency Portal</span>{" "}
                supports health and group health insurance distribution, from
                quotes and KYC to payments, renewals, and claims. In a 15-member
                team, I build configurable journeys, versioned APIs, and reliable
                downstream integrations. Client details remain confidential.
              </p>
              <p>
                Previously, at{" "}
                <span className="text-foreground font-medium">Aarkay Techno Consultants</span>,
                I delivered manufacturing, FMCG, and logistics systems for clients
                including Hindalco and Haldiram's. That work spans SAP and RFID
                integrations, vision scanners, industrial printers, and weighbridge
                automation.
              </p>
              <p>
                My core stack includes C#, .NET 8, ASP.NET Core Web API, React,
                TypeScript, SQL Server, and PostgreSQL, with Kafka, JWT/OAuth
                security, Jenkins, Docker, and AWS for integration and delivery.
              </p>
            </BlurFade>

            {/* Highlight cards */}
            <BlurFade delay={0.26} className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              {HIGHLIGHTS.map(({ icon: Icon, label, desc }) => (
                <motion.div
                  key={label}
                  className="glass-panel p-4 rounded-xl border border-white/5 group cursor-default"
                  whileHover={shouldReduceMotion ? {} : { y: -4, borderColor: "rgba(140,90,255,0.3)" }}
                  transition={{ duration: 0.25 }}
                >
                  <Icon className="w-5 h-5 text-primary mb-2 group-hover:scale-110 transition-transform duration-200" />
                  <p className="text-xs font-semibold text-foreground mb-0.5">{label}</p>
                  <p className="text-xs text-muted-foreground leading-tight">{desc}</p>
                </motion.div>
              ))}
            </BlurFade>

            <BlurFade delay={0.32}>
              <a
                href="#experience"
                className="inline-flex items-center gap-2 text-primary font-medium hover:text-primary/80 transition-colors group"
              >
                See my experience
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200" />
              </a>
            </BlurFade>
          </div>
        </BlurFade>

        <ArchitectureBeamCard />
      </div>
    </section>
  );
}
