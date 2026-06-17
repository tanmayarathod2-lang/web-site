import { ArrowUpRight } from "lucide-react";
import { experiences } from "@/data/experiences";
import { useReveal } from "@/hooks/useReveal";

export const FeaturedExperiences = () => {
  const ref = useReveal();

  return (
    <section
      id="experiences"
      data-testid="experience-section"
      className="py-24 md:py-32 bg-[color:var(--wild-bg)]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div
          ref={ref}
          className="reveal flex flex-col md:flex-row md:items-end md:justify-between gap-8"
        >
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--wild-primary)] mb-5">
              Signature Journeys
            </p>
            <h2
              data-testid="experience-heading"
              className="font-display text-4xl md:text-5xl font-light text-[color:var(--wild-text)] leading-[1.05]"
            >
              A handful of journeys.
              <br />
              Endlessly unrepeatable.
            </h2>
          </div>
          <p className="text-[color:var(--wild-muted)] max-w-sm leading-relaxed">
            Each itinerary is privately crafted with naturalists,
            conservationists, and the rarest stewards of the wild.
          </p>
        </div>

        <div
          data-testid="experience-grid"
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10"
        >
          {experiences.map((exp, idx) => (
            <ExperienceCard key={exp.id} experience={exp} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ExperienceCard = ({ experience, index }) => {
  const ref = useReveal();
  return (
    <article
      ref={ref}
      data-testid={`experience-card-${index}`}
      className="reveal group flex flex-col gap-6 cursor-pointer"
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <div className="overflow-hidden rounded-sm aspect-[4/5] relative w-full bg-[color:var(--wild-sand)]">
        <img
          src={experience.image}
          alt={experience.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
        />
        <span className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.25em] text-white/95 bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full">
          {experience.duration}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-xs uppercase tracking-[0.25em] text-[color:var(--wild-muted)]">
          {experience.location}
        </p>
        <h3 className="font-display text-2xl md:text-[28px] font-light text-[color:var(--wild-text)] leading-snug">
          {experience.title}
        </h3>
        <p className="text-[color:var(--wild-muted)] leading-relaxed line-clamp-2 max-w-sm">
          {experience.description}
        </p>
        <a
          href="#contact"
          data-testid={`experience-explore-${index}`}
          className="mt-3 inline-flex items-center gap-2 text-[color:var(--wild-primary)] hover:text-[color:var(--wild-primary-hover)] text-sm tracking-wide group/link"
        >
          <span className="relative">
            Explore journey
            <span className="absolute left-0 -bottom-0.5 h-px w-full bg-current scale-x-0 origin-left group-hover/link:scale-x-100 transition-transform duration-500" />
          </span>
          <ArrowUpRight
            size={16}
            className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
          />
        </a>
      </div>
    </article>
  );
};

export default FeaturedExperiences;
