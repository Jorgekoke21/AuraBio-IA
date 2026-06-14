import type { Product, RecommendationItem, RecommendationResult, RiskFlag } from "../types";
import { isSupplementSlugAllowed } from "../recommendation-engine/safety-rules";

export function getRecommendedProducts(products: Product[], result: RecommendationResult | null | undefined) {
  if (!result) return [];
  const supplementSlugs = new Set(result.recommendations.map((item) => item.supplement.slug));
  return products.filter((product) => supplementSlugs.has(product.supplementSlug));
}

export function isProductRecommended(product: Product, result: RecommendationResult | null | undefined) {
  return Boolean(result?.recommendations.some((item) => item.supplement.slug === product.supplementSlug));
}

export function getProductRecommendationMatch(
  product: Product,
  result: RecommendationResult | null | undefined,
): RecommendationItem | null {
  return result?.recommendations.find((item) => item.supplement.slug === product.supplementSlug) ?? null;
}

export function isProductAllowedForFlags(product: Product, flags: RiskFlag[]) {
  return isSupplementSlugAllowed(product.supplementSlug, flags);
}
