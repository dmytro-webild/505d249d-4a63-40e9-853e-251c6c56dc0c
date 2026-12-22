import { motion, useReducedMotion } from "motion/react";
import CustomCakeScene from "@/components/models/CustomCakeScene";
import { Sparkles, ArrowRight } from "lucide-react";

type Hero3DCakeProps = {
  title?: string;
  subtitle?: string;
  primaryCtaText?: string;
  primaryCtaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  ariaLabel?: string;
};

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero3DCake({
  title = "Sweet Creations for Every Occasion",
  subtitle = "Exquisite custom cakes and cookies crafted for your most cherished celebrations.",
  primaryCtaText = "Request a Custom Cake",
  primaryCtaHref = "https://shop.antoinettesweets.com/shop/custom",
  secondaryCtaText = "Shop Now",
  secondaryCtaHref = "https://shop.antoinettesweets.com/shop",
  ariaLabel = "Hero section",
}: Hero3DCakeProps) {
  const reduce = useReducedMotion();

  return (
    <section
      aria-label={ariaLabel}
      className="relative z-10 overflow-hidden bg-background py-[var(--section-space)] text-foreground border-b border-border"
    >
      {/* Luxurious Blush Pink & Gold Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[90vw] max-w-[1200px] h-[500px] rounded-full bg-radial from-[#F5E6E8]/70 via-[#F9EFE7]/40 to-transparent blur-3xl opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 w-[400px] h-[400px] rounded-full bg-radial from-[#C5A059]/15 via-transparent to-transparent blur-3xl"
      />

      <div className="w-[var(--container)] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Copy & CTAs */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease }}
            className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            {/* Crown / Luxury Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border bg-card/80 text-foreground font-mono text-[length:var(--text-small)] uppercase tracking-[var(--label-tracking)] mb-6 shadow-xs backdrop-blur-xs">
              <Sparkles className="size-3.5 text-[#C5A059]" />
              <span>Bespoke Bakery & Custom Confections</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-[family-name:var(--font-heading)] text-[length:var(--text-display)] text-foreground leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-weight:var(--heading-weight)] mb-6 text-balance">
              {title}
            </h1>

            {/* Subtitle */}
            <p className="text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground max-w-xl mb-8">
              {subtitle}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-4">
              <a
                href={primaryCtaHref}
                className="btn-primary w-full sm:w-auto px-8 py-3.5 text-base inline-flex items-center justify-center gap-2 group shadow-md"
              >
                <span className="btn-label">{primaryCtaText}</span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>

              {secondaryCtaText && (
                <a
                  href={secondaryCtaHref ?? "https://shop.antoinettesweets.com/shop"}
                  className="btn-secondary w-full sm:w-auto px-6 py-3.5 text-base inline-flex items-center justify-center gap-2"
                >
                  <span className="btn-label">{secondaryCtaText}</span>
                </a>
              )}
            </div>

            {/* Track Order Quick Link */}
            <div className="mb-8">
              <a
                href="https://shop.antoinettesweets.com/shop/track"
                className="inline-flex items-center gap-1.5 font-mono text-[length:var(--text-small)] uppercase tracking-[var(--label-tracking)] text-muted-foreground hover:text-foreground transition-colors"
              >
                <span>Looking for an existing order?</span>
                <span className="underline underline-offset-4 font-semibold text-foreground">Track an Order →</span>
              </a>
            </div>

            {/* Categories / Highlights */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border w-full max-w-lg text-center lg:text-left">
              <a href="https://shop.antoinettesweets.com/shop/cakes" className="group block transition-opacity hover:opacity-80">
                <p className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground group-hover:text-primary">Shop Cakes</p>
                <p className="font-mono text-[length:var(--text-small)] text-muted-foreground uppercase tracking-[var(--label-tracking)]">Bespoke Tiers →</p>
              </a>
              <a href="https://shop.antoinettesweets.com/shop/cupcakes" className="group block transition-opacity hover:opacity-80">
                <p className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground group-hover:text-primary">Shop Cupcakes</p>
                <p className="font-mono text-[length:var(--text-small)] text-muted-foreground uppercase tracking-[var(--label-tracking)]">Royal Treats →</p>
              </a>
              <a href="https://shop.antoinettesweets.com/shop/track" className="group block transition-opacity hover:opacity-80">
                <p className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground group-hover:text-primary">Track Order</p>
                <p className="font-mono text-[length:var(--text-small)] text-muted-foreground uppercase tracking-[var(--label-tracking)]">Order Status →</p>
              </a>
            </div>
          </motion.div>

          {/* Right Column: 3D Custom Cake Canvas */}
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.15, ease }}
            className="lg:col-span-6 relative w-full h-[440px] sm:h-[520px] lg:h-[600px] rounded-[var(--radius-lg)] bg-radial from-card via-card/60 to-transparent border border-border/80 shadow-xs p-2 overflow-hidden"
          >
            {/* Interactive hint badge */}
            <div className="absolute top-4 right-4 z-20 pointer-events-none inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-background/80 border border-border font-mono text-[11px] uppercase tracking-[var(--label-tracking)] text-foreground backdrop-blur-xs shadow-xs">
              <span className="size-2 rounded-full bg-[#C5A059] animate-pulse" />
              <span>Interactive 3D • Drag to Rotate</span>
            </div>

            <CustomCakeScene />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
