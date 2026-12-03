import { Outlet } from "react-router-dom";
import NavbarHairline from "@/components/navbars/NavbarHairline";
import FooterQuietColumns from "@/components/sections/footer/FooterQuietColumns";
import { Coffee } from "lucide-react";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="glass" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHairline
          brand="overlook | أوفرلوك"
          logoIcon={Coffee}
          navItems={[
            {
              name: "Menu",
              href: "#pricing"
            },
            {
              name: "Gallery",
              href: "#product"
            },
            {
              name: "Experience",
              href: "#services"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            }
          ]}
          primaryButton={{
            text: "Get Directions",
            href: "#footer"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="glass" data-pattern="none">
        <Outlet />
      </main>
      <footer id="footer" data-webild-section="Footer" data-section="footer">
        <FooterQuietColumns
          brand="overlook"
          brandIcon={Coffee}
          description="Your favourite Gewan escape. Specialty coffee, premium matcha, and all-day brunch in a warm, moody atmosphere on Gewan Island, Doha."
          columns={[
            {
              title: "Visit Us",
              items: [
                {
                  label: "Building 8 Zone, 66 St 301, Gewan Island, Doha",
                  href: "#footer"
                },
                {
                  label: "+974 7770 8072",
                  href: "tel:+97477708072"
                },
                {
                  label: "Daily 7 AM to 12 AM",
                  href: "#footer"
                }
              ]
            },
            {
              title: "Explore",
              items: [
                {
                  label: "Menu",
                  href: "#pricing"
                },
                {
                  label: "Gallery",
                  href: "#product"
                },
                {
                  label: "Guest Reviews",
                  href: "#testimonial"
                },
                {
                  label: "Location & Hours",
                  href: "#footer"
                }
              ]
            },
            {
              title: "Connect",
              items: [
                {
                  label: "Instagram @overlook.qa",
                  href: "https://instagram.com/overlook.qa"
                },
                {
                  label: "Get Directions",
                  href: "#footer"
                }
              ]
            }
          ]}
          copyright="© 2026 Overlook Coffee. Gewan Island, Doha. All rights reserved."
        />
      </footer>
    </div>
  );
}
