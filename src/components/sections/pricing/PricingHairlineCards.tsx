import { useState } from "react";
import { Coffee, Sparkles, Utensils, Droplets, Cookie, Flame } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type MenuItem = {
  name: string;
  price: string;
  description?: string;
};

export type MenuCategory = {
  id: string;
  name: string;
  icon: typeof Coffee;
  items: MenuItem[];
};

const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "desserts",
    name: "Desserts",
    icon: Cookie,
    items: [
      {
        name: "The Classic Loaf",
        price: "QAR 33.00",
        description: "A classic extra virgin olive oil loaf cake, finished with citrus zest, rosemary, and maldon salt."
      },
      {
        name: "Coconut Cloud",
        price: "QAR 49.00",
        description: "A slice of creamy coconut layer cake, topped with milk chocolate sauce."
      },
      {
        name: "Chocolate Slice",
        price: "QAR 48.00",
        description: "Chocolate ganache on a crunchy biscuit base, finished with a glossy chocolate glaze."
      },
      {
        name: "Raspberry Float",
        price: "QAR 47.00",
        description: "Layered biscuit with raspberry sauce and light cream."
      },
      {
        name: "Overlook Tiramisu",
        price: "QAR 46.00",
        description: "A coffee lover's classic, done the overlook way."
      }
    ]
  },
  {
    id: "coffee",
    name: "Coffee",
    icon: Coffee,
    items: [
      { name: "Cortado", price: "QAR 23.00" },
      { name: "Espresso", price: "QAR 18.00" },
      { name: "Long Black / Americano", price: "QAR 17.00" },
      { name: "Spanish Latte", price: "QAR 25.00" },
      { name: "Flat White", price: "QAR 25.00" },
      { name: "Cappuccino", price: "QAR 25.00" },
      { name: "Macchiato", price: "QAR 21.00" },
      { name: "V60", price: "QAR 25.00" }
    ]
  },
  {
    id: "matcha-special",
    name: "Matcha & Special Drinks",
    icon: Sparkles,
    items: [
      { name: "Matcha", price: "QAR 28.00" },
      { name: "Collagen Matcha", price: "QAR 37.00" },
      { name: "Maple Cinnamon Matcha", price: "QAR 32.00" },
      { name: "Ice Macchiato", price: "QAR 21.00" },
      { name: "Raspberry V60", price: "QAR 28.00" },
      { name: "Hibiscus Iced Tea", price: "QAR 27.00" },
      { name: "Cherry Cinnamon Iced Tea", price: "QAR 23.00" },
      { name: "Hot Chocolate", price: "QAR 31.00" }
    ]
  },
  {
    id: "snacks",
    name: "Snacks",
    icon: Flame,
    items: [
      {
        name: "Crunchy Date",
        price: "QAR 17.00",
        description: "Dark chocolate dates & crunchy nuts."
      },
      {
        name: "Protien Ball",
        price: "QAR 11.00",
        description: "Almond, cocoa powder."
      }
    ]
  },
  {
    id: "savory",
    name: "Savory",
    icon: Utensils,
    items: [
      {
        name: "Turkey Crispy Crepe",
        price: "QAR 49.00",
        description: "A savory crêpe filled with turkey, gouda, pecorino cheese served on a house mushroom sauce. Top with a fried egg, top without a fried egg."
      },
      {
        name: "Golden Halloumi",
        price: "QAR 54.00",
        description: "Crispy halloumi paired with pesto and harissa eggplant, drizzled with smoked honey served on toasted bagel bread."
      },
      {
        name: "Egg & Cheddar",
        price: "QAR 42.00",
        description: "Scrambled eggs and cheddar cheese, served with labneh and chilli relish."
      },
      {
        name: "Mixed Cheese & Spicy Honey",
        price: "QAR 46.00",
        description: "A mix of feta and mozzarella, topped with spicy honey topped and sesame seeds."
      },
      {
        name: "Meat & Potatoes",
        price: "QAR 53.00",
        description: "Our blend of minced beef and roasted potatoes, topped with crispy onions and sour cream."
      },
      {
        name: "Granola Berry",
        price: "QAR 46.00",
        description: "Granola and nut-stuffed phyllo topped with greek yogurt, mixed berries, and finished with honey."
      }
    ]
  },
  {
    id: "water-juice",
    name: "Water & Juice",
    icon: Droplets,
    items: [
      { name: "Still Water", price: "QAR 11.00" },
      { name: "Sparkling Water", price: "QAR 13.00" },
      { name: "Fresh Orange Juice", price: "QAR 22.00" }
    ]
  }
];

type PricingHairlineCardsProps = {
  tag?: string;
  title?: string;
  titleMuted?: string;
  description?: string;
  className?: string;
};

