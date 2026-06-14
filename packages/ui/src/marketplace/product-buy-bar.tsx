"use client";

import { useEffect, useState } from "react";
import { ProductVisual } from "@aurabio/ui/home/product-visual";
import { AddToCartButton } from "@aurabio/ui/marketplace/add-to-cart-button";
import type { Product } from "@aurabio/core/types";

/**
 * Barra de conversión fija en el borde inferior. Aparece cuando el CTA del
 * panel principal (#producto-cta) sale del viewport, para no duplicar CTAs en
 * la primera pantalla. En móvil se coloca por encima de la navegación inferior.
 */
export function ProductBuyBar({ product }: { product: Product }) {
  const [ctaOut, setCtaOut] = useState(false);
  const [footerInView, setFooterInView] = useState(false);
  const visible = ctaOut && !footerInView;

  useEffect(() => {
    const cta = document.getElementById("producto-cta");
    if (!cta || typeof IntersectionObserver === "undefined") {
      setCtaOut(true);
      return;
    }
    const ctaObserver = new IntersectionObserver(
      ([entry]) => setCtaOut(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0 },
    );
    ctaObserver.observe(cta);

    // Se retira al llegar al footer para no tapar los enlaces legales.
    const footer = document.querySelector("footer");
    const footerObserver = footer
      ? new IntersectionObserver(([entry]) => setFooterInView(entry.isIntersecting), { threshold: 0 })
      : null;
    if (footer && footerObserver) footerObserver.observe(footer);

    return () => {
      ctaObserver.disconnect();
      footerObserver?.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-16 z-40 border-t border-outline-variant bg-clinical-white/95 shadow-lift backdrop-blur transition-transform duration-300 motion-reduce:transition-none md:bottom-0 ${
        visible ? "translate-y-0" : "pointer-events-none translate-y-[120%]"
      }`}
    >
      <div className="container-grid flex items-center gap-3 py-2.5 md:gap-5 md:py-3">
        <div className="hidden h-12 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-surface-muted sm:flex">
          <ProductVisual product={product} className="h-10 w-9" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-primary md:text-base">{product.name}</p>
          <p className="text-sm font-bold text-primary md:text-base">{product.price}€</p>
        </div>
        <AddToCartButton
          label="Guardar en mi plan"
          addedLabel="Guardado"
          note={null}
          size="sm"
          className="shrink-0 [&>button]:w-auto [&>button]:px-5"
        />
      </div>
    </div>
  );
}
