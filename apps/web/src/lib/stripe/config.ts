import Stripe from "stripe";

export const stripePriceIds = {
  pro: process.env.STRIPE_PRO_PRICE_ID ?? "",
  premium: process.env.STRIPE_PREMIUM_PRICE_ID ?? "",
};

export function getStripe() {
  if (!process.env.STRIPE_SECRET_KEY) return null;
  return new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2026-05-27.dahlia",
  });
}
