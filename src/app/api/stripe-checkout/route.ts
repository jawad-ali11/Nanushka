import { NextResponse } from "next/server";
import Stripe from "stripe";
const stripe = new Stripe(
  "sk_test_51RybyE4lijgetiE4MRTQ0ctKiBRUFHGuMT2byoqWfLQNRw0GVhRKYqHnyx7AOMfexlCSpL9ai5UfLr5mzKnYL13O00yZYJptjr",
  {  apiVersion: "2025-07-30.basil" }
);

type CartItem = {
  productTitle: string;
  productPrice: number | string;
  Quantity: number;
};
export async function POST(request: Request) {
  try {
    const body = await request.json(); 
    const cartItems = body.cartItems;

    const line_items = cartItems.map((item: CartItem) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.productTitle,
        },
        unit_amount: Number(String(item.productPrice).replace(/[^0-9.]/g, "")) * 100, 
      },
      quantity: item.Quantity,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      success_url: "https://example.com/success",
      cancel_url: "https://example.com/cancel",
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.log(err);
    return NextResponse.json({ error: "Stripe session creation failed" }, { status: 500 });
  }
}
