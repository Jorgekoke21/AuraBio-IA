import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { AppShell } from "@aurabio/ui/layout/site-header";
import {
  ProductAccordions,
  ProductBenefitsList,
  ProductEvidenceSection,
  ProductRoutineSection,
  ProductSafetySection,
  RelatedProducts,
} from "@aurabio/ui/marketplace/product-detail-sections";
import { ProductBuyBar } from "@aurabio/ui/marketplace/product-buy-bar";
import { ProductGallery } from "@aurabio/ui/marketplace/product-gallery";
import { ProductGlancePanel } from "@aurabio/ui/marketplace/product-glance-panel";
import { ProductPlanBanner } from "@aurabio/ui/marketplace/product-plan-banner";
import { ProductPurchasePanel } from "@aurabio/ui/marketplace/product-purchase-panel";
import { products } from "@aurabio/core/data/products";

type ProductDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <AppShell>
      {/* pb extra para que la barra de conversión fija no tape el final del contenido */}
      <main className="container-grid pb-28 pt-8 md:pt-10">
        <Link
          href="/marketplace"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-on-surface-variant transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Volver a la tienda
        </Link>

        <ProductPlanBanner product={product} />

        <section
          className="grid grid-cols-[minmax(0,1fr)] items-start gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12"
          aria-label="Resumen del producto"
        >
          <ProductGallery product={product} />
          <ProductPurchasePanel product={product} />
        </section>

        <div className="mt-12 space-y-12 md:mt-16 md:space-y-16">
          <ProductGlancePanel product={product} />

          <ProductEvidenceSection product={product} />

          <ProductRoutineSection product={product} />

          <section className="grid gap-6 lg:grid-cols-[3fr_2fr]" aria-label="Beneficios y seguridad">
            <ProductBenefitsList product={product} />
            <ProductSafetySection product={product} />
          </section>

          <ProductAccordions product={product} />

          <RelatedProducts product={product} />
        </div>
      </main>
      <ProductBuyBar product={product} />
    </AppShell>
  );
}
