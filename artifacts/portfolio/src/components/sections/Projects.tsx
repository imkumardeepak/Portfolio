import { useMemo, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  LockKeyhole,
  Search,
} from "lucide-react";

import { SectionHeader } from "@/components/layout/SectionHeader";
import { BorderBeam } from "@/components/ui/border-beam";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Lens } from "@/components/ui/lens";
import { MagicCard } from "@/components/ui/magic-card";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { Safari } from "@/components/ui/safari";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { cn } from "@/lib/utils";

type ProjectCategory = "All" | "Enterprise Platforms" | "Industrial & IoT";

interface PortfolioProject {
  id: string;
  title: string;
  type: string;
  category: Exclude<ProjectCategory, "All">;
  summary: string;
  description: string;
  highlights: string[];
  metrics: string[];
  tech: string[];
  image: string;
  imageAlt?: string;
  imageCaption?: string;
  period?: string;
  github?: string;
  live?: string;
}

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Enterprise Platforms",
  "Industrial & IoT",
];

const categoryKey = (category: ProjectCategory) =>
  category.toLowerCase().replace(/[^a-z0-9]+/g, "-");

const PROJECTS: PortfolioProject[] = [
  {
    id: "statim-agency-portal",
    title: "Statim Agency Portal",
    type: "Insurance / BFSI Distribution Platform",
    category: "Enterprise Platforms",
    period: "Aug 2026 — Present · NeoSOFT",
    summary:
      "End-to-end health and group health insurance distribution platform supporting quotes, KYC, medical underwriting, UPI AutoPay, renewals, and claims.",
    description:
      "Health and group health insurance distribution platform covering quotes, proposals, KYC, medical underwriting, payments and UPI AutoPay, policy servicing, renewals, claims, and commissions. As a Full Stack Developer in a 15-member team, built configurable React journeys and a form engine, developed versioned .NET 8 APIs across 60+ controllers, and integrated 10+ downstream services. Implemented OAuth/JWT security, reliable Kafka consumers, and Jenkins/Docker deployments to AWS. Client identity and implementation details remain confidential.",
    highlights: [
      "Built configurable React 18 journeys and a configuration-driven form engine.",
      "Developed versioned .NET 8 Web APIs spanning 60+ controllers and 10+ downstream integrations.",
      "Implemented OAuth 2.0 / JWT security, Kafka retries, dead-letter topics, and Jenkins/Docker AWS delivery.",
    ],
    metrics: ["60+ .NET 8 APIs", "10+ Integrations", "15-Member Team"],
    tech: [
      ".NET 8",
      "React 18",
      "TypeScript",
      "EF Core",
      "SQL Server",
      "Kafka",
      "OAuth 2.0",
      "Jenkins",
      "AWS",
    ],
    image: "/project-statim-agency.svg",
    imageAlt:
      "Concept illustration of an insurance distribution portal with quote, KYC, payment, and policy journey stages; not an actual client screenshot",
    imageCaption: "Original concept illustration — not a client screenshot.",
  },
  {
    id: "hindalco-asset-verification",
    title: "Asset Verification System - Hindalco",
    type: "RFID Enterprise Asset Management",
    category: "Enterprise Platforms",
    summary:
      "RFID-enabled enterprise asset tracking and inventory audit platform with role-based access control and offline Android sync.",
    description:
      "RFID-enabled asset tracking and verification platform for enterprise inventory audits. Implemented secure JWT authentication, RBAC authorization, real-time asset monitoring, reporting workflows, and offline synchronization support for Android devices to improve audit visibility and reduce manual effort.",
    highlights: [
      "Integrated RFID asset scanning with real-time verification and audit reporting.",
      "Secured endpoints with JWT authentication and granular RBAC permissions.",
      "Supported offline synchronization for field Android devices during plant audits.",
    ],
    metrics: ["RFID Audits", "JWT + RBAC", "Offline Android Sync"],
    tech: ["ASP.NET Core", "React.js", "RFID", "SQL Server", "JWT", "RBAC"],
    image: "/project-asset-verification.png",
  },
  {
    id: "haldirams-order-management",
    title: "Order Management System - Haldiram's",
    type: "FMCG Production & Dispatch Platform",
    category: "Enterprise Platforms",
    summary:
      "Scalable FMCG order processing platform uniting billing, dispatch, production workflows, and SAP integration.",
    description:
      "Enterprise order processing system covering billing, dispatch, production workflows, and SAP integration. Built scalable ASP.NET Core APIs and React interfaces, automated business operations, and added CI/CD plus automated testing to reduce operational errors and improve production visibility.",
    highlights: [
      "Built ASP.NET Core APIs and React modules for billing, production, and dispatch.",
      "Integrated enterprise workflows directly with SAP for synchronized order tracking.",
      "Added CI/CD pipelines and automated testing to cut operational errors.",
    ],
    metrics: ["SAP Integrated", "Billing & Dispatch", "CI/CD Automated"],
    tech: [
      "ASP.NET Core",
      "React.js",
      "SAP Integration",
      "SQL Server",
      "CI/CD",
    ],
    image: "/project-order-management.png",
  },
  {
    id: "industrial-printer-integration",
    title: "Industrial Printer Integration Platform",
    type: "Device Integration & Batch Printing",
    category: "Industrial & IoT",
    summary:
      "Centralized TCP/IP and RS-232 device middleware automating batch, MRP, expiry, and SKU printing across factory lines.",
    description:
      "Centralized industrial printer communication platform for LINX, Videojet, Markem-Imaje, and Trident style printers. Automated batch, manufacturing date, expiry date, MRP, and SKU printing through TCP/IP and RS-232 communication, reducing labeling errors across production lines.",
    highlights: [
      "Unified TCP/IP and RS-232 communication across LINX, Videojet, Markem-Imaje, and Trident printers.",
      "Automated dynamic batch codes, manufacturing/expiry dates, MRP, and SKU payloads.",
      "Reduced manual line-side labeling errors across active manufacturing lines.",
    ],
    metrics: ["TCP/IP & RS-232", "4 Printer Families", "Automated Batching"],
    tech: ["C#", "WPF", "TCP/IP", "RS-232", "Industrial Printers"],
    image: "/project-printer-integration.png",
  },
  {
    id: "vision-scanner-integration",
    title: "Vision Scanner Integration System",
    type: "Industrial QA & Barcode Verification",
    category: "Industrial & IoT",
    summary:
      "Real-time production-line barcode inspection and automated reject handling built on industrial vision scanner SDKs.",
    description:
      "Production monitoring and barcode verification system integrated with Cognex, Keyence, Honeywell, and Pepperl+Fuchs style scanners. Implemented scanner SDK communication, reject handling logic, and real-time monitoring to strengthen quality control on manufacturing lines.",
    highlights: [
      "Integrated Cognex, Keyence, Honeywell, and Pepperl+Fuchs scanner SDKs over TCP/IP.",
      "Engineered real-time barcode verification and automated reject-handling triggers.",
      "Delivered live production-line monitoring dashboards for plant QA teams.",
    ],
    metrics: ["4 Scanner SDKs", "Real-Time QA", "Reject Automation"],
    tech: ["C#", "WPF", "TCP/IP", "Scanner SDKs", "Vision Systems"],
    image: "/project-vision-scanner.png",
  },
  {
    id: "weighbridge-management",
    title: "Weighbridge Management System",
    type: "Logistics Automation Platform",
    category: "Industrial & IoT",
    summary:
      "Automated vehicle weighing, Dahua/Hikvision camera capture, and digital slip generation cutting manual effort by 40%.",
    description:
      "Vehicle weighing and image capture automation system using SQL Server and camera SDK integrations. Generated digital weight slips, overload alerts, vehicle entry/exit logs, and reports while reducing manual operations by 40%.",
    highlights: [
      "Automated weighbridge capture paired with Dahua and Hikvision camera SDK snapshots.",
      "Generated digital weight slips, overload alerts, and vehicle entry/exit audit logs.",
      "Reduced manual weighbridge operations by 40% through end-to-end automation.",
    ],
    metrics: ["40% Less Manual Ops", "Dahua & Hikvision", "Overload Alerts"],
    tech: ["C#", "SQL Server", "Dahua SDK", "Hikvision SDK", "Automation"],
    image: "/project-weighbridge.png",
  },
];

