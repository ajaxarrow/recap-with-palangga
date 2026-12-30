import type { ComponentProps, ReactNode } from "react";
import Paper from "../../ui/Paper";

type Props = Pick<ComponentProps<typeof Paper>, "tone" | "edge"> & { title: string; children: ReactNode };

// The shared frame of a "wrapped" card.
export default function Card({ title, tone, edge, children }: Props) {
  return (
    <Paper tight tone={tone} edge={edge} className="flex-1" innerClassName="py-2">
      <div className={`soft-scroll flex min-h-0 flex-1 flex-col px-5 py-3 short:py-2 ${tone === "maroon" ? "text-cream" : ""}`}>
        <h2 className={`shrink-0 pb-2 text-center text-[22px] leading-tight text-balance italic ${tone === "maroon" ? "text-cream" : "text-maroon"}`}>
          {title}
        </h2>
        {children}
      </div>
    </Paper>
  );
}
