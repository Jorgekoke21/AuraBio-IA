import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe/config";

export async function POST(request: Request) {
  const stripe = getStripe();
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const body = await request.text();
  const signature = (await headers()).get("stripe-signature");

  if (!stripe || !webhookSecret || !signature) {
    return NextResponse.json({ status: "pendiente_configuracion", message: "Webhook de Stripe pendiente de configurar." });
  }

  try {
    const event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    return NextResponse.json({ received: true, type: event.type });
  } catch {
    return NextResponse.json({ error: "Firma de Stripe no válida" }, { status: 400 });
  }
}