const PricingHairlineCards = ({
  tag = "The Menu",
  title = "Crafted drinks",
  titleMuted = "and all-day plates.",
  description = "Explore our selection of specialty coffee, ceremonial matcha, savory dishes, and artisanal desserts.",
  className,
}: PricingHairlineCardsProps) => {
  const [activeTab, setActiveTab] = useState<string>("all");

  const filteredCategories = activeTab === "all"
    ? MENU_CATEGORIES
    : MENU_CATEGORIES.filter((cat) => cat.id === activeTab);

  return (
    <section id="menu-section" aria-label={tag || "Menu"} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col items-center text-center">
          {tag && (
            <div className="flex items-center gap-2">
              <div aria-hidden="true" className="h-1.5 w-3 rounded-full bg-accent" />
              <p className="text-[length:var(--text-label)] tracking-[var(--label-tracking)] uppercase text-accent font-medium">{tag}</p>
            </div>
          )}
          <TwoToneSweepTitle
            title={title}
            muted={titleMuted}
            className="mt-3 text-[length:var(--text-h1)] leading-[1.08] tracking-[var(--heading-tracking)] font-medium"
          />
          {description && (
            <p className="mt-4 max-w-[36rem] text-balance text-[length:var(--text-body-lg)] text-muted-foreground">
              {description}
            </p>
          )}

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 max-w-full overflow-x-auto pb-2 scrollbar-none">
            <button
              onClick={() => setActiveTab("all")}
              className={cn(
                "px-4 py-2 rounded-full text-[length:var(--text-small)] font-medium transition-all duration-200 cursor-pointer border",
                activeTab === "all"
                  ? "bg-accent/20 border-accent text-foreground shadow-sm shadow-accent/10"
                  : "bg-foreground/5 border-foreground/10 text-muted-foreground hover:text-foreground hover:border-foreground/20"
              )}
            >
              All Categories ({MENU_CATEGORIES.reduce((acc, cat) => acc + cat.items.length, 0)})
            </button>
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={cn(
                  "px-4 py-2 rounded-full text-[length:var(--text-small)] font-medium transition-all duration-200 cursor-pointer border flex items-center gap-1.5",
                  activeTab === cat.id
                    ? "bg-accent/20 border-accent text-foreground shadow-sm shadow-accent/10"
                    : "bg-foreground/5 border-foreground/10 text-muted-foreground hover:text-foreground hover:border-foreground/20"
                )}
              >
                <cat.icon className="size-3.5 text-accent" />
                <span>{cat.name}</span>
                <span className="text-[length:var(--text-label)] opacity-70">({cat.items.length})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Categories Grid */}
        <div className="mt-[clamp(2.5rem,4vw,3.5rem)] grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start">
          {filteredCategories.map((category, idx) => {
            const Icon = category.icon;
            return (
              <AppearOnScroll key={category.id} variant="fade" delay={idx * 0.05} className="w-full">
                <div className="kit-card p-6 lg:p-8 rounded-[var(--radius-card)] border border-foreground/10 bg-background/50 hover:border-accent/30 transition-all duration-300">
                  {/* Category Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-foreground/10 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-accent/10 text-accent border border-accent/20">
                        <Icon className="size-5" />
                      </div>
                      <h3 className="text-[length:var(--text-h2)] font-semibold text-foreground tracking-tight">
                        {category.name}
                      </h3>
                    </div>
                    <span className="text-[length:var(--text-label)] font-medium uppercase tracking-wider px-2.5 py-1 rounded-full bg-foreground/5 text-accent border border-foreground/10">
                      {category.items.length} {category.items.length === 1 ? "Item" : "Items"}
                    </span>
                  </div>

                  {/* Category Items */}
                  <div className="flex flex-col gap-5">
                    {category.items.map((item, itemIdx) => (
                      <div
                        key={item.name + itemIdx}
                        className="group rounded-xl p-3 -mx-3 transition-colors duration-200 hover:bg-foreground/[0.04] border border-transparent hover:border-foreground/5"
                      >
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="font-serif font-medium text-[length:var(--text-body-lg)] text-foreground group-hover:text-accent transition-colors duration-200 tracking-wide">
                            {item.name}
                          </span>
                          <div className="flex-1 border-b border-dotted border-foreground/20 mx-1 self-center h-px opacity-60 group-hover:opacity-100 transition-opacity" />
                          <span className="font-sans font-semibold text-[length:var(--text-body)] text-accent shrink-0">
                            {item.price}
                          </span>
                        </div>
                        {item.description && (
                          <p className="mt-1.5 text-[length:var(--text-small)] leading-relaxed text-muted-foreground/90 font-sans">
                            {item.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </AppearOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PricingHairlineCards;
