import { Award, GraduationCap, TrendingDown, TrendingUp } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { ShineBorder } from "@/components/ui/shine-border";

const EDUCATION = [
  {
    degree: "Bachelor of Engineering, Computer Science",
    school: "Rashtrasant Tukadoji Maharaj Nagpur University",
    meta: "CGPA 7.21 | 2021 - 2023",
  },
  {
    degree: "Diploma in Computer Science",
    school: "Tulsiramji Gaikwad Patil College of Engineering and Technology",
    meta: "CGPA 7.76 | 2018 - 2021",
  },
];

const ACHIEVEMENTS = [
  {
    icon: Award,
    text: "Delivered industrial automation solutions for Hindalco and Haldiram's.",
  },
  {
    icon: TrendingUp,
    text: "Improved API performance by 30% through backend and database optimization.",
  },
  {
    icon: TrendingDown,
    text: "Reduced production defects by 30% with validation and testing workflows.",
  },
  {
    icon: TrendingDown,
    text: "Reduced manual operational effort by 40% in weighbridge automation.",
  },
];

export function Education() {
  return (
    <section id="education" className="py-28 px-6 relative bg-white/[0.015]">
      <div className="container mx-auto max-w-5xl">
        <BlurFade className="mb-14">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-2">
            Education & wins.
          </h2>
          <div className="w-20 h-1 bg-secondary rounded-full" />
        </BlurFade>

        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.25fr] gap-8">
          <BlurFade delay={0.08} className="space-y-4">
            {EDUCATION.map((item) => (
              <div
                key={item.degree}
                className="glass-panel rounded-2xl border border-white/5 p-6 transition-colors duration-300 hover:border-primary/20"
              >
                <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3">
                  <GraduationCap className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-base font-bold text-foreground">{item.degree}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.school}</p>
                <p className="mt-4 font-mono text-xs text-primary">{item.meta}</p>
              </div>
            ))}
          </BlurFade>

          <BlurFade
            delay={0.14}
            className="relative overflow-hidden glass-panel rounded-2xl border border-white/5 p-6 md:p-8"
          >
            <ShineBorder shineColor={["#a78bfa", "#2dd4bf", "#8c5aff"]} borderWidth={1.5} duration={14} />
            <p className="mb-6 text-sm font-mono uppercase tracking-widest text-muted-foreground">
              Selected achievements
            </p>
            <div className="space-y-4">
              {ACHIEVEMENTS.map(({ icon: Icon, text }) => (
                <div key={text} className="flex gap-4">
                  <div className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              ))}
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
