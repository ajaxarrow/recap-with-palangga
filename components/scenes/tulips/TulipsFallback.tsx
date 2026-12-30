import { buildBouquet } from "@/lib/bouquet";

// Flat pixel-art version of the same bouquet, seen from the front.
const voxels = buildBouquet().sort((a, b) => a.z - b.z);

export default function TulipsFallback({ label }: { label: string }) {
  return (
    <svg role="img" aria-label={label} data-testid="tulips-fallback" viewBox="-18 -37 37 53" className="h-full w-full" shapeRendering="crispEdges">
      {voxels.map((v, i) => (
        <rect key={i} x={v.x} y={-v.y} width="1.04" height="1.04" fill={v.color} />
      ))}
    </svg>
  );
}
