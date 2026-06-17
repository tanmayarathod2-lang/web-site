import { Instagram, Twitter, Facebook, Mail, ArrowRight } from "lucide-react";

const SOCIALS = [
  { Icon: Instagram, href: "#", label: "Instagram", id: "instagram" },
  { Icon: Twitter, href: "#", label: "Twitter", id: "twitter" },
  { Icon: Facebook, href: "#", label: "Facebook", id: "facebook" },
];

export const Footer = () => {
  return (
    <footer
      id="contact"
      data-testid="footer-section"
      className="bg-white border-t border-[color:var(--wild-border)]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
          <div className="md:col-span-7">
            <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--wild-primary)] mb-5">
              Begin a conversation
            </p>
            <h3 className="font-display text-3xl md:text-5xl font-light text-[color:var(--wild-text)] leading-[1.05] max-w-xl">
              The wild rewards
              <br />
              the unhurried.
            </h3>
            <a
              href="mailto:hello@wildora.co"
              data-testid="footer-email"
              className="mt-8 inline-flex items-center gap-3 text-[color:var(--wild-text)] hover:text-[color:var(--wild-primary)] transition-colors"
            >
              <Mail size={18} strokeWidth={1.5} />
              <span className="font-display text-xl md:text-2xl">
                hello@wildora.co
              </span>
              <ArrowRight size={16} className="opacity-60" />
            </a>
          </div>

          <div className="md:col-span-5 grid grid-cols-2 gap-10 md:gap-8 content-start">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[color:var(--wild-muted)] mb-4">
                Atelier
              </p>
              <ul className="space-y-2 text-[color:var(--wild-text)]">
                <li>
                  <a href="#experiences" className="hover:text-[color:var(--wild-primary)] transition-colors">
                    Experiences
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[color:var(--wild-primary)] transition-colors">
                    Philosophy
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[color:var(--wild-primary)] transition-colors">
                    Private enquiries
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[color:var(--wild-muted)] mb-4">
                Visit
              </p>
              <address className="not-italic text-[color:var(--wild-text)] leading-relaxed">
                14 Linden Mews
                <br />
                London, W2 4HD
              </address>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-[color:var(--wild-border)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <p
            data-testid="footer-copyright"
            className="text-sm text-[color:var(--wild-muted)]"
          >
            © {new Date().getFullYear()} Wildora Atelier. All journeys
            privately crafted.
          </p>
          <div
            data-testid="footer-social"
            className="flex items-center gap-2"
          >
            {SOCIALS.map(({ Icon, href, label, id }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                data-testid={`footer-social-${id}`}
                className="h-10 w-10 inline-flex items-center justify-center rounded-full border border-[color:var(--wild-border)] text-[color:var(--wild-text)] hover:bg-[color:var(--wild-primary)] hover:text-white hover:border-[color:var(--wild-primary)] transition-colors duration-300"
              >
                <Icon size={16} strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
