import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotionPreference();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Simple active section detection
      const sections = NAV_ITEMS.map((item) => item.href.substring(1));
      let current = "";

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && window.scrollY >= element.offsetTop - 200) {
          current = section;
        }
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const element = document.getElementById(targetId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: shouldReduceMotion ? "instant" : "smooth",
      });
    }
  };

  return (
    <motion.header
      initial={{ y: shouldReduceMotion ? 0 : -100 }}
      animate={{ y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.8,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={cn(
        "fixed top-0 inset-x-0 z-40 border-b border-foreground/15 dark:border-white/20 bg-background/80 px-4 py-3 backdrop-blur-md sm:px-6 transition-all duration-300",
        scrolled
          ? "md:border-b md:border-foreground/15 md:bg-background/80 md:px-0 md:py-3 md:backdrop-blur-md md:shadow-lg md:shadow-black/20"
          : "md:border-b-0 md:bg-transparent md:px-0 md:py-6 md:backdrop-blur-none",
      )}
    >
      <div className="container mx-auto max-w-6xl flex items-center justify-between md:px-6 md:justify-center">
        <a
          href="#about"
          onClick={(e) => handleClick(e, "#about")}
          className="md:hidden overflow-hidden rounded-full border border-foreground/15 dark:border-white/20 bg-background/80 p-0.5 transition-transform duration-300 hover:scale-105"
        >
          <img
            src="/profile-photo.jpg"
            alt="Deepak Verma"
            className="h-10 w-10 rounded-full object-cover object-top"
          />
        </a>

        <nav
          className={cn(
            "hidden items-center gap-1 rounded-full border px-4 transition-all duration-300 md:flex",
            scrolled
              ? "border-transparent bg-transparent py-1 shadow-none"
              : "border-foreground/10 dark:border-white/12 bg-background/80 py-2 backdrop-blur-md shadow-sm shadow-black/10",
          )}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href.substring(1);

            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleClick(e, item.href)}
                className="relative px-4 py-2 text-sm font-medium tracking-wide transition-colors"
              >
                <span
                  className={cn(
                    "relative z-10 transition-colors duration-300",
                    isActive
                      ? "text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                </span>

                {isActive && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-primary/90 rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="h-11 w-11 rounded-full border-foreground/15 dark:border-white/20 bg-background/80 text-foreground hover:border-primary/40 hover:bg-primary/10 md:hidden"
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Open navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent
            side="top"
            className="border-x-0 border-t-0 border-b border-foreground/15 dark:border-white/20 bg-background/80 px-5 pb-8 pt-14 text-foreground backdrop-blur-xl"
          >
            <SheetHeader className="sr-only">
              <SheetTitle>Navigation</SheetTitle>
              <SheetDescription>
                Jump to a section of the portfolio.
              </SheetDescription>
            </SheetHeader>

            <nav className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href.substring(1);

                return (
                  <SheetClose asChild key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        handleClick(e, item.href);
                        setMenuOpen(false);
                      }}
                      className={cn(
                        "rounded-2xl border px-4 py-4 text-base font-medium transition-all duration-300",
                        isActive
                          ? "border-primary/45 bg-primary/15 text-foreground"
                          : "border-foreground/10 dark:border-white/10 bg-background/80 text-foreground/85 hover:border-primary/35 hover:text-foreground",
                      )}
                    >
                      {item.label}
                    </a>
                  </SheetClose>
                );
              })}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </motion.header>
  );
}
