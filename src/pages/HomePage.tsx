import HeroBadgeCentered from "@/components/sections/hero/HeroBadgeCentered";
import PricingHairlineCards from "@/components/sections/pricing/PricingHairlineCards";
import TeamHairlineCards from "@/components/sections/team/TeamHairlineCards";
import GalleryGlassScroll from "@/components/sections/gallery/GalleryGlassScroll";
import FeaturesStackedGlass from "@/components/sections/features/FeaturesStackedGlass";
import TestimonialLogoCarousel from "@/components/sections/testimonial/TestimonialLogoCarousel";
import ContactFormGlassPhoto from "@/components/sections/contact/ContactFormGlassPhoto";
import StrandField from "@/components/kit/StrandField";
import LoaderStrandRing from "@/components/loaders/LoaderStrandRing";
import { Coffee, Droplets, Flame, Heart, Layers, MapPin, Moon, Sparkles, Star } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <StrandField

      />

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
            href: "#contact"
          }}
          title="YOUR FAVOURITE GEWAN ESCAPE"
          description="Experience specialty coffee, matcha, and all-day brunch in a moody, warm atmosphere."
          primaryButton={{
            text: "View menu",
            href: "#pricing"
          }}
          secondaryButton={{
            text: "Get directions",
            href: "#contact"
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
            href: "#contact"
          }}
          items={[
            {
              title: "Coffee Menu",
              price: "[price]",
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
              price: "[price]",
              unit: "per drink",
              description: "Collage Matcha, Raspberry Float, and complete latte and tea service.",
              features: [
                "Artisan matcha whisking",
                "Collage Matcha",
                "Raspberry Float",
                "Latte and tea service"
              ]
            },
            {
              title: "All-Day Brunch",
              price: "[price]",
              unit: "per item",
              description: "Golden Halloumi Bagel, Coconut Sponge Cake, and decadent Molten Cake.",
              features: [
                "Golden Halloumi Bagel",
                "Coconut Sponge Cake",
                "Molten Cake",
                "Served all day"
              ]
            }
          ]}
        />
      </div>

      <div id="team" data-webild-section="TeamHairlineCards" data-webild-section-id="TeamHairlineCards-1" data-section="team">
        <TeamHairlineCards
          tag="Barista Artisans"
          title="Crafting your escape"
          titleMuted="every single morning."
          items={[
            {
              name: "Natalie Hughes",
              role: "Head Barista",
              status: "Gewan Bar",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-businesswoman-having-coffee_23-2148452689.jpg",
              imageAlt: "Portrait of young businesswoman having coffee"
            },
            {
              name: "Ryan Webb",
              role: "Pour-Over Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/making-coffee-with-friends_23-2152025154.jpg",
              imageAlt: "Making coffee with friends"
            },
            {
              name: "Grace Okafor",
              role: "Matcha & Beverage Artisan",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-sitting-offering-coffee_114579-58677.jpg",
              imageAlt: "A woman sitting and offering coffee"
            },
            {
              name: "Daniel Morales",
              role: "Executive Pastry Chef",
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-freelancer-man-with-stylish-beard-hair-dressed-black-suit-sitting-cafe-with-open-laptop-holds-cup-coffee-looking-camera_613910-5556.jpg",
              imageAlt: "Handsome freelancer man with stylish beard and hair dressed in a black suit sitting at a cafe with an open laptop and holds a cup of coffee, looking at a camera."
            },
            {
              name: "Holly Murphy",
              role: "All-Day Brunch Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-sitting-cafe-drinking-coffee-cup_291650-1662.jpg",
              imageAlt: "woman sitting in a cafe drinking a coffee cup"
            },
            {
              name: "Andre Brooks",
              role: "Guest Experience Manager",
              status: "Doha",
              imageSrc: "https://img.b2bpic.net/free-photo/man-calling-smartphone-couch-christmas_23-2147724624.jpg",
              imageAlt: "Man calling on smartphone on couch at christmas"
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
              imageSrc: "https://img.b2bpic.net/free-photo/male-barista-brewing-coffee-alternative-method-pour_176420-14719.jpg",
              imageAlt: "Male barista brewing coffee. Alternative method pour over."
            },
            {
              icon: Layers,
              title: "Marble espresso bar",
              description: "Deep charcoal marble counter framed by warm ambient lighting.",
              imageSrc: "https://img.b2bpic.net/free-photo/craftswoman-working-workshop_107420-65198.jpg",
              imageAlt: "Craftswoman working in workshop"
            },
            {
              icon: Sparkles,
              title: "Matcha and latte craft",
              description: "Hand-whisked ceremonial matcha and specialty espresso beverages.",
              imageSrc: "https://img.b2bpic.net/free-photo/female-barista-holding-decorated-coffee-glass_23-2148824461.jpg",
              imageAlt: "Female barista holding decorated coffee glass"
            },
            {
              icon: Moon,
              title: "Moody lounge seating",
              description: "Relaxed atmosphere designed for long afternoons and evening coffee.",
              imageSrc: "https://img.b2bpic.net/free-photo/diary-products-cheesecake-with-oreo-cookies_114579-2473.jpg",
              imageAlt: "Diary products, cheesecake with oreo cookies"
            },
            {
              icon: Droplets,
              title: "Custom coffee service",
              description: "Freshly roasted single-origin espresso and slow pour-overs.",
              imageSrc: "https://img.b2bpic.net/free-photo/male-barista-brewing-coffee-alternative-method-pour_176420-14720.jpg",
              imageAlt: "Male barista brewing coffee. Alternative method pour over."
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
              imageSrc: "https://img.b2bpic.net/free-photo/caucasian-woman-kitchen-makes-chia-puddings-with-mango-jam-desert-made-almond-milk-chia-seeds-cocoa-mango-jam-granola_343596-1005.jpg",
              imageAlt: "Caucasian woman in kitchen makes chia puddings with mango jam. Desert made of almond milk, chia seeds, cocoa, mango jam and granola.",
              button: {
                text: "Explore drinks",
                href: "#pricing"
              }
            },
            {
              title: "All-Day Gewan Brunch",
              description: "Artisanal golden halloumi bagels and delicate desserts served from morning to midnight with door valet service.",
              imageSrc: "https://img.b2bpic.net/free-photo/waitress-serving-muffin-plate-counter_107420-12321.jpg",
              imageAlt: "Waitress serving muffin in a plate at counter",
              button: {
                text: "Visit us",
                href: "#contact"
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
            href: "#contact"
          }}
          testimonials={[
            {
              quote: "[Real review here]",
              name: "Andre Brooks",
              role: "Gewan Resident",
              company: "Gewan Island",
              icon: Coffee
            },
            {
              quote: "[Real review here]",
              name: "Holly Murphy",
              role: "Regular Customer",
              company: "Doha Local",
              icon: Star
            },
            {
              quote: "[Real review here]",
              name: "Daniel Morales",
              role: "Doha Visitor",
              company: "Pearl Qatar",
              icon: Heart
            },
            {
              quote: "[Real review here]",
              name: "Grace Okafor",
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

      <div id="contact" data-webild-section="ContactFormGlassPhoto" data-webild-section-id="ContactFormGlassPhoto-1" data-section="contact">
        <ContactFormGlassPhoto
          title="Plan Your Gewan Visit,"
          titleMuted="or send us an inquiry."
          labels={{
            firstName: "First name",
            lastName: "Last name",
            email: "Email address",
            company: "Party size",
            message: "Your request"
          }}
          placeholders={{
            firstName: "First name",
            lastName: "Last name",
            email: "hello@overlook.qa",
            company: "e.g. 4 guests",
            message: "Tell us about your visit or event request."
          }}
          primaryButton={{
            text: "Send Inquiry"
          }}
          note="Open daily 7 AM to 12 AM on Gewan Island. Valet at door."
          successText="Thank you. We will confirm your details shortly."
          imageSrc="https://img.b2bpic.net/free-photo/full-shot-friends-kitchen_23-2148965329.jpg"
          imageAlt="Full shot friends in kitchen"
          sendingText="Sending..."
          errorText="Not sent, please try again"
        />
      </div>
    </>
  );
}
