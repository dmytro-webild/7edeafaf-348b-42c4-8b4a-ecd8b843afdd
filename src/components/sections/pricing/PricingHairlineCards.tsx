import { Check } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type Plan = {
  title: string;
  price: string;
  unit?: string;
  description?: string;
  features?: string[];
  featured?: boolean;
  badge?: string;
};

type PricingHairlineCardsProps = {
  tag?: string;
  title?: string;
  titleMuted?: string;
  description?: string;
  items?: Plan[];
  primaryButton?: { text: string; href: string };
  className?: string;
};

const DEFAULT_ITEMS: Plan[] = [
  {
    title: "Starter",
    price: "€900",
    unit: "per month",
    description: "For small teams with one process to hand over.",
    features: ["One workflow built and run", "Up to 2,000 runs a month", "Core app connections", "Weekly run report", "Email support"],
  },
  {
    title: "Growth",
    price: "€2,400",
    unit: "per month",
    description: "For teams with work spread across many tools.",
    features: ["Up to five workflows", "Unlimited runs", "Custom app connections", "Approvals and branching", "A named engineer"],
    featured: true,
    badge: "Popular",
  },
  {
    title: "Scale",
    price: "€5,800",
    unit: "per month",
    description: "For companies running operations on automation.",
    features: ["Everything in Growth", "New workflows every month", "Shared team workspace", "Role based access", "Same day support"],
  },
];

const PricingHairlineCards = ({
  tag = "Pricing",
  title = "Start small,",
  titleMuted = "grow when ready.",
  description,
  items = DEFAULT_ITEMS,
  primaryButton = { text: "Book a call", href: "#contact" },
  className,
}: PricingHairlineCardsProps) => (
  <section aria-label={tag || "Pricing"} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
    <div className="mx-auto w-[var(--container)]">
      <div className="flex flex-col items-center text-center">
        {tag && (
          <div className="flex items-center gap-2">
            <div aria-hidden="true" className="h-1.5 w-3 rounded-full bg-accent" />
            <p className="text-[length:var(--text-label)] tracking-[var(--label-tracking)] uppercase text-accent">{tag}</p>
          </div>
        )}
        <TwoToneSweepTitle title={title} muted={titleMuted} className="mt-3 text-[length:var(--text-h1)] leading-[1.08] tracking-[var(--heading-tracking)] font-medium" />
        {description && <p className="mt-4 max-w-[34rem] text-balance text-[length:var(--text-body-lg)] text-muted-foreground">{description}</p>}
      </div>
      <div className="mt-[clamp(2.5rem,4vw,4rem)] grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
        {items.map((plan, i) => (
          <AppearOnScroll key={plan.title + i} variant="fade" delay={i * 0.08} className="h-full">
            <div
              className={cn(
                "kit-card flex h-full flex-col justify-between p-6 lg:p-8 rounded-[var(--radius-card)] transition-all duration-300 relative",
                plan.featured
                  ? "border border-accent/40 bg-foreground/[0.03] shadow-md shadow-accent/5"
                  : "border border-foreground/10 bg-background/50"
              )}
            >
              <div className="flex flex-col gap-4">
                {plan.featured && (
                  <div className="self-start rounded-full bg-accent/15 px-3 py-1 text-[length:var(--text-small)] font-medium text-accent">
                    {plan.badge || "Featured"}
                  </div>
                )}
                <h3 className="text-[length:var(--text-h3)] font-medium text-foreground">{plan.title}</h3>
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <p className="text-[length:var(--text-h1)] font-bold leading-none tracking-[var(--heading-tracking)] text-foreground">{plan.price}</p>
                  {plan.unit && <p className="text-[length:var(--text-small)] text-muted-foreground">{plan.unit}</p>}
                </div>
                {plan.description && (
                  <p className="text-[length:var(--text-body)] leading-relaxed text-muted-foreground">
                    {plan.description}
                  </p>
                )}
                {plan.features && plan.features.length > 0 && (
                  <div className="mt-2 flex flex-col gap-2.5">
                    <div aria-hidden="true" className="h-px w-full bg-foreground/10 my-1" />
                    <ul className="flex flex-col gap-2.5">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2.5">
                          <Check aria-hidden="true" className="size-4 shrink-0 text-accent" strokeWidth={2} />
                          <p className="text-[length:var(--text-body)] text-muted-foreground">{feature}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="mt-8 pt-2">
                <a
                  href={primaryButton.href}
                  className={cn(
                    "inline-flex h-11 w-full items-center justify-center rounded-[var(--radius-button)] text-[length:var(--text-small)] font-medium transition-colors",
                    plan.featured ? "btn-primary" : "btn-secondary"
                  )}
                >
                  {primaryButton.text}
                </a>
              </div>
            </div>
          </AppearOnScroll>
        ))}
      </div>
    </div>
  </section>
);

export default PricingHairlineCards;
