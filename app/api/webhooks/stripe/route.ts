import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { prisma } from '@/lib/prisma';
import Stripe from 'stripe';

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get('stripe-signature')!;

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  switch (event.type) {
    case 'customer.subscription.created':
    case 'customer.subscription.updated': {
      const sub = event.data.object as Stripe.Subscription;
      const customerId = sub.customer as string;
      const active = sub.status === 'active';
      const periodEnd = (sub as Stripe.Subscription & { current_period_end?: number }).current_period_end;
      await prisma.user.updateMany({
        where: { stripeCustomerId: customerId },
        data: {
          membershipTier: active ? 'premium' : 'free',
          membershipExpiresAt: active && periodEnd
            ? new Date(periodEnd * 1000)
            : null,
        },
      });
      break;
    }
    case 'customer.subscription.deleted': {
      const sub = event.data.object as Stripe.Subscription;
      await prisma.user.updateMany({
        where: { stripeCustomerId: sub.customer as string },
        data: { membershipTier: 'free', membershipExpiresAt: null },
      });
      break;
    }
  }

  return NextResponse.json({ received: true });
}
