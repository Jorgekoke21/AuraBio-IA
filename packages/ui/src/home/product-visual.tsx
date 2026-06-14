import type { Product } from "@aurabio/core/types";

/**
 * Mockups CSS/SVG de producto sin imágenes externas. Tres siluetas (bote alto,
 * bote pequeño y pouch/sobre) por tres tonos de etiqueta (verde, mint y
 * amarillo). La variante se elige de forma determinista a partir del slug para
 * que el catálogo se vea variado pero estable entre renders.
 */

export type ProductShape = "tall" | "small" | "pouch";
export type LabelTone = "green" | "mint" | "yellow";

const toneFill: Record<LabelTone, string> = {
  green: "var(--primary)",
  mint: "var(--primary-fixed)",
  yellow: "var(--accent-gold)",
};

const shapes: ProductShape[] = ["tall", "small", "pouch"];
const tones: LabelTone[] = ["green", "mint", "yellow"];

function hashSlug(slug: string) {
  let hash = 0;
  for (let i = 0; i < slug.length; i += 1) {
    hash = (hash * 31 + slug.charCodeAt(i)) % 997;
  }
  return hash;
}

export function variantForProduct(product: Pick<Product, "slug">) {
  const hash = hashSlug(product.slug);
  return {
    shape: shapes[hash % shapes.length],
    tone: tones[Math.floor(hash / shapes.length) % tones.length],
  };
}

function LabelText({ x, y, size = 10 }: { x: number; y: number; size?: number }) {
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fontFamily="var(--font-manrope), sans-serif"
      fontSize={size}
      fontWeight="700"
      letterSpacing="1.5"
      fill="var(--primary)"
    >
      AURABIO
    </text>
  );
}

function TallBottle({ tone }: { tone: LabelTone }) {
  return (
    <>
      <ellipse cx="70" cy="161" rx="38" ry="5" fill="var(--ink)" opacity="0.07" />
      <rect x="52" y="6" width="36" height="15" rx="5" fill="var(--primary)" />
      <rect x="48" y="19" width="44" height="8" rx="3" fill="var(--primary-container)" />
      <rect x="38" y="27" width="64" height="134" rx="12" fill="var(--clinical-white)" stroke="var(--outline-variant)" strokeWidth="1.5" />
      <rect x="38" y="56" width="64" height="66" fill="#fbfaf7" />
      <rect x="38" y="56" width="64" height="8" fill={toneFill[tone]} opacity="0.9" />
      <LabelText x={70} y={88} />
      <rect x="52" y="98" width="36" height="4" rx="2" fill="var(--outline-variant)" opacity="0.7" />
      <rect x="58" y="107" width="24" height="3" rx="1.5" fill="var(--outline-variant)" opacity="0.5" />
    </>
  );
}

function SmallBottle({ tone }: { tone: LabelTone }) {
  return (
    <>
      <ellipse cx="70" cy="161" rx="48" ry="6" fill="var(--ink)" opacity="0.07" />
      <rect x="44" y="44" width="52" height="16" rx="5" fill="var(--primary)" />
      <rect x="40" y="58" width="60" height="9" rx="3" fill="var(--primary-container)" />
      <rect x="26" y="67" width="88" height="94" rx="16" fill="var(--clinical-white)" stroke="var(--outline-variant)" strokeWidth="1.5" />
      <rect x="26" y="88" width="88" height="50" fill="#fbfaf7" />
      <rect x="26" y="88" width="88" height="8" fill={toneFill[tone]} opacity="0.9" />
      <LabelText x={70} y={114} />
      <rect x="50" y="123" width="40" height="4" rx="2" fill="var(--outline-variant)" opacity="0.7" />
    </>
  );
}

function Pouch({ tone }: { tone: LabelTone }) {
  return (
    <>
      <ellipse cx="70" cy="161" rx="46" ry="5" fill="var(--ink)" opacity="0.07" />
      {/* cuerpo del sobre con base ligeramente más ancha */}
      <path
        d="M40 34 H100 L108 150 a10 10 0 0 1 -10 10 H42 a10 10 0 0 1 -10 -10 Z"
        fill="var(--clinical-white)"
        stroke="var(--outline-variant)"
        strokeWidth="1.5"
      />
      {/* sello superior */}
      <rect x="38" y="26" width="64" height="12" rx="3" fill="var(--surface-container)" stroke="var(--outline-variant)" />
      <line x1="42" y1="32" x2="98" y2="32" stroke="var(--outline-variant)" strokeWidth="1" strokeDasharray="3 3" />
      {/* etiqueta */}
      <rect x="42" y="64" width="56" height="58" rx="6" fill="#fbfaf7" />
      <rect x="42" y="64" width="56" height="8" rx="2" fill={toneFill[tone]} opacity="0.9" />
      <LabelText x={70} y={94} size={9} />
      <rect x="52" y="103" width="36" height="4" rx="2" fill="var(--outline-variant)" opacity="0.7" />
      <rect x="58" y="111" width="24" height="3" rx="1.5" fill="var(--outline-variant)" opacity="0.5" />
    </>
  );
}

export function ProductVisual({
  product,
  className = "",
}: {
  product: Pick<Product, "slug">;
  className?: string;
}) {
  const { shape, tone } = variantForProduct(product);

  return (
    <svg viewBox="0 0 140 170" className={className} aria-hidden="true">
      {shape === "tall" ? <TallBottle tone={tone} /> : shape === "small" ? <SmallBottle tone={tone} /> : <Pouch tone={tone} />}
    </svg>
  );
}
