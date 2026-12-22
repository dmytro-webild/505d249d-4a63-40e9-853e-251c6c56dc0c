import { Outlet } from "react-router-dom";
import NavbarSlashLinks from "@/components/navbars/NavbarSlashLinks";
import FooterWordmarkMarquee from "@/components/sections/footer/FooterWordmarkMarquee";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="default" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarSlashLinks
          brand="Antoinette Sweets"
          logoSrc="https://storage.googleapis.com/webild/users/user_3NZAclHEnvgf3VSzesttssgreC8/uploaded-1797483690355-5wvt63we.jpg"
          navItems={[
            {
              name: "Shop All",
              href: "https://shop.antoinettesweets.com/shop"
            },
            {
              name: "Shop Cakes",
              href: "https://shop.antoinettesweets.com/shop/cakes"
            },
            {
              name: "Shop Cupcakes",
              href: "https://shop.antoinettesweets.com/shop/cupcakes"
            },
            {
              name: "Request Custom Cake",
              href: "https://shop.antoinettesweets.com/shop/custom"
            },
            {
              name: "Track Order",
              href: "https://shop.antoinettesweets.com/shop/track"
            },
            {
              name: "About Us",
              href: "#about"
            }
          ]}
          primaryButton={{
            text: "Shop Now",
            href: "https://shop.antoinettesweets.com/shop"
          }}
          introDelay={3}
        />
      </header>
      <main className="flex-grow" data-button="pill" data-card="default" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterWordmarkMarquee
          wordmark="Antoinette Sweets"
          logoSrc="https://storage.googleapis.com/webild/users/user_3NZAclHEnvgf3VSzesttssgreC8/uploaded-1797483690355-5wvt63we.jpg"
          stickerText="indulge in royalty"
          newsletterTitle="Join the Sweet VIP List"
          emailLabel="Email Address*"
          emailPlaceholder="info@antoinettesweets.com"
          submitText="Subscribe"
          imageSrc="https://img.b2bpic.net/free-photo/delicious-chocolate-cake-with-copy-space_23-2148746682.jpg"
          imageAlt="Luxury custom chocolate cake on a gold stand"
          caption="/Crafting royal custom cakes and cookies"
          columns={[
            {
              title: "Shop Online",
              items: [
                {
                  label: "Shop Now / Order Now",
                  href: "https://shop.antoinettesweets.com/shop"
                },
                {
                  label: "Shop Cakes",
                  href: "https://shop.antoinettesweets.com/shop/cakes"
                },
                {
                  label: "Shop Cupcakes",
                  href: "https://shop.antoinettesweets.com/shop/cupcakes"
                }
              ]
            },
            {
              title: "Custom & Tracking",
              items: [
                {
                  label: "Request a Custom Cake",
                  href: "https://shop.antoinettesweets.com/shop/custom"
                },
                {
                  label: "Track an Order",
                  href: "https://shop.antoinettesweets.com/shop/track"
                }
              ]
            },
            {
              title: "Explore",
              items: [
                {
                  label: "Our Story",
                  href: "#about"
                },
                {
                  label: "Pricing & Options",
                  href: "#pricing-workshop-tickets"
                },
                {
                  label: "Client Reviews",
                  href: "#testimonial"
                }
              ]
            },
            {
              title: "Contact",
              items: [
                {
                  label: "info@antoinettesweets.com",
                  href: "mailto:info@antoinettesweets.com"
                },
                {
                  label: "Send an Inquiry",
                  href: "#contact-reserve-form"
                }
              ]
            },
            {
              title: "Socials",
              items: [
                {
                  label: "Instagram",
                  href: "#"
                },
                {
                  label: "Pinterest",
                  href: "#"
                },
                {
                  label: "Facebook",
                  href: "#"
                }
              ]
            },
            {
              title: "Legal",
              items: [
                {
                  label: "Privacy Policy",
                  href: "#"
                },
                {
                  label: "Terms of Service",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 Antoinette Sweets. All rights reserved."
          credit="Designed for Antoinette Sweets"
          successText="Thank you for subscribing"
          sendingText="Sending..."
          errorText="Something went wrong. Please try again."
          ariaLabel="Footer"
        />
      </footer>
    </div>
  );
}
