import { NextRequest, NextResponse } from "next/server";

const PAYSTACK_SECRET_KEY = process.env.PAYSTACK_SECRET_KEY;

export async function POST(req: NextRequest) {
  if (!PAYSTACK_SECRET_KEY) {
    return NextResponse.json(
      { error: "Payment service not configured." },
      { status: 500 },
    );
  }

  let body: {
    email: string;
    amount: number; // in GHS (whole number)
    firstName: string;
    lastName: string;
    message?: string;
  };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { email, amount, firstName, lastName, message } = body;

  if (!email || !amount || !firstName || !lastName) {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
  }

  if (amount < 1 || amount > 100000) {
    return NextResponse.json(
      { error: "Amount must be between GHS 1 and GHS 100,000." },
      { status: 400 },
    );
  }

  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL ??
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

  try {
    const res = await fetch("https://api.paystack.co/transaction/initialize", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${PAYSTACK_SECRET_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        // Paystack expects amount in lowest currency unit (kobo/pesewas)
        // GHS uses pesewas: 1 GHS = 100 pesewas
        amount: Math.round(amount * 100),
        currency: "GHS",
        callback_url: `${baseUrl}/donate/success`,
        metadata: {
          full_name: `${firstName} ${lastName}`,
          message: message ?? "",
          custom_fields: [
            { display_name: "Full Name", variable_name: "full_name", value: `${firstName} ${lastName}` },
            { display_name: "Message", variable_name: "message", value: message ?? "" },
          ],
        },
      }),
    });

    const data = (await res.json()) as {
      status: boolean;
      message: string;
      data?: { authorization_url: string; reference: string };
    };

    if (!data.status || !data.data) {
      return NextResponse.json(
        { error: data.message ?? "Failed to initialise payment." },
        { status: 502 },
      );
    }

    return NextResponse.json({
      authorization_url: data.data.authorization_url,
      reference: data.data.reference,
    });
  } catch {
    return NextResponse.json(
      { error: "Could not reach payment provider. Please try again." },
      { status: 502 },
    );
  }
}
