import { cn } from "@/lib/utils";

// The Mainloop open loop: r=30 arc, 8-unit stroke, the 90-degree gap at 6 o'clock.
export function Glyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 96" aria-hidden="true" className={cn("shrink-0", className)}>
      <path
        d="M 69.21 26.79 A 30 30 0 1 1 26.79 26.79"
        transform="rotate(180 48 48)"
        fill="none"
        stroke="var(--color-amber)"
        strokeWidth={8}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Wordmark({ className, cursor = true }: { className?: string; cursor?: boolean }) {
  return (
    <span className={cn("font-mono font-semibold", className)}>
      <span className="text-bone">main</span>
      <span className="text-amber">loop</span>
      {cursor ? (
        <span aria-hidden="true" className="animate-cursor text-amber">
          _
        </span>
      ) : null}
    </span>
  );
}
