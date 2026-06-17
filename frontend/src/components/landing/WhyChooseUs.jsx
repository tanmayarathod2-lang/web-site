import { Compass, Sparkles, Leaf } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

const PILLARS = [
  {
    icon: Compass,
    title: "Quiet expertise",
    description:
      "Decades of fieldwork distilled into journeys led by naturalists, trackers and local custodians.",
  },
  {
    icon: Sparkles,
    title: "Considered luxury",
    description:
      "Hand-picked tented suites, private chefs and slow mornings — comfort that fades into the landscape.",
  },
  {
    icon: Leaf,
    title: "Travel that gives back",
    description:
      "A portion of every itinerary funds conservation partners protecting the wilderness you walk through.",
  },
];

export const WhyChooseUs = () => {
  const headerRef = useReveal();

  return (
    <section
      id="about"
      data-testid="features-section"
      className="py-24 md:py-32 bg-white border-y border-[color:var(--wild-border)]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div
          ref={headerRef}
          className="reveal max-w-3xl"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--wild-primary)] mb-5">
            Why Wildora
          </p>
          <h2
            data-testid="features-heading"
            className="font-display text-4xl md:text-5xl font-light text-[color:var(--wild-text)] leading-[1.05]"
          >
            A boutique house, built on
            <span className="italic"> patience </span>
            and the wild.
          </h2>
        </div>

        <div className="mt-16 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {PILLARS.map((pillar, idx) => (
            <Pillar key={pillar.title} {...pillar} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

const Pillar = ({ icon: Icon, title, description, index }) => {
  const ref = useReveal();
  return (
    <div
      ref={ref}
      data-testid={`feature-item-${index}`}
      className="reveal flex flex-col items-start gap-5"
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <div className="h-14 w-14 rounded-full bg-[color:var(--wild-sand)] flex items-center justify-center">
        <Icon
          className="text-[color:var(--wild-primary)]"
          size={24}
          strokeWidth={1.5}
        />
      </div>
      <div className="flex flex-col gap-3">
        <h3 className="font-display text-2xl font-light text-[color:var(--wild-text)]">
          {title}
        </h3>
        <p className="text-[color:var(--wild-muted)] leading-relaxed max-w-xs">
          {description}
        </p>
      </div>
    </div>
  );
};

export default WhyChooseUs;
