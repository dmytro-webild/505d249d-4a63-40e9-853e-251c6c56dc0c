import { useRef, type CSSProperties, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";
import SnellenbergWordRise from "@/components/kit/SnellenbergWordRise";
import ToastedSticker from "@/components/kit/ToastedSticker";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Photo = { imageSrc: string; imageAlt?: string; caption?: string; sticker?: string };

type AboutScatteredPolaroidsProps = {
  label?: string;
  title?: string;
  items?: Photo[];
  ariaLabel?: string;
  className?: string;
};

const px = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;

const defaultItems: Photo[] = [
  { imageSrc: px(774909), caption: "Irresistibly good", sticker: "made with care" },
  { imageSrc: px(1410235), caption: "Vegan? Keto? All served", sticker: "fresh and local" },
  { imageSrc: px(1813466), caption: "Coffee all day" },
  { imageSrc: px(1639557), caption: "Toasted to order" },
  { imageSrc: px(3171837), caption: "Bring the whole table" },
];

const slots = [
  { x: 48, y: -22, w: 26, hr: 6 / 5, ratio: "aspect-[5/6]", speed: -0.5, strength: 0.18 },
  { x: 2, y: 4, w: 22, hr: 6 / 5, ratio: "aspect-[5/6]", speed: 0.35, strength: 0.12 },
  { x: 78, y: -8, w: 20, hr: 9 / 7, ratio: "aspect-[7/9]", speed: -0.7, strength: 0.22 },
  { x: 33, y: 24, w: 24, hr: 5 / 4, ratio: "aspect-[4/5]", speed: 0.25, strength: 0.15 },
  { x: 74, y: 30, w: 24, hr: 4 / 3, ratio: "aspect-[3/4]", speed: -0.45, strength: 0.25 },
  { x: 6, y: 44, w: 20, hr: 1, ratio: "aspect-[1/1]", speed: 0.6, strength: 0.1 },
];

const pageStep = 96;
const captionRoom = 5;

const glyphs = ["smile", "star", "heart"] as const;

type DriftProps = { speed: number; className?: string; style?: CSSProperties; children: ReactNode };

const Drift = ({ speed, className, style, children }: DriftProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`${speed * 8}vw`, `${speed * -8}vw`]);

  return (
    <motion.div ref={ref} style={{ ...style, y: reduce ? 0 : y }} className={cn("will-change-transform", className)}>
      {children}
    </motion.div>
  );
};

const AboutScatteredPolaroids = ({
  label = "Why toasted buns?",
  title = "Everything you enjoy, toasted exactly how you like it, with a smirk on the side",
  items = defaultItems,
  ariaLabel,
  className,
}: AboutScatteredPolaroidsProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const place = (index: number) => {
    const slot = slots[index % slots.length];
    return { slot, top: slot.y + Math.floor(index / slots.length) * pageStep };
  };
  const canvasHeight = items.reduce((max, _, index) => {
    const { slot, top } = place(index);
    return Math.max(max, top + slot.w * slot.hr + captionRoom);
  }, 0);

  return (
    <section aria-label={ariaLabel ?? title ?? "About"} className={cn("relative z-10 overflow-x-clip bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)] [container-type:inline-size]">
        {(label || title) && (
          <div className="flex flex-col gap-[clamp(0.75rem,1.4vw,1.25rem)] pb-[clamp(4rem,12vw,5rem)] lg:w-[44%] lg:pb-[4cqw]">
            {label && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: kit.base, ease: kit.ease }}
                className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] before:content-['/']"
              >
                {label}
              </motion.p>
            )}
            {title && (
              <SnellenbergWordRise
                tag="h2"
                text={title}
                className="text-balance text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
              />
            )}
          </div>
        )}
        <div style={{ "--canvas-h": `${canvasHeight}cqw` } as CSSProperties} className="relative grid grid-cols-2 gap-x-[var(--gap)] gap-y-[clamp(2rem,5vw,3rem)] lg:block lg:h-[var(--canvas-h)]">
        {items.map((item, index) => {
          const { slot, top } = place(index);
          const sticker = item.sticker ? glyphs[index % glyphs.length] : null;
          return (
            <Drift
              key={index}
              speed={slot.speed}
              style={{ "--x": `${slot.x}%`, "--y": `${top}cqw`, "--w": `${slot.w}%` } as CSSProperties}
              className={cn("relative col-span-1 min-w-0 lg:absolute lg:left-[var(--x)] lg:top-[var(--y)] lg:mt-0 lg:w-[var(--w)]", index % 2 === 1 ? "mt-[18vw]" : "mt-0")}
            >
              <div className="relative">
                <ImageScrollParallax imageSrc={item.imageSrc} imageAlt={item.imageAlt ?? item.caption ?? ""} strength={slot.strength} className={cn("rounded-[var(--radius-image)]", slot.ratio)} />
                {sticker && (
                  <ToastedSticker
                    text={item.sticker}
                    glyph={sticker}
                    delay={0.2}
                    className={cn("absolute -top-5 size-14 lg:-top-10 lg:size-24", index % 2 === 0 ? "-right-3 lg:-right-10" : "-left-3 lg:-left-10")}
                  />
                )}
              </div>
              {item.caption && (
                <motion.p
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 }}
                  className="mt-3 max-w-[18em] font-mono text-[length:var(--text-label)] uppercase leading-[1.5] tracking-[var(--label-tracking)] [overflow-wrap:anywhere] before:content-['/']"
                >
                  {item.caption}
                </motion.p>
              )}
            </Drift>
          );
        })}
        </div>
      </div>
    </section>
  );
};

export default AboutScatteredPolaroids;
