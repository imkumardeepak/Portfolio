import { motion, useReducedMotion } from "framer-motion";
import { Monitor, Server, Database, Wrench } from "lucide-react";
import { yearsLabel } from "@/lib/experience";
import { BlurFade } from "@/components/ui/blur-fade";
import { MagicCard } from "@/components/ui/magic-card";
import { Marquee } from "@/components/ui/marquee";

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
    <section id="skills" className="py-28 px-6 relative bg-white/[0.015]">
      <div className="container mx-auto max-w-6xl">
        <BlurFade className="mb-12 text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Technical Arsenal.
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A comprehensive stack built over {yearsLabel()} years of enterprise development — from .NET microservices to modern frontend frameworks.
          </p>
        </BlurFade>

        <Marquee
          pauseOnHover
          className="mb-12 [--duration:34s] [--gap:0.75rem] [mask-image:linear-gradient(to_right,transparent,white_12%,white_88%,transparent)]"
        >
          {CORE_MARQUEE.map((tech) => (
            <span
              key={tech}
              className="px-3.5 py-1.5 text-xs font-mono rounded-full border border-primary/25 bg-primary/10 text-primary/90 whitespace-nowrap"
            >
              {tech}
            </span>
          ))}
        </Marquee>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {SKILL_GROUPS.map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: gi * 0.08, ease: EASE }}
              whileHover={shouldReduceMotion ? {} : { y: -6, transition: { duration: 0.25 } }}
              className="group h-full cursor-default"
            >
              <MagicCard className="h-full" contentClassName="p-6">

                <div className="relative flex items-center gap-3 mb-5 pb-4 border-b border-border">
                  <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                    <group.icon className="w-4 h-4 text-primary" />
                  </div>
                  <h3 className="text-sm font-bold">{group.title}</h3>
                </div>

                <ul className="relative space-y-2">
                  {group.skills.map((skill, si) => (
                    <motion.li
                      key={skill}
                      initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: gi * 0.08 + si * 0.045 }}
                      className="flex items-center gap-2.5 text-sm text-muted-foreground group-hover:text-foreground/80 transition-colors duration-200"
                    >
                      <div className="w-1 h-1 rounded-full bg-primary/50 flex-shrink-0 group-hover:bg-primary transition-colors duration-300" />
                      {skill}
                    </motion.li>
                  ))}
                </ul>
              </MagicCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