function getPublicLinks(project: PortfolioProject) {
  return [
    { href: project.github, Icon: Github, label: "GitHub" },
    { href: project.live, Icon: ExternalLink, label: "Live Demo" },
  ].filter((link): link is typeof link & { href: string } =>
    Boolean(link.href?.startsWith("https://")),
  );
}

export function Projects() {
  const reduceMotion = useReducedMotionPreference();
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);
  const [modalProject, setModalProject] = useState<PortfolioProject | null>(
    null,
  );
  const modalTriggerRef = useRef<HTMLButtonElement | null>(null);

  const handleCategoryChange = (value: string) => {
    const category = CATEGORIES.find((item) => categoryKey(item) === value);
    if (!category) return;
    setSelectedCategory(category);
    const nextList =
      category === "All"
        ? PROJECTS
        : PROJECTS.filter((project) => project.category === category);
    setActiveId((current) =>
      nextList.some((project) => project.id === current)
        ? current
        : nextList[0].id,
    );
  };

  const filteredProjects = useMemo(
    () =>
      selectedCategory === "All"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === selectedCategory),
    [selectedCategory],
  );

  const activeProject = useMemo(
    () =>
      filteredProjects.find((p) => p.id === activeId) ?? filteredProjects[0],
    [filteredProjects, activeId],
  );

  const publicLinks = getPublicLinks(activeProject);
  const visibleTech = activeProject.tech.slice(0, 5);
  const hiddenTechCount = Math.max(
    0,
    activeProject.tech.length - visibleTech.length,
  );

  return (
    <section id="projects" className="py-24 md:py-28 px-6 relative">
      <div className="container mx-auto max-w-6xl">
        <Tabs
          value={categoryKey(selectedCategory)}
          onValueChange={handleCategoryChange}
        >
          {/* Section header + domain filter */}
          <SectionHeader
            eyebrow="Selected Engineering Work"
            title="Things I've built."
            actions={
              <TabsList
                aria-label="Filter projects by domain"
                className="inline-flex h-auto flex-wrap items-center justify-start gap-2 rounded-2xl border border-white/10 bg-background/60 p-1.5 backdrop-blur-md"
              >
                {CATEGORIES.map((category) => {
                  const isSelected = selectedCategory === category;
                  const count =
                    category === "All"
                      ? PROJECTS.length
                      : PROJECTS.filter((p) => p.category === category).length;

                  return (
                    <TabsTrigger
                      key={category}
                      value={categoryKey(category)}
                      className={cn(
                        "min-h-[44px] px-4 py-2 rounded-xl text-xs font-mono transition-all duration-200 cursor-pointer flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-md",
                        isSelected
                          ? "bg-primary text-primary-foreground shadow-md shadow-primary/25"
                          : "text-muted-foreground hover:text-foreground hover:bg-white/5",
                      )}
                    >
                      <span>{category}</span>
                      <span
                        className={cn(
                          "rounded-full px-1.5 py-0.5 text-[10px]",
                          isSelected
                            ? "bg-white/20 text-white"
                            : "bg-white/5 text-muted-foreground",
                        )}
                      >
                        {count}
                      </span>
                    </TabsTrigger>
                  );
                })}
              </TabsList>
            }
          />

          {/* Spotlight + Interactive Selector layout */}
          <TabsContent value={categoryKey(selectedCategory)} className="mt-0">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Active Project Spotlight Stage */}
              <div className="order-2 lg:order-1 lg:col-span-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.id}
                    initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.28,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <MagicCard
                      className="relative border-white/10 shadow-2xl shadow-black/40"
                      contentClassName="p-5 sm:p-6"
                    >
                      <BorderBeam duration={12} size={180} />

                      {/* Preview with Magic UI Lens */}
                      <figure className="relative mb-4">
                        <Lens
                          zoomFactor={1.45}
                          lensSize={170}
                          ariaLabel={`Inspect ${activeProject.title} preview`}
                          className="border border-white/10 bg-black/40 shadow-xl"
                        >
                          <div className="relative aspect-[16/9] max-h-[265px] w-full overflow-hidden">
                            <img
                              src={activeProject.image}
                              alt={
                                activeProject.imageAlt ?? activeProject.title
                              }
                              width={1200}
                              height={675}
                              className="h-full w-full object-cover"
                            />
                            <div className="pointer-events-none absolute inset-0 bg-primary/10 mix-blend-multiply" />
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/75 via-transparent to-transparent" />
                          </div>
                        </Lens>

                        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                          <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] text-primary/90">
                            <Search
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            Hover preview to inspect
                          </span>
                          {activeProject.imageCaption && (
                            <span>{activeProject.imageCaption}</span>
                          )}
                        </div>
                      </figure>

                      {/* Metadata & Summary */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="text-primary font-mono text-xs tracking-wider uppercase">
                          {activeProject.type}
                        </span>
                        {activeProject.period && (
                          <span className="text-xs font-mono text-muted-foreground">
                            {activeProject.period}
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl md:text-2xl font-bold tracking-tight text-foreground mb-2">
                        {activeProject.title}
                      </h3>

                      <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                        {activeProject.summary}
                      </p>

                      {/* Key Outcome Chips */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-4">
                        {activeProject.metrics.map((metric) => (
                          <div
                            key={metric}
                            className="flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-mono text-emerald-300"
                          >
                            <CheckCircle2
                              className="h-3.5 w-3.5 shrink-0 text-emerald-400"
                              aria-hidden="true"
                            />
                            <span className="truncate">{metric}</span>
                          </div>
                        ))}
                      </div>

                      {/* Tech Stack */}
                      <ul className="flex flex-wrap gap-1.5 mb-5">
                        {visibleTech.map((tech) => (
                          <li
                            key={tech}
                            className="px-2.5 py-1 text-xs font-mono rounded-full border border-primary/25 bg-primary/10 text-primary/90"
                          >
                            {tech}
                          </li>
                        ))}
                        {hiddenTechCount > 0 && (
                          <li className="px-2.5 py-1 text-xs font-mono rounded-full border border-white/10 bg-white/5 text-muted-foreground">
                            +{hiddenTechCount} more
                          </li>
                        )}
                      </ul>

                      {/* Actions */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/8">
                        <ShimmerButton
                          type="button"
                          onClick={(event: MouseEvent<HTMLButtonElement>) => {
                            modalTriggerRef.current = event.currentTarget;
                            setModalProject(activeProject);
                          }}
                          className="min-h-[44px] w-full sm:w-auto px-6 py-2.5 text-sm font-medium shadow-lg shadow-primary/20"
                        >
                          <Layers className="h-4 w-4" aria-hidden="true" />
                          View case study
                          <ArrowUpRight
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                        </ShimmerButton>

                        <div className="flex items-center gap-4">
                          {publicLinks.map(({ href, Icon, label }) => (
                            <a
                              key={label}
                              href={href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-primary transition-colors"
                            >
                              <Icon className="h-4 w-4" aria-hidden="true" />
                              {label}
                            </a>
                          ))}
                          {publicLinks.length === 0 && (
                            <p className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                              <LockKeyhole
                                className="h-3.5 w-3.5 shrink-0"
                                aria-hidden="true"
                              />
                              Source &amp; demo confidential
                            </p>
                          )}
                        </div>
                      </div>
                    </MagicCard>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Interactive Selector Rail */}
              <div
                className="order-1 lg:order-2 lg:col-span-5 flex overflow-x-auto gap-3 pb-2 snap-x snap-mandatory lg:block lg:space-y-3 lg:overflow-visible lg:pb-0"
                aria-label="Project selector"
              >
                {filteredProjects.map((project, index) => {
                  const isActive = project.id === activeProject.id;
                  const orderLabel = String(index + 1).padStart(2, "0");

                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => setActiveId(project.id)}
                      aria-current={isActive ? "true" : undefined}
                      className="shrink-0 w-[235px] sm:w-[260px] lg:w-full snap-start text-left cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <MagicCard
                        className={cn(
                          "transition-all duration-300",
                          isActive
                            ? "border-primary/40 bg-primary/[0.08] shadow-lg shadow-primary/10"
                            : "border-white/8 hover:border-white/20",
                        )}
                        contentClassName="p-4 flex items-center gap-4"
                      >
                        <div className="relative hidden sm:block h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-black/30">
                          <img
                            src={project.image}
                            alt=""
                            width={160}
                            height={90}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover opacity-90"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-primary/20 mix-blend-multiply" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-[11px] font-mono text-primary">
                              {orderLabel} · {project.category}
                            </span>
                          </div>
                          <h4
                            className={cn(
                              "text-sm font-bold truncate transition-colors",
                              isActive
                                ? "text-foreground"
                                : "text-foreground/85",
                            )}
                          >
                            {project.title}
                          </h4>
                          <p className="text-xs text-muted-foreground truncate mt-0.5">
                            {project.tech.slice(0, 3).join(" · ")}
                          </p>
                        </div>

                        <ArrowUpRight
                          className={cn(
                            "h-4 w-4 shrink-0 transition-transform duration-200",
                            isActive
                              ? "text-primary translate-x-0.5 -translate-y-0.5"
                              : "text-muted-foreground/60",
                          )}
                          aria-hidden="true"
                        />
                      </MagicCard>
                    </button>
                  );
                })}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Case Study Modal */}
      <Dialog
        open={Boolean(modalProject)}
        onOpenChange={(open) => {
          if (!open) setModalProject(null);
        }}
      >
        {modalProject && (
          <DialogContent
            className="w-[calc(100%-1.5rem)] max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border-white/10 bg-background/95 backdrop-blur-2xl text-foreground p-5 sm:p-8"
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              const trigger = modalTriggerRef.current;
              requestAnimationFrame(() => {
                if (trigger?.isConnected)
                  trigger.focus({ preventScroll: true });
              });
            }}
          >
            <DialogHeader className="text-left space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-primary uppercase tracking-wider">
                <span>{modalProject.type}</span>
                {modalProject.period && (
                  <span className="text-muted-foreground normal-case">
                    · {modalProject.period}
                  </span>
                )}
              </div>
              <DialogTitle className="text-2xl font-bold tracking-tight">
                {modalProject.title}
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground leading-relaxed">
                {modalProject.description}
              </DialogDescription>
            </DialogHeader>

            <Safari
              className="my-2"
              url="Project preview"
              imageSrc={modalProject.image}
              imageAlt={modalProject.imageAlt ?? modalProject.title}
            />
            {modalProject.imageCaption && (
              <p className="text-xs text-muted-foreground -mt-1">
                {modalProject.imageCaption}
              </p>
            )}

            <div className="space-y-3 mt-2">
              <h5 className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                Architecture &amp; Delivery Highlights
              </h5>
              <ul className="space-y-2.5">
                {modalProject.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
                  >
                    <CheckCircle2
                      className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 mt-2">
              <h5 className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                Full Technology Stack
              </h5>
              <div className="flex flex-wrap gap-2">
                {modalProject.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs font-mono rounded-full border border-primary/25 bg-primary/10 text-primary/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 mt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              {getPublicLinks(modalProject).length > 0 ? (
                <div className="flex items-center gap-4">
                  {getPublicLinks(modalProject).map(({ href, Icon, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-mono text-primary hover:underline"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {label}
                    </a>
                  ))}
                </div>
              ) : (
                <p className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                  <LockKeyhole
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  Enterprise client work — source and demo are not publicly
                  available.
                </p>
              )}
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}
