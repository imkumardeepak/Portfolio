import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, Github, LockKeyhole } from "lucide-react";
import { BorderBeam } from "@/components/ui/border-beam";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface PortfolioProject {
  title: string;
  type: string;
  description: string;
  tech: string[];
  image: string;
  imageAlt?: string;
  imageCaption?: string;
  period?: string;
  github?: string;
  live?: string;
}

const PROJECTS: PortfolioProject[] = [
  {
    title: "Statim Agency Portal",
    type: "Insurance / BFSI Distribution Platform",
    period: "Aug 2026 — Present · NeoSOFT",
    description:
      "Health and group health insurance distribution platform covering quotes, proposals, KYC, medical underwriting, payments and UPI AutoPay, policy servicing, renewals, claims, and commissions. As a Full Stack Developer in a 15-member team, built configurable React journeys and a form engine, developed versioned .NET 8 APIs across 60+ controllers, and integrated 10+ downstream services. Implemented OAuth/JWT security, reliable Kafka consumers, and Jenkins/Docker deployments to AWS. Client identity and implementation details remain confidential.",
    tech: [".NET 8", "React 18", "TypeScript", "EF Core", "SQL Server", "Kafka", "OAuth 2.0", "Jenkins", "AWS"],
    image: "/project-statim-agency.svg",
    imageAlt: "Concept illustration of an insurance distribution portal with quote, KYC, payment, and policy journey stages; not an actual client screenshot",
    imageCaption: "Original concept illustration — not a client screenshot.",
  },
  {
    title: "Asset Verification System - Hindalco",
    type: "RFID Enterprise Asset Management",
    description:
      "RFID-enabled asset tracking and verification platform for enterprise inventory audits. Implemented secure JWT authentication, RBAC authorization, real-time asset monitoring, reporting workflows, and offline synchronization support for Android devices to improve audit visibility and reduce manual effort.",
    tech: ["ASP.NET Core", "React.js", "RFID", "SQL Server", "JWT", "RBAC"],
    image: "/project-asset-verification.png",
  },
  {
    title: "Order Management System - Haldiram's",
    type: "FMCG Production & Dispatch Platform",
    description:
      "Enterprise order processing system covering billing, dispatch, production workflows, and SAP integration. Built scalable ASP.NET Core APIs and React interfaces, automated business operations, and added CI/CD plus automated testing to reduce operational errors and improve production visibility.",
    tech: ["ASP.NET Core", "React.js", "SAP Integration", "SQL Server", "CI/CD"],
    image: "/project-order-management.png",
  },
  {
    title: "Industrial Printer Integration Platform",
    type: "Device Integration & Batch Printing",
    description:
      "Centralized industrial printer communication platform for LINX, Videojet, Markem-Imaje, and Trident style printers. Automated batch, manufacturing date, expiry date, MRP, and SKU printing through TCP/IP and RS-232 communication, reducing labeling errors across production lines.",
    tech: ["C#", "WPF", "TCP/IP", "RS-232", "Industrial Printers"],
    image: "/project-printer-integration.png",
  },
  {
    title: "Vision Scanner Integration System",
    type: "Industrial QA & Barcode Verification",
    description:
      "Production monitoring and barcode verification system integrated with Cognex, Keyence, Honeywell, and Pepperl+Fuchs style scanners. Implemented scanner SDK communication, reject handling logic, and real-time monitoring to strengthen quality control on manufacturing lines.",
    tech: ["C#", "WPF", "TCP/IP", "Scanner SDKs", "Vision Systems"],
    image: "/project-vision-scanner.png",
  },
  {
    title: "Weighbridge Management System",
    type: "Logistics Automation Platform",
    description:
      "Vehicle weighing and image capture automation system using SQL Server and camera SDK integrations. Generated digital weight slips, overload alerts, vehicle entry/exit logs, and reports while reducing manual operations by 40%.",
    tech: ["C#", "SQL Server", "Dahua SDK", "Hikvision SDK", "Automation"],
    image: "/project-weighbridge.png",
  },
];

