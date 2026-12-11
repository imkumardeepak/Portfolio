import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Code2, Layers, Zap } from "lucide-react";
import { getYearsOfExperience, yearsLabel } from "@/lib/experience";
import { SectionHeader } from "@/components/layout/SectionHeader";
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

export function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="py-24 md:py-28 px-6 relative">
      <div className="container mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Profile & Architecture"
          title="Behind the code."
        />

        <BlurFade className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.45fr] gap-10 lg:gap-14 items-start">
          {/* Avatar + stats side */}
          <div className="flex flex-col gap-5">
            <div className="relative group">
              <motion.div
                whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="relative z-10 flex items-center justify-center overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.18),_rgba(255,255,255,0.02)_45%),linear-gradient(160deg,_rgba(14,165,233,0.16),_rgba(249,115,22,0.12)_55%,_rgba(15,23,42,0.92))] px-6 py-9 shadow-2xl shadow-primary/10"
              >
                <Particles quantity={60} size={0.9} className="absolute inset-0 z-0 opacity-85" />
                <div className="absolute -left-10 top-6 h-24 w-24 rounded-full bg-sky-400/20 blur-2xl transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute -right-6 bottom-10 h-28 w-28 rounded-full bg-orange-400/20 blur-2xl transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute h-44 w-44 rounded-full bg-slate-950/25 blur-3xl" />

                <div className="relative z-10 mx-auto flex items-center justify-center">
                  <div className="absolute h-[19rem] w-[19rem] rounded-full border border-white/10" />
                  <div className="absolute h-[17rem] w-[17rem] rounded-full border border-primary/20" />

                  <motion.div
                    whileHover={shouldReduceMotion ? {} : { y: -6 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="relative h-[15rem] w-[15rem] overflow-hidden rounded-full border-4 border-white/70 bg-white/10 shadow-[0_24px_60px_rgba(15,23,42,0.35)] md:h-[16.5rem] md:w-[16.5rem]"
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
              <div className="absolute -inset-3 border border-primary/20 rounded-2xl -z-10 group-hover:rotate-2 transition-transform duration-500" />
              <div className="absolute -inset-3 border border-secondary/10 rounded-2xl -z-10 group-hover:-rotate-2 transition-transform duration-500 delay-75" />
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-3">
              {STATS.map(({ value, suffix, label }, index) => (
                <BlurFade
                  key={label}
                  delay={0.08 + index * 0.05}
                  className="glass-panel p-4 rounded-xl text-center border border-white/8 hover:border-primary/25 transition-colors duration-300"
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
          <div className="space-y-6">
            <BlurFade delay={0.14} className="space-y-5 text-base md:text-lg text-muted-foreground leading-relaxed">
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
      </div>
    </section>
  );
}
