import HeroBadgeCentered from "@/components/sections/hero/HeroBadgeCentered";
import PricingHairlineCards from "@/components/sections/pricing/PricingHairlineCards";
import GalleryGlassScroll from "@/components/sections/gallery/GalleryGlassScroll";
import FeaturesStackedGlass from "@/components/sections/features/FeaturesStackedGlass";
import TestimonialLogoCarousel from "@/components/sections/testimonial/TestimonialLogoCarousel";
import StrandField from "@/components/kit/StrandField";
import LoaderStrandRing from "@/components/loaders/LoaderStrandRing";
import { Coffee, Droplets, Flame, Heart, Layers, MapPin, Moon, Sparkles, Star } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <StrandField />

      <LoaderStrandRing
        brand="overlook"
        introDelay={1.4}
      />

      <div id="hero" data-webild-section="HeroBadgeCentered" data-webild-section-id="HeroBadgeCentered-1" data-section="hero">
        <HeroBadgeCentered
          introDelay={1.4}
          badge={{
            label: "Gewan",
            text: "Now open daily from 7 AM",
            href: "#footer"
          }}
          title="YOUR FAVOURITE GEWAN ESCAPE"
          description="Experience specialty coffee, matcha, and all-day brunch in a moody, warm atmosphere."
          primaryButton={{
            text: "View menu",
            href: "#pricing"
          }}
          secondaryButton={{
            text: "Get directions",
            href: "#footer"
          }}
          images={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/small-business-items-serving-coffee_23-2149458023.jpg",
              imageAlt: "modern marble cafe counter"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/cup-coffee-wooden-table-caf_23-2147893065.jpg",
              imageAlt: "cup of coffee on wooden table"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/view-coffee-cup-with-pastel-colored-background_23-2151753024.jpg",
              imageAlt: "coffee being poured into a cup"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-coffee-filter_23-2148523009.jpg",
              imageAlt: "coffee brewing in a filter"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-cups-bottle-wooden-board_23-2149706070.jpg",
              imageAlt: "coffee cups on wooden board"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-image-professional-stainless-coffee-pot_613910-8830.jpg",
              imageAlt: "professional stainless coffee pot"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/wall-old-historic-tables-romantic_1203-6338.jpg",
              imageAlt: "wooden chairs and table"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/tables-chairs-restaurant-filtered-image-processed-vinta_1232-2708.jpg",
              imageAlt: "outdoor cafe tables and chairs"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingHairlineCards" data-webild-section-id="PricingHairlineCards-1" data-section="pricing">
        <PricingHairlineCards
          tag="The Menu"
          title="Crafted drinks"
          titleMuted="and all-day plates."
          primaryButton={{
            text: "Get Directions",
            href: "#footer"
          }}
          items={[
            {
              title: "Coffee Menu",
              price: "QAR 28 – 45",
              unit: "per drink",
              description: "V60 pour-over, Spanish Latte, and Salvadorian Cortado brewed fresh daily.",
              features: [
                "V60 pour-over bar",
                "Precision extraction",
                "Spanish Latte",
                "Salvadorian Cortado"
              ]
            },
            {
              title: "Matcha Bar",
              price: "QAR 32 – 50",
              unit: "per drink",
              description: "Collage Matcha, Raspberry Float, and complete ceremonial latte and tea service.",
              features: [
                "Artisan matcha whisking",
                "Collage Matcha float",
                "Raspberry Float",
                "Latte and tea service"
              ],
              featured: true,
              badge: "Signature Craft"
            },
            {
              title: "All-Day Brunch",
              price: "QAR 45 – 85",
              unit: "per plate",
              description: "Golden Halloumi Bagel, Coconut Sponge Cake, and decadent Molten Cake.",
              features: [
                "Golden Halloumi Bagel",
                "Coconut Sponge Cake",
                "Molten Chocolate Cake",
                "Served all day"
              ]
            }
          ]}
        />
      </div>

      <div id="product" data-webild-section="GalleryGlassScroll" data-webild-section-id="GalleryGlassScroll-1" data-section="product" data-scene>
        <GalleryGlassScroll
          tag="Inside Overlook"
          title="Textures of charcoal,"
          titleMuted="brass, and marble"
          items={[
            {
              icon: Coffee,
              title: "Pour-over bar",
              description: "V60 station with precision brewing and glass carafes.",
              imageSrc: "https://img.b2bpic.net/free-photo/coffee-machine-beans-assortment_23-2148551572.jpg",
              imageAlt: "Coffee machine and beans assortment"
            },
            {
              icon: Layers,
              title: "Marble espresso bar",
              description: "Deep charcoal marble counter framed by warm ambient lighting.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-attractive-woman-striped-trench-coat-happily-talking-cellphone-sitting-near-big-window-while-spending-time-modern-cafe_574295-4851.jpg",
              imageAlt: "Young attractive woman in striped trench coat happily talking on cellphone sitting near big window while spending time i"
            },
            {
              icon: Sparkles,
              title: "Matcha and latte craft",
              description: "Hand-whisked ceremonial matcha and specialty espresso beverages.",
              imageSrc: "https://img.b2bpic.net/free-photo/hot-green-tea-glass-with-cream-topped-with-green-tea-decorated-with-green-tea-powder_1150-23335.jpg",
              imageAlt: "Hot green tea in a glass with cream topped with green tea, decorated with green tea powder."
            },
            {
              icon: Moon,
              title: "Moody lounge seating",
              description: "Relaxed atmosphere designed for long afternoons and evening coffee.",
              imageSrc: "https://img.b2bpic.net/free-photo/diary-products-cheesecake-with-oreo-cookies_114579-2473.jpg",
              imageAlt: "Oreo cheesecake dessert"
            },
            {
              icon: Droplets,
              title: "Custom coffee service",
              description: "Freshly roasted single-origin espresso and slow pour-overs.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-ready-be-served-coffee-with-sugar_23-2148464004.jpg",
              imageAlt: "Close-up ready to be served coffee with sugar"
            },
            {
              icon: Flame,
              title: "All-day brunch tables",
              description: "Warm gathering space for artisanal dishes and fresh desserts.",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-cups-coffee-with-wooden-background_23-2148251665.jpg",
              imageAlt: "Top view cups of coffee with wooden background"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesStackedGlass" data-webild-section-id="FeaturesStackedGlass-1" data-section="services" data-scene>
        <FeaturesStackedGlass
          tag="The Experience"
          title="Crafted for slow mornings"
          titleMuted="and late evening pauses."
          items={[
            {
              title: "Specialty Pour-Over & Espresso",
              description: "Single-origin V60 pour-overs and precise espresso drinks prepared on our sleek marble bar counter.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-equipment-coffee-shop_23-2148366525.jpg",
              imageAlt: "Close-up equipment for coffee shop",
              button: {
                text: "View menu",
                href: "#pricing"
              }
            },
            {
              title: "Ceremonial Matcha & Teas",
              description: "Whisked premium ceremonial grade matcha, signature collage matcha floats, and refreshing herbal tea infusions.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-bamboo-whisk-plate-with-copy-space_23-2148378854.jpg",
              imageAlt: "Close-up of bamboo whisk on plate with copy space",
              button: {
                text: "Explore drinks",
                href: "#pricing"
              }
            },
            {
              title: "All-Day Gewan Brunch",
              description: "Artisanal golden halloumi bagels and delicate desserts served from morning to midnight with door valet service.",
              imageSrc: "https://img.b2bpic.net/free-photo/small-business-items-serving-coffee_23-2149458023.jpg",
              imageAlt: "artisanal halloumi bagel brunch plate",
              button: {
                text: "Visit us",
                href: "#footer"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialLogoCarousel" data-webild-section-id="TestimonialLogoCarousel-1" data-section="testimonial">
        <TestimonialLogoCarousel
          tag="Community"
          title="What Guests Say"
          titleMuted="at Overlook"
          secondaryButton={{
            text: "Get Directions",
            href: "#footer"
          }}
          testimonials={[
            {
              quote: "Overlook has become my daily morning ritual. The V60 pour-over and the serene Gewan atmosphere are unmatched in Doha.",
              name: "Gewan Resident",
              role: "Specialty Coffee Guest",
              company: "Gewan Island",
              icon: Coffee
            },
            {
              quote: "The ceremonial matcha and golden halloumi bagel are incredible. Perfect moody lighting for work or relaxing.",
              name: "Local Guest",
              role: "Regular Customer",
              company: "Doha Local",
              icon: Star
            },
            {
              quote: "Stunning aesthetic with the charcoal marble bar and warm ambient glow. A true luxury escape on Gewan Island.",
              name: "Doha Visitor",
              role: "Coffee & Brunch Guest",
              company: "Pearl Qatar",
              icon: Heart
            },
            {
              quote: "Hands down the best iced matcha float in Qatar. The valet service makes popping in so seamless.",
              name: "Matcha Fan",
              role: "Matcha Enthusiast",
              company: "Gewan Island",
              icon: MapPin
            }
          ]}
          labels={{
            previous: "Previous",
            next: "Next"
          }}
        />
      </div>
    </>
  );
}
