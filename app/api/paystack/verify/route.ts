import { NextRequest, NextResponse } from "next/server";

const PAYSTACK_SECRET_KEY = process.env.PAYSTACK_SECRET_KEY;

export async function GET(req: NextRequest) {
  const reference = req.nextUrl.searchParams.get("reference");

  if (!reference) {
    return NextResponse.json({ error: "Missing reference." }, { status: 400 });
  }

  if (!PAYSTACK_SECRET_KEY) {
    return NextResponse.json({ error: "Payment service not configured." }, { status: 500 });
  }

  try {
    const res = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      {
        headers: { Authorization: `Bearer ${PAYSTACK_SECRET_KEY}` },
        next: { revalidate: 0 },
      },
    );

    const data = (await res.json()) as {
      status: boolean;
      message: string;
      data?: {
        status: string; // "success" | "failed" | "abandoned"
        amount: number; // in pesewas
        currency: string;
        reference: string;
        metadata?: {
          full_name?: string;
          message?: string;
        };
      };
    };

    if (!data.status || !data.data) {
      return NextResponse.json({ error: data.message }, { status: 502 });
    }

    return NextResponse.json({
      status: data.data.status,
      amount: data.data.amount / 100, // convert pesewas → GHS
      currency: data.data.currency,
      reference: data.data.reference,
      full_name: data.data.metadata?.full_name ?? "",
      message: data.data.metadata?.message ?? "",
    });
  } catch {
    return NextResponse.json({ error: "Verification failed." }, { status: 502 });
  }
}
