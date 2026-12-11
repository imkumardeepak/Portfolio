import { motion, useReducedMotion } from "framer-motion";
import { TrendingUp, Users, Zap } from "lucide-react";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { MagicCard } from "@/components/ui/magic-card";
import { ShineBorder } from "@/components/ui/shine-border";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const EXPERIENCES = [
  {
    role: "Senior Software Engineer — Full Stack",
    company: "NeoSOFT",
    date: "Aug 2026 - Present",
    description:
      "Full Stack Developer on Statim Agency Portal, a health and group health insurance distribution platform, in a 15-member Agile/Scrum team. Build React 18 and TypeScript interfaces with Redux Toolkit, Material UI, and React Hook Form; develop versioned .NET 8 APIs with Entity Framework Core and SQL Server. Built configuration-driven forms and integration middleware; implemented Kafka retries, dead-letter topics, and idempotent consumers. Secure APIs with JWT, OAuth 2.0/OpenID Connect, and role-based authorization. Set up Jenkins CI/CD with Docker and AWS ECS, ECR, S3, CloudFront, and RDS; improve performance through caching, parallel calls, lazy loading, and asynchronous processing.",
    tech: [".NET 8", "C#", "ASP.NET Core Web API", "React 18", "TypeScript", "Redux Toolkit", "SQL Server", "Kafka", "OAuth 2.0", "Jenkins", "Docker", "AWS"],
    achievements: [
      { icon: Zap, text: "Configuration-driven form engine" },
      { icon: TrendingUp, text: "60+ API controllers / 10+ integrations" },
      { icon: Users, text: "15-member delivery team" },
    ],
  },
  {
    role: "Full Stack .NET Developer",
    company: "Aarkay Techno Consultants Pvt Ltd",
    date: "Jul 2022 - Jul 2026",
    description:
      "Developed enterprise applications for manufacturing, logistics, and FMCG clients using ASP.NET Core, React.js, SQL Server, and PostgreSQL. Designed secure REST APIs with JWT, OAuth 2.0, and RBAC; improved performance by 30% through query optimization, caching, and backend refactoring; and built TCP/IP and RS-232 integrations for RFID, vision scanners, industrial printers, and weighbridge systems.",
    tech: ["ASP.NET Core", "React.js", "SQL Server", "PostgreSQL", "EF Core", "Dapper", "SignalR", "Azure DevOps", "Docker", "JWT", "OAuth 2.0"],
    achievements: [
      { icon: Zap, text: "30% API performance improvement" },
      { icon: TrendingUp, text: "30% fewer production defects" },
      { icon: Users, text: "Mentored junior developers" },
    ],
  },
  {
    role: ".NET Developer Intern",
    company: "Aarkay Techno Consultants Pvt Ltd",
    date: "Jan 2022 - Jun 2022",
    description:
      "Developed CRUD applications using WinForms and ASP.NET, designed database structures, optimized stored procedures, implemented role-based access controls, and supported Agile testing and deployment activities.",
    tech: ["WinForms", "ASP.NET", "C#", "SQL Server", "Stored Procedures", "RBAC", "Bootstrap"],
    achievements: [],
  },
];

export function Experience() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="experience" className="py-24 md:py-28 px-6 relative">
      <div className="container mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Career Timeline"
          title="Where I've been."
        />

        <div className="relative">
          {/* Timeline vertical rail — aligned cleanly on desktop & mobile */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-[13.5rem] top-4 bottom-4 w-px bg-gradient-to-b from-primary/50 via-border to-transparent"
          />
          <div
            aria-hidden="true"
            className="md:hidden absolute left-[11px] top-4 bottom-4 w-px bg-gradient-to-b from-primary/50 via-border to-transparent"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, index) => (
              <motion.div
                key={`${exp.company}-${exp.date}`}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55, delay: index * 0.1, ease: EASE }}
                className="group relative pl-8 md:pl-0"
              >
                <div className="grid grid-cols-1 md:grid-cols-[12.25rem_1fr] gap-3 md:gap-10 relative">
                  {/* Timeline dot — desktop centered on left-[13.5rem] */}
                  <div
                    aria-hidden="true"
                    className="hidden md:block absolute left-[13.5rem] -translate-x-1/2 top-6 w-3 h-3 rounded-full bg-primary z-10 shadow-[0_0_12px_rgba(140,90,255,0.85)] ring-4 ring-background"
                  />
                  {/* Timeline dot — mobile centered on left-[11px] */}
                  <div
                    aria-hidden="true"
                    className="md:hidden absolute left-[-21px] top-1.5 w-2.5 h-2.5 rounded-full bg-primary z-10 ring-4 ring-background"
                  />

                  {/* Date */}
                  <div className="text-muted-foreground font-mono text-xs md:pt-5 md:text-right leading-tight">
                    {exp.date}
                  </div>

                  {/* Card */}
                  <motion.div
                    whileHover={shouldReduceMotion ? {} : { y: -3, transition: { duration: 0.2 } }}
                    className="h-full rounded-2xl"
                  >
                    <MagicCard className="relative h-full border-white/8" contentClassName="p-6 md:p-8">
                      {index === 0 && (
                        <ShineBorder
                          shineColor={["#a78bfa", "#2dd4bf", "#8c5aff"]}
                          borderWidth={1.5}
                          duration={14}
                        />
                      )}
                      <h3 className="text-lg font-bold text-foreground mb-0.5">{exp.role}</h3>
                      <div className="text-primary font-medium text-sm mb-4">{exp.company}</div>
                      <p className="text-muted-foreground text-sm mb-5 leading-relaxed">{exp.description}</p>

                      {/* Achievement highlights */}
                      {exp.achievements.length > 0 && (
                        <div className="flex flex-wrap gap-2.5 mb-5">
                          {exp.achievements.map(({ icon: Icon, text }) => (
                            <div key={text} className="flex items-center gap-1.5 text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
                              <Icon className="w-3 h-3 text-emerald-400" />
                              {text}
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="flex flex-wrap gap-2">
                        {exp.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-0.5 text-xs font-mono rounded-full bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors duration-200"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </MagicCard>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
