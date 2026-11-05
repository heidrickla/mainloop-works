import type { ReactNode } from "react";

import { BorderBeam } from "@/components/border-beam/border-beam";
import { MagicCard } from "@/components/magic-card/magic-card";
import { cn } from "@/lib/utils";
import { imageUrl, type Card } from "@/site/portfolio";
import { useReducedMotion } from "@/site/useReducedMotion";

const AMBER = "#F2A33C";
const HAIRLINE = "#23252C";

// Magic Card in its gradient mode, recoloured amber. Under reduced motion the spotlight
// and the border glow are off and the card keeps a plain hairline border.
function Spotlight({ children, className }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <MagicCard
      className={cn("h-full rounded-xl [--color-background:var(--color-panel)]", className)}
      gradientSize={240}
      gradientColor={AMBER}
      gradientOpacity={reduced ? 0 : 0.07}
      gradientFrom={reduced ? HAIRLINE : AMBER}
      gradientTo={reduced ? HAIRLINE : "rgba(242, 163, 60, 0.25)"}
    >
      {children}
    </MagicCard>
  );
}

// overflow-hidden clips Border Beam's travelling square, which rides half outside the
// card's edge and would otherwise widen the page at phone widths.
function CardLink({ card, children }: { card: Card; children: ReactNode }) {
  return (
    <a href={card.url} className="relative block h-full overflow-hidden rounded-xl">
      {children}
    </a>
  );
}

export function FeaturedCard({ card, index }: { card: Card; index: number }) {
  const reduced = useReducedMotion();
  return (
    <CardLink card={card}>
      <Spotlight>
        <span className="block aspect-[16/10] overflow-hidden rounded-t-xl border-b border-hairline bg-ink">
          {card.image ? (
            <img
              src={imageUrl(card.image)}
              alt={card.image.alt}
              decoding="async"
              className="block size-full object-cover object-left-top"
            />
          ) : null}
        </span>
        <span className="flex flex-col gap-2 p-5 sm:p-6">
          <span className="flex items-baseline justify-between gap-3">
            <span className="font-mono text-lg font-semibold wrap-anywhere text-amber">{card.name}</span>
            {card.tag ? <span className="shrink-0 font-mono text-xs text-mute-text">{card.tag}</span> : null}
          </span>
          <span className="text-[15px] leading-relaxed text-mute-text">{card.desc}</span>
        </span>
      </Spotlight>
      {reduced ? null : (
        <BorderBeam size={90} duration={10} delay={index * 2.5} colorFrom={AMBER} colorTo="rgba(242, 163, 60, 0.2)" />
      )}
    </CardLink>
  );
}

export function HomeAssistantCard({ card }: { card: Card }) {
  return (
    <CardLink card={card}>
      <Spotlight>
        <span className="flex items-start gap-3.5 p-4">
          {card.image ? (
            <img
              src={imageUrl(card.image)}
              alt={card.image.alt}
              width={40}
              height={40}
              loading="lazy"
              decoding="async"
              className="size-10 shrink-0 rounded-lg bg-bone object-contain p-0.5"
            />
          ) : null}
          <span className="flex min-w-0 flex-col gap-1.5">
            <span className="font-mono text-[15px] font-medium wrap-anywhere text-bone">{card.name}</span>
            {card.badges.length > 0 ? (
              <span className="flex flex-wrap gap-1.5">
                {card.badges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded border border-amber/25 bg-amber/10 px-1.5 py-px font-mono text-[11px] text-amber"
                  >
                    {badge}
                  </span>
                ))}
              </span>
            ) : null}
            <span className="text-sm leading-normal text-mute-text">{card.desc}</span>
          </span>
        </span>
      </Spotlight>
    </CardLink>
  );
}

export function MoreCard({ card }: { card: Card }) {
  return (
    <CardLink card={card}>
      <Spotlight>
        <span className="flex flex-col gap-1.5 p-4">
          <span className="flex items-baseline justify-between gap-3">
            <span className="font-mono text-[15px] font-medium wrap-anywhere text-bone">{card.name}</span>
            {card.tag ? <span className="shrink-0 font-mono text-xs text-amber">{card.tag}</span> : null}
          </span>
          <span className="text-sm leading-normal text-mute-text">{card.desc}</span>
        </span>
      </Spotlight>
    </CardLink>
  );
}