function ProjectCard({ project, index }: { project: PortfolioProject; index: number }) {
  const isEven = index % 2 === 0;
  const shouldReduceMotion = useReducedMotion();
  const publicLinks = [
    { href: project.github, Icon: Github, label: "GitHub" },
    { href: project.live, Icon: ExternalLink, label: "Live Demo" },
  ].filter((link): link is typeof link & { href: string } => Boolean(link.href?.startsWith("https://")));

  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: EASE }}
      className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
    >
      {/* Image */}
      <motion.figure
        className={`relative z-10 lg:row-start-1 lg:col-span-6 ${isEven ? "lg:col-start-1" : "lg:col-start-7"} group`}
        whileHover={shouldReduceMotion ? {} : { scale: 1.015, transition: { duration: 0.35 } }}
      >
        <div className="relative aspect-video rounded-xl overflow-hidden border border-white/8 shadow-2xl shadow-black/40">
          <div className="absolute inset-0 bg-primary/25 mix-blend-multiply group-hover:opacity-0 transition-opacity duration-500 z-10" />
          <img
            src={project.image}
            alt={project.imageAlt ?? project.title}
            width={1200}
            height={675}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 ring-1 ring-primary/0 group-hover:ring-primary/30 rounded-xl transition-all duration-400 z-20" />
          {index === 0 && <BorderBeam duration={12} size={160} />}
        </div>
        {project.imageCaption && (
          <figcaption className="mt-3 text-xs text-muted-foreground">
            {project.imageCaption}
          </figcaption>
        )}
      </motion.figure>

      {/* Content */}
      <div
        className={`relative z-20 lg:row-start-1 lg:col-span-6 flex flex-col justify-center ${isEven ? "lg:col-start-7 lg:text-right" : "lg:col-start-1 lg:text-left"} text-left mt-6 lg:mt-0`}
      >
        <p className="text-primary font-mono text-xs tracking-wider uppercase mb-2">
          {project.type}
        </p>
        <h3 className="text-xl md:text-2xl font-bold mb-5 hover:text-primary transition-colors duration-200 cursor-default">
          {project.title}
        </h3>
        {project.period && (
          <p className="mb-4 text-xs font-mono text-muted-foreground">{project.period}</p>
        )}

        <motion.div
          className="glass-panel p-5 rounded-xl mb-5 border border-white/6 shadow-xl"
          whileHover={shouldReduceMotion ? {} : { borderColor: "rgba(140,90,255,0.2)", transition: { duration: 0.2 } }}
        >
          <p className="text-muted-foreground text-sm leading-relaxed">
            {project.description}
          </p>
        </motion.div>

        <ul
          className={`flex flex-wrap gap-3 text-xs font-mono text-muted-foreground mb-6 ${isEven ? "lg:justify-end" : "lg:justify-start"}`}
        >
          {project.tech.map((tech) => (
            <li key={tech} className="hover:text-primary transition-colors duration-200">{tech}</li>
          ))}
        </ul>

        <div className={`flex items-center gap-4 ${isEven ? "lg:justify-end" : "lg:justify-start"}`}>
          {publicLinks.map(({ href, Icon, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors duration-200 p-2 -m-2"
              whileHover={shouldReduceMotion ? {} : { scale: 1.2, y: -2 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.9 }}
            >
              <Icon className="w-5 h-5" />
              <span className="sr-only">{label}</span>
            </motion.a>
          ))}
          {publicLinks.length === 0 && (
            <p className="inline-flex items-center gap-2 text-xs text-muted-foreground">
              <LockKeyhole className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Source and demo not publicly available
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="projects" className="py-28 px-6 relative">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mb-20 flex items-center gap-6"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight whitespace-nowrap">
            Things I've built.
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-border to-transparent max-w-xs" />
        </motion.div>

        <div className="space-y-28">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
