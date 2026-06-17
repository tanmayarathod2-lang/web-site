import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Experiences", href: "#experiences" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const base =
    "fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-out";
  const surface = scrolled
    ? "bg-white/85 backdrop-blur-md border-b border-[color:var(--wild-border)]"
    : "bg-transparent";
  const text = scrolled ? "text-[color:var(--wild-text)]" : "text-white";

  return (
    <header
      data-testid="nav-container"
      className={`${base} ${surface} ${text}`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-16 md:h-20">
        <a
          href="#top"
          data-testid="nav-logo"
          className="flex items-center gap-2 group"
        >
          <span
            className={`h-2.5 w-2.5 rounded-full transition-colors duration-300 ${
              scrolled ? "bg-[color:var(--wild-primary)]" : "bg-white"
            }`}
          />
          <span className="font-display text-xl md:text-2xl tracking-tight">
            Wildora
          </span>
        </a>

        <nav
          data-testid="nav-links"
          className="hidden md:flex items-center gap-10"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              data-testid={`nav-link-${link.label.toLowerCase()}`}
              href={link.href}
              className="text-sm tracking-wide opacity-90 hover:opacity-100 relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            data-testid="nav-cta"
            className="text-sm tracking-wide px-5 py-2.5 rounded-full border border-current/40 hover:bg-[color:var(--wild-primary)] hover:text-white hover:border-[color:var(--wild-primary)] transition-colors duration-300"
          >
            Plan a journey
          </a>
        </nav>

        <button
          type="button"
          aria-label="Toggle navigation"
          data-testid="nav-mobile-toggle"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 -mr-2"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile sheet */}
      {open && (
        <div
          data-testid="nav-mobile-panel"
          className="md:hidden bg-white border-t border-[color:var(--wild-border)] text-[color:var(--wild-text)]"
        >
          <div className="px-6 py-6 flex flex-col gap-5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                data-testid={`nav-mobile-link-${link.label.toLowerCase()}`}
                className="text-base"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              data-testid="nav-mobile-cta"
              className="inline-flex w-fit text-sm px-5 py-2.5 rounded-full bg-[color:var(--wild-primary)] text-white"
            >
              Plan a journey
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
