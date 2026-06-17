import { ArrowRight } from "lucide-react";
import { heroImage } from "@/data/experiences";

export const Hero = () => {
  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative h-[92vh] min-h-[640px] w-full overflow-hidden"
    >
      <img
        src={heroImage}
        alt="Luxury safari tent beneath a twilight sky"
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-black/45" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/55 to-transparent" />

      <div className="relative z-10 h-full flex items-end md:items-center">
        <div className="max-w-7xl mx-auto w-full px-6 md:px-12 pb-20 md:pb-0">
          <div className="max-w-3xl">
            <p
              data-testid="hero-eyebrow"
              className="text-white/80 tracking-[0.3em] text-xs uppercase mb-6"
            >
              Est. 2014 — Curated Wilderness
            </p>
            <h1
              data-testid="hero-heading"
              className="font-display text-white font-light text-5xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight"
            >
              Discover the wild
              <br />
              <span className="italic font-extralight text-[color:var(--wild-sand)]">
                in pure elegance.
              </span>
            </h1>
            <p
              data-testid="hero-subheading"
              className="mt-7 text-white/85 text-base md:text-lg max-w-xl font-light leading-relaxed"
            >
              Privately guided journeys into the world&apos;s most untouched
              landscapes — designed for travellers who measure luxury in
              silence, stars, and rare encounters.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#experiences"
                data-testid="hero-cta"
                className="group inline-flex items-center gap-3 bg-[color:var(--wild-primary)] hover:bg-[color:var(--wild-primary-hover)] text-white px-7 py-4 rounded-full text-sm tracking-wide transition-colors duration-300"
              >
                Explore experiences
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
              <a
                href="#about"
                data-testid="hero-secondary"
                className="inline-flex items-center gap-2 text-white/90 hover:text-white text-sm tracking-wide px-2 py-4 border-b border-white/40 hover:border-white transition-colors"
              >
                Our philosophy
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
