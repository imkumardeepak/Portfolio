import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { BorderBeam } from "@/components/ui/border-beam";
import { Confetti, type ConfettiRef } from "@/components/ui/confetti";
import { Input } from "@/components/ui/input";
import { MagicCard } from "@/components/ui/magic-card";
import { Meteors } from "@/components/ui/meteors";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Send, Loader2, Mail, Phone, Github, Linkedin } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const CONTACT_INFO = [
  { icon: Mail, label: "Email", value: "amikumardeepak@gmail.com", href: "mailto:amikumardeepak@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91 8409671140", href: "tel:+918409671140" },
  { icon: Github, label: "GitHub", value: "github.com/imkumardeepak", href: "https://github.com/imkumardeepak" },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/amikumardeepak", href: "https://www.linkedin.com/in/amikumardeepak/" },
];

const AVAILABILITY = "Open to relocation anywhere in India | Remote / Hybrid / On-site";
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

export function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const confettiRef = useRef<ConfettiRef>(null);
  const submitBtnRef = useRef<HTMLButtonElement | HTMLAnchorElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (!WEB3FORMS_ACCESS_KEY) {
      setIsSubmitting(false);
      toast({
        title: "Message not sent",
        description: "Contact form is missing the Web3Forms access key.",
        variant: "destructive",
      });
      return;
    }

    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
    formData.append("subject", "New portfolio contact message");
    formData.append("from_name", "Deepak Verma Portfolio");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = (await response.json()) as { success?: boolean; message?: string };

      if (!response.ok || !data.success) {
        throw new Error(data.message ?? "Unable to submit the contact form.");
      }

      toast({
        title: "Message sent!",
        description: "Thanks for reaching out. Deepak will get back to you soon.",
      });
      const btnRect = submitBtnRef.current?.getBoundingClientRect();
      const origin = btnRect
        ? {
            x: (btnRect.left + btnRect.width / 2) / window.innerWidth,
            y: (btnRect.top + btnRect.height / 2) / window.innerHeight,
          }
        : { x: 0.5, y: 0.7 };
      void confettiRef.current?.fire({
        particleCount: 85,
        spread: 75,
        startVelocity: 40,
        origin,
        colors: ["#a78bfa", "#2dd4bf", "#34d399", "#c4b5fd", "#f472b6"],
      });
      form.reset();
    } catch {
      toast({
        title: "Message not sent",
        description: "Please try again or email Deepak directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 md:py-28 px-6 relative">
      <Confetti ref={confettiRef} manualstart className="fixed inset-0 z-50 size-full" />
      <div className="pointer-events-none absolute inset-x-0 top-8 h-[360px] overflow-hidden" aria-hidden="true">
        <Meteors
          number={6}
          className="opacity-40 [mask-image:linear-gradient(to_bottom,white_40%,transparent)]"
        />
      </div>
      <div className="container mx-auto max-w-6xl relative z-10">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let's build something together."
          description="I'm open to senior .NET, full-stack, industrial automation, and enterprise application roles. Drop a message and I'll get back to you as soon as possible."
          actions={
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-4 py-2 text-xs font-mono text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
              {AVAILABILITY}
            </p>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.35fr] gap-8 lg:gap-10 items-stretch">
          {/* Contact info panel */}
          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
            className="flex flex-col justify-between gap-4"
          >
            <div className="space-y-3.5">
              <p className="text-xs font-mono text-muted-foreground tracking-widest uppercase">
                Contact Details
              </p>
              {CONTACT_INFO.map(({ icon: Icon, label, value, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  whileHover={shouldReduceMotion ? {} : { x: 4, transition: { duration: 0.2 } }}
                >
                  <MagicCard
                    className="border-white/8 hover:border-primary/30 transition-colors"
                    contentClassName="flex items-center gap-4 p-4"
                  >
                    <div className="p-2.5 rounded-xl bg-primary/10 transition-colors duration-300 flex-shrink-0">
                      <Icon className="w-4 h-4 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">{label}</p>
                      <p className="text-sm font-medium text-foreground truncate">
                        {value}
                      </p>
                    </div>
                  </MagicCard>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Form inside MagicCard */}
          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.15, ease: EASE }}
            className="h-full"
          >
            <MagicCard className="relative h-full border-white/10 shadow-xl" contentClassName="p-6 sm:p-8">
              <BorderBeam duration={14} size={160} />
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-foreground">Name</label>
                    <Input
                      id="name"
                      name="name"
                      required
                      placeholder="Your name"
                      className="bg-background/60 border-white/10 focus-visible:ring-primary"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-foreground">Email</label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="your@email.com"
                      className="bg-background/60 border-white/10 focus-visible:ring-primary"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-foreground">Message</label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    placeholder="Hello Deepak, I'd like to discuss..."
                    className="min-h-[150px] bg-background/60 border-white/10 focus-visible:ring-primary resize-y"
                  />
                </div>

                <ShimmerButton
                  ref={submitBtnRef}
                  type="submit"
                  disabled={isSubmitting}
                  borderRadius="0.75rem"
                  className="min-h-[44px] w-full py-3.5 text-sm font-medium shadow-lg shadow-primary/20 hover:shadow-primary/35 transition-shadow duration-300"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  {isSubmitting ? "Sending..." : "Send Message"}
                </ShimmerButton>
              </form>
            </MagicCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
