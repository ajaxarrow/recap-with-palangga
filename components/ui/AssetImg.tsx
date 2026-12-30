"use client";

/* eslint-disable @next/next/no-img-element -- files are pre-sized and served from memory */
import { useState, type CSSProperties } from "react";
import { assetUrl } from "@/lib/preload";

type Props = { src: string; alt: string; className?: string; style?: CSSProperties };

// Shows the preloaded copy of a picture, so nothing downloads twice.
export default function AssetImg({ src, alt, className, style }: Props) {
  const [url] = useState(() => assetUrl(src));
  return <img src={url} alt={alt} draggable={false} className={className} style={style} />;
}
