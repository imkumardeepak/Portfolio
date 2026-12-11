import { motion, useReducedMotion } from "framer-motion";
import { Monitor, Server, Database, Wrench } from "lucide-react";
import { FaAws, FaDatabase, FaMicrosoft } from "react-icons/fa6";
import {
  SiAngular,
  SiApachekafka,
  SiDocker,
  SiDotnet,
  SiGithubactions,
  SiGraphql,
  SiJavascript,
  SiJenkins,
  SiKubernetes,
  SiMongodb,
  SiNextdotjs,
  SiPostgresql,
  SiReact,
  SiReacthookform,
  SiRedux,
  SiSharp,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { yearsLabel } from "@/lib/experience";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { BorderBeam } from "@/components/ui/border-beam";
import { IconCloud } from "@/components/ui/icon-cloud";
import { MagicCard } from "@/components/ui/magic-card";
import { Marquee } from "@/components/ui/marquee";
import { cn } from "@/lib/utils";

const TECH_CLOUD_ICONS = [
  <SiDotnet key="dotnet" size={64} color="#a78bfa" />,
  <SiSharp key="csharp" size={64} color="#c4b5fd" />,
  <SiReact key="react" size={64} color="#38bdf8" />,
  <SiTypescript key="ts" size={64} color="#60a5fa" />,
  <SiJavascript key="js" size={64} color="#facc15" />,
  <SiNextdotjs key="next" size={64} color="#f8fafc" />,
  <SiAngular key="angular" size={64} color="#f87171" />,
  <SiRedux key="redux" size={64} color="#a78bfa" />,
  <SiTailwindcss key="tw" size={64} color="#2dd4bf" />,
  <SiReacthookform key="rhf" size={64} color="#f472b6" />,
  <SiPostgresql key="pg" size={64} color="#60a5fa" />,
  <SiMongodb key="mongo" size={64} color="#34d399" />,
  <FaDatabase key="sql" size={58} color="#c4b5fd" />,
  <SiApachekafka key="kafka" size={64} color="#e2e8f0" />,
  <SiGraphql key="graphql" size={64} color="#f472b6" />,
  <SiDocker key="docker" size={64} color="#38bdf8" />,
  <SiKubernetes key="k8s" size={64} color="#60a5fa" />,
  <SiJenkins key="jenkins" size={64} color="#fb7185" />,
  <SiGithubactions key="gha" size={64} color="#38bdf8" />,
  <FaAws key="aws" size={60} color="#fbbf24" />,
  <FaMicrosoft key="azure" size={58} color="#38bdf8" />,
];

const CORE_MARQUEE_SECONDARY = [
  "JWT / RBAC",
  "Entity Framework Core",
  "Dapper",
  "Minimal APIs",
  "GraphQL",
  "Redux Toolkit",
  "Material UI",
  "Azure DevOps",
  "Kubernetes",
  "TCP/IP & RS-232",
  "Vision Scanners",
  "Weighbridge Systems",
];

const CORE_MARQUEE = [
  ".NET 8",
  "ASP.NET Core",
  "C#",
  "React 18",
  "TypeScript",
  "SQL Server",
  "PostgreSQL",
  "Apache Kafka",
  "OAuth 2.0",
  "Docker",
  "AWS ECS",
  "Jenkins CI/CD",
  "RFID & SAP",
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const SKILL_GROUPS = [
  {
    icon: Server,
    title: "Backend & .NET",
    skills: [
      "C# / .NET 8",
      "ASP.NET Core",
      "ASP.NET MVC",
      "Web API",
      "Entity Framework Core",
      "Dapper",
      "LINQ",
      "Microservices",
      "Minimal APIs",
      "GraphQL",
      "REST APIs",
      "API Versioning",
      "Apache Kafka",
      "WPF / Windows Forms",
    ],
  },
  {
    icon: Monitor,
    title: "Frontend",
    skills: [
      "React 18",
      "Next.js",
      "Angular",
      "TypeScript",
      "JavaScript (ES6+)",
      "Redux Toolkit",
      "Material UI",
      "React Hook Form",
      "Configuration-Driven Forms",
      "HTML5 / CSS3",
      "Bootstrap",
      "Tailwind CSS",
      "Responsive UI",
    ],
  },
  {
    icon: Database,
    title: "Database",
    skills: [
      "SQL Server",
      "PostgreSQL",
      "Oracle",
      "ADO.NET",
      "MongoDB",
      "Entity Framework",
      "Stored Procedures",
      "Query Optimization",
    ],
  },
  {
    icon: Wrench,
    title: "Cloud & DevOps",
    skills: [
      "Azure App Services",
      "Azure DevOps",
      "GitHub Actions",
      "Azure",
      "AWS",
      "AWS ECS / ECR",
      "Amazon S3 / CloudFront",
      "Amazon RDS",
      "Jenkins",
      "Docker",
      "Kubernetes",
      "CI/CD Pipelines",
    ],
  },
  {
    icon: Wrench,
    title: "Automation & Security",
    skills: [
      "JWT Authentication",
      "OAuth 2.0",
      "OpenID Connect",
      "RBAC",
      "Azure AD B2C",
      "TCP/IP Communication",
      "RS-232 Communication",
      "RFID Integration",
      "Barcode Scanners",
      "Vision Systems",
      "Industrial Printers",
      "Weighbridge Systems",
    ],
  },
];

export function Skills() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="skills" className="py-24 md:py-28 px-6 relative bg-white/[0.015]">
      <div className="container mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Core Capabilities"
          title="Technical Arsenal."
          description={`A comprehensive stack built over ${yearsLabel()} years of enterprise development — from .NET microservices to modern frontend frameworks.`}
        />

        {/* Interactive Icon Cloud + Marquee Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-10">
          <MagicCard
            className="lg:col-span-5 relative border-white/10"
            contentClassName="p-5 sm:p-6 flex flex-col items-center justify-center h-full"
          >
            <BorderBeam duration={14} size={150} />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-10 rounded-full bg-primary/10 blur-3xl"
            />
            <IconCloud icons={TECH_CLOUD_ICONS} className="w-full max-w-[340px]" />
            <p className="mt-2 text-[11px] font-mono text-muted-foreground text-center">
              Drag to spin · Click an icon to focus
            </p>
          </MagicCard>

          <MagicCard
            className="lg:col-span-7 border-white/8"
            contentClassName="p-6 sm:p-8 flex flex-col justify-between gap-6 h-full"
          >
            <div className="space-y-3">
              <p className="text-xs font-mono uppercase tracking-widest text-primary">
                Interactive Stack Sphere
              </p>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                From .NET 8 microservices &amp; Kafka streams to React interfaces and industrial hardware.
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Built across BFSI insurance platforms, SAP-integrated FMCG operations, and real-time factory automation—combining secure API design, relational databases, and cloud CI/CD delivery.
              </p>
            </div>

            <div className="space-y-3 overflow-hidden">
              <Marquee
                pauseOnHover
                className="p-1 [--duration:32s] [--gap:0.65rem] [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]"
              >
                {CORE_MARQUEE.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 text-xs font-mono rounded-full border border-primary/25 bg-primary/10 text-primary/90 whitespace-nowrap"
                  >
                    {tech}
                  </span>
                ))}
              </Marquee>

              <Marquee
                reverse
                pauseOnHover
                className="p-1 [--duration:36s] [--gap:0.65rem] [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]"
              >
                {CORE_MARQUEE_SECONDARY.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 text-xs font-mono rounded-full border border-white/10 bg-white/[0.04] text-muted-foreground whitespace-nowrap"
                  >
                    {tech}
                  </span>
                ))}
              </Marquee>
            </div>
          </MagicCard>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
          {SKILL_GROUPS.map((group, gi) => {
            const isWideCard = gi >= 3;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55, delay: gi * 0.07, ease: EASE }}
                whileHover={shouldReduceMotion ? {} : { y: -4, transition: { duration: 0.2 } }}
                className={cn(
                  "group h-full cursor-default",
                  isWideCard ? "lg:col-span-3" : "lg:col-span-2",
                  gi === 4 && "sm:col-span-2 lg:col-span-3",
                )}
              >
                <MagicCard className="h-full border-white/8" contentClassName="p-6">
                  <div className="relative flex items-center gap-3 mb-5 pb-4 border-b border-border">
                    <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                      <group.icon className="w-4 h-4 text-primary" />
                    </div>
                    <h3 className="text-sm font-bold">{group.title}</h3>
                  </div>

                  <ul
                    className={cn(
                      "relative gap-y-2 gap-x-4",
                      isWideCard ? "grid grid-cols-1 sm:grid-cols-2" : "space-y-2",
                    )}
                  >
                    {group.skills.map((skill, si) => (
                      <motion.li
                        key={skill}
                        initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: gi * 0.06 + si * 0.03 }}
                        className="flex items-center gap-2.5 text-sm text-muted-foreground group-hover:text-foreground/85 transition-colors duration-200"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-primary/50 flex-shrink-0 group-hover:bg-primary transition-colors duration-300" />
                        <span>{skill}</span>
                      </motion.li>
                    ))}
                  </ul>
                </MagicCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
