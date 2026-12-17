import HeroWordmarkWindow from "@/components/sections/hero/HeroWordmarkWindow";
import AboutScatteredPolaroids from "@/components/sections/about/AboutScatteredPolaroids";
import GalleryCornerMasks from "@/components/sections/gallery/GalleryCornerMasks";
import PricingWorkshopTickets from "@/components/sections/pricing/PricingWorkshopTickets";
import MetricsStickerBand from "@/components/sections/metrics/MetricsStickerBand";
import TestimonialVideoCoverflow from "@/components/sections/testimonial/TestimonialVideoCoverflow";
import ContactReserveForm from "@/components/sections/contact/ContactReserveForm";
import LoaderPanelFlick from "@/components/loaders/LoaderPanelFlick";

export default function HomePage() {
  return (
    <>
      <LoaderPanelFlick
        images={[
          "https://img.b2bpic.net/free-photo/delicious-chocolate-cake-with-copy-space_23-2148746682.jpg",
          "https://img.b2bpic.net/free-photo/high-angle-delicious-cookies-arrangement_23-2150684216.jpg",
          "https://img.b2bpic.net/free-photo/chocolate-chip-cookies_74190-7146.jpg",
          "https://img.b2bpic.net/free-photo/piece-yummy-wedding-cake-plate_132075-8879.jpg",
          "https://img.b2bpic.net/free-photo/top-view-different-little-cakes-with-sliced-fruits-candies-chocolate-bangles-berries-grey-cookie-biscuit-sweet-sugar-bake_140725-34237.jpg"
        ]}
        label="/Crafting royal treats"
        caption="/Antoinette Sweets"
      />

      <div id="hero" data-webild-section="HeroWordmarkWindow" data-webild-section-id="HeroWordmarkWindow-1" data-section="hero" data-scene>
        <HeroWordmarkWindow
          logoSrc="https://storage.googleapis.com/webild/users/user_3NZAclHEnvgf3VSzesttssgreC8/uploaded-1797483690355-5wvt63we.jpg"
          title="Luxury Sweets"
          description="Exquisite custom cakes and cookies crafted for your most cherished celebrations."
          imageSrc="https://storage.googleapis.com/webild/users/user_3NZAclHEnvgf3VSzesttssgreC8/uploaded-1797482896161-l94kg8hl.jpg"
          imageAlt="Luxury Sweets"
          leftLabel="/Custom Confections"
          rightLabel="/Scroll Down"
          marquee={[
            "Custom Cakes",
            "Luxury Cookies",
            "Artisanal Sweets"
          ]}
          introDelay={3}
          handoff
        />
      </div>

      <div id="about" data-webild-section="AboutScatteredPolaroids" data-webild-section-id="AboutScatteredPolaroids-1" data-section="about">
        <AboutScatteredPolaroids
          label="Our Story"
          title="Every cake is a handcrafted canvas for your most cherished luxury moments"
          items={[
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NZAclHEnvgf3VSzesttssgreC8/uploaded-1797482896297-fisq4i5r.jpg",
              imageAlt: "",
              caption: "Fine ingredients only",
              sticker: "made with care"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NZAclHEnvgf3VSzesttssgreC8/uploaded-1797482896370-2on768c3.jpg",
              imageAlt: "",
              caption: "Handcrafted with passion"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NZAclHEnvgf3VSzesttssgreC8/uploaded-1797482896475-ql95y2ze.jpg",
              imageAlt: "",
              caption: "Cherished moments",
              sticker: "pure indulgence"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-chocolate-cookies-with-hazelnuts_23-2148569699.jpg",
              imageAlt: "Top view of chocolate cookies with hazelnuts",
              caption: "Artisanal perfection"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/butter-chocolate-cookies-wooden-platter_114579-22101.jpg",
              imageAlt: "Butter and chocolate cookies in a wooden platter.",
              caption: "Culinary art in every bite"
            }
          ]}
        />
      </div>

      <div id="gallery-corner-masks" data-webild-section="GalleryCornerMasks" data-webild-section-id="GalleryCornerMasks-1" data-section="gallery-corner-masks">
        <GalleryCornerMasks
          label="Signature Portfolio"
          title="Our Signature Creations"
          ariaLabel="Antoinette Sweets Portfolio Gallery"
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/elegant-wedding-set-up_23-2151858522.jpg",
              imageAlt: "Elegant  wedding set-up",
              caption: "Custom Tiered Wedding Cakes"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/editorial-style-valentine-s-day-celebration_23-2151922565.jpg",
              imageAlt: "Editorial-style valentine’s day celebration",
              caption: "Artisanal Sugar Cookies"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/delicious-cake-indoors-still-life_23-2151172773.jpg",
              imageAlt: "Delicious cake indoors still life",
              caption: "Celebration Masterpieces"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/corn-rings-homemade-cookies-plate-marble_114579-70887.jpg",
              imageAlt: "Corn rings and homemade cookies on a plate on marble."
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/soft-tasty-cakes-cut-lemons-with-biscuits-wooden-cutting-board-towel-dark-table_140725-91832.jpg",
              imageAlt: "Soft tasty cakes cut lemons with biscuits on wooden cutting board and towel on dark table",
              caption: "Signature Chocolate Cakes"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-delicious-dessert-picnic_23-2151982830.jpg",
              imageAlt: "Close up on delicious dessert at picnic"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-assortment-chocolate-cupcakes_23-2148654050.jpg",
              imageAlt: "Top view assortment of chocolate cupcakes",
              caption: "Bespoke Sweet Platters"
            }
          ]}
        />
      </div>

      <div id="pricing-workshop-tickets" data-webild-section="PricingWorkshopTickets" data-webild-section-id="PricingWorkshopTickets-1" data-section="pricing-workshop-tickets">
        <PricingWorkshopTickets
          label="Offerings"
          title="Customized to Your Needs"
          description="Pricing is based on design, complexity, and total servings."
          featuredTag="Most Popular"
          items={[
            {
              label: "Small Gatherings",
              name: "Core Collection",
              price: "Custom",
              period: "per order",
              features: [
                "Personal design consultation",
                "Custom cake or cookie set",
                "Local white-glove delivery"
              ],
              cta: {
                text: "Inquire Now",
                href: "#contact-reserve-form"
              }
            },
            {
              label: "Grand Celebrations",
              name: "Elite Collection",
              price: "Custom",
              period: "per order",
              features: [
                "Comprehensive consultation",
                "Bespoke flavor pairing",
                "Full event setup included",
                "Priority scheduling service"
              ],
              cta: {
                text: "Inquire Now",
                href: "#contact-reserve-form"
              },
              featured: true
            },
            {
              label: "Corporate & Galas",
              name: "Royal Suite",
              price: "Custom",
              period: "per order",
              features: [
                "Multi-tier showpiece cakes",
                "Individual luxury cookies",
                "On-site dessert styling",
                "Dedicated pastry chef"
              ],
              cta: {
                text: "Inquire Now",
                href: "#contact-reserve-form"
              }
            }
          ]}
        />
      </div>

      <div id="metrics-sticker-band" data-webild-section="MetricsStickerBand" data-webild-section-id="MetricsStickerBand-1" data-section="metrics-sticker-band">
        <MetricsStickerBand
          label="Excellence"
          title="Bakery at a Glance"
          sticker="Baked with love"
          plainLabels
          maskReveal
          items={[
            {
              value: 100,
              suffix: "%",
              label: "artisanal focus",
              imageSrc: "https://img.b2bpic.net/free-photo/stack-delicious-cookies-glass-milk_23-2148837138.jpg",
              imageAlt: "stack of Delicious cookies next to glass of milk"
            },
            {
              value: 1000,
              prefix: "+",
              label: "custom orders completed",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-delicious-cake-concept_23-2148769289.jpg",
              imageAlt: "Front view of delicious cake concept"
            },
            {
              value: 100,
              suffix: "%",
              label: "butter and vanilla used",
              imageSrc: "https://img.b2bpic.net/free-photo/wedding-dessert-with-macaroons-roses_268835-1371.jpg",
              imageAlt: "Wedding dessert with macaroons and roses"
            },
            {
              value: 48,
              suffix: "h",
              label: "slow batch preparation",
              imageSrc: "https://img.b2bpic.net/free-photo/cocoa-sesame-cookies-rustic-wooden-board_114579-62018.jpg",
              imageAlt: "Cocoa sesame cookies on rustic wooden board."
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialVideoCoverflow" data-webild-section-id="TestimonialVideoCoverflow-1" data-section="testimonial">
        <TestimonialVideoCoverflow
          label="Client Praise"
          title="Unforgettable Moments with Antoinette Sweets"
          items={[
            {
              name: "Jordan Hayes",
              caption: "Wedding Bride",
              quote: "Antoinette Sweets created the most beautiful and delicious cake for our wedding. It was truly a showstopper!",
              imageSrc: "https://img.b2bpic.net/free-photo/women-making-preparations-wedding_23-2149184414.jpg"
            },
            {
              name: "Leah Kelly",
              caption: "Anniversary Host",
              quote: "The custom chocolate tier cake and decorated sugar cookies exceeded all our expectations. Visually stunning and pure indulgence!",
              imageSrc: "https://img.b2bpic.net/free-photo/pretty-woman-christmas_1303-12443.jpg"
            },
            {
              name: "Caleb Okafor",
              caption: "Corporate Gala Host",
              quote: "Our branded luxury cookies were an absolute hit with all our VIP guests. Flawless gold detailing and rich chocolate flavor.",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-contemplated-young-male-wears-purple-polo-neck-sitting-armchair-looking-away_23-2148130294.jpg"
            },
            {
              name: "Olivia Coleman",
              caption: "Birthday Event Host",
              quote: "The custom birthday cake looked like a piece of art. Everyone complimented the rich layers and delicate cream filling.",
              imageSrc: "https://img.b2bpic.net/free-photo/yong-pretty-woman-portrait_624325-53.jpg"
            },
            {
              name: "Tyler Graham",
              caption: "Private Party Host",
              quote: "Every bite of their artisan cookies feels like pure luxury. Perfectly baked with fine chocolate chips and butter.",
              imageSrc: "https://img.b2bpic.net/free-photo/happy-adult-slavic-man-looking-smiling-isolated-pink-wall_141793-59858.jpg"
            }
          ]}
        />
      </div>

      <div id="contact-reserve-form" data-webild-section="ContactReserveForm" data-webild-section-id="ContactReserveForm-1" data-section="contact-reserve-form">
        <ContactReserveForm
          label="Custom Inquiry"
          title="Craft Your Custom Order"
          description="Ready to indulge in royalty? Send us an inquiry today and let’s start crafting your dream sweet treat."
          submitText="Send Inquiry"
          successText="Thank you! We will respond via email."
          sendingText="Sending inquiry..."
          errorText="Could not send. Please try again."
          details={[
            "info@antoinettesweets.com",
            "Custom orders by appointment"
          ]}
          imageAlt="Luxury custom chocolate cake on display"
          stickerText="baked with royalty"
          labels={{
            name: "Your Name",
            email: "Email Address",
            date: "Event Date",
            guests: "Estimated Guests",
            note: "Design & Flavor Notes"
          }}
        />
      </div>
    </>
  );
}
