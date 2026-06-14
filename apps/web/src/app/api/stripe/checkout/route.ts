import { NextResponse } from "next/server";
import { getStripe, stripePriceIds } from "@/lib/stripe/config";

export async function GET() {
  const stripe = getStripe();
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  if (!stripe || !stripePriceIds.pro) {
    return NextResponse.json({
      status: "pendiente_configuracion",
      message: "Configura STRIPE_SECRET_KEY y STRIPE_PRO_PRICE_ID para crear una sesión de pago real.",
    });
  }

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    line_items: [{ price: stripePriceIds.pro, quantity: 1 }],
    success_url: `${appUrl}/dashboard?checkout=success`,
    cancel_url: `${appUrl}/pricing?checkout=cancelled`,
  });

  return NextResponse.redirect(session.url ?? `${appUrl}/pricing`);
}
