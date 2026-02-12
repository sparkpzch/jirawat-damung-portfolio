import { navLinks } from "../data/portfolio-data";
import { SmoothScrollLink } from "./smooth-scroll-link";
import { DarkModeToggle } from "./dark-mode-toggle";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-border bg-background/80 px-6 py-4 backdrop-blur-md lg:px-20">
      <SmoothScrollLink
        targetId="top"
        className="text-xl font-semibold tracking-tight text-foreground"
      >
        Jirawat Damung
      </SmoothScrollLink>
      <div className="hidden items-center gap-8 md:flex">
        {navLinks.map((link) => (
          <SmoothScrollLink
            key={link.targetId}
            targetId={link.targetId}
            className="text-base font-medium text-foreground/80 transition-colors hover:text-foreground"
          >
            {link.label}
          </SmoothScrollLink>
        ))}
        <DarkModeToggle />
      </div>
    </nav>
  );
}
