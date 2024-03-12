import { stripe } from "@/lib/stripe";

export async function getStripPrices() {
  const prices = await stripe.prices.list({
    product: process.env.NEXT_DRAGGLE_PRODUCT_ID,
    active: true,
  });
  return prices;
}
