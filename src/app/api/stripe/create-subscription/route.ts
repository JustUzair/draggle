import { db } from "@/lib/db";
import { stripe } from "@/lib/stripe";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { customerId, priceId } = await req.json();
  if (!customerId || !priceId) {
    return new NextResponse("Either priceID or customerID is missing", {
      status: 400,
    });
  }
  const subscriptionExists = await db.agency.findFirst({
    where: {
      customerId: customerId,
    },
    include: {
      Subscription: true,
    },
  });
  try {
    if (
      subscriptionExists?.Subscription?.subscritiptionId &&
      subscriptionExists?.Subscription?.active
    ) {
      if (!subscriptionExists?.Subscription?.subscritiptionId) {
        throw new Error(
          "Could not find subscription id to update the subscription data"
        );
      }
      console.log("Updating the subscription... 🟡");
      const currentSubscriptionDetails = await stripe.subscriptions.retrieve(
        subscriptionExists?.Subscription?.subscritiptionId
      );

      const subscription = await stripe.subscriptions.update(
        subscriptionExists.Subscription.subscritiptionId,
        {
          items: [
            {
              id: currentSubscriptionDetails.items.data[0].id,
              deleted: true,
            },
            { price: priceId },
          ],
          expand: ["latest_invoice.payment_intent"],
        }
      );
      return NextResponse.json(
        {
          subscriptionId: subscription.id,
          clientSecret:
            // @ts-ignore
            subscription.latest_invoice.payment_intent.client_secret,
        },
        { status: 200 }
      );
    } else {
      console.log("Creating the subscription... 🟢");
      const subscription = await stripe.subscriptions.create({
        customer: customerId,
        items: [
          {
            price: priceId,
          },
        ],
        payment_behavior: "default_incomplete",
        payment_settings: { save_default_payment_method: "on_subscription" },
        expand: ["latest_invoice.payment_intent"],
      });
      return NextResponse.json({
        subscriptionId: subscription.id,
        //@ts-ignore
        clientSecret: subscription.latest_invoice.payment_intent.client_secret,
      });
    }
  } catch (error) {
    console.log("🔴 Error", error);
    return new NextResponse("Internal Server Error", {
      status: 500,
    });
  }
}
