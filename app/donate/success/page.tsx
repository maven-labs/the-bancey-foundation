import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Thank You | The Bancey Foundation",
};

interface VerifyResponse {
  status: string;
  amount: number;
  currency: string;
  reference: string;
  full_name: string;
}

async function verifyPayment(reference: string): Promise<VerifyResponse | null> {
  try {
    const baseUrl =
      process.env.NEXT_PUBLIC_BASE_URL ??
      (process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "http://localhost:3000");

    const res = await fetch(
      `${baseUrl}/api/paystack/verify?reference=${encodeURIComponent(reference)}`,
      { cache: "no-store" },
    );

    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export default async function DonateSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ reference?: string; trxref?: string }>;
}) {
  const { reference, trxref } = await searchParams;
  const ref = reference ?? trxref ?? "";

  const payment = ref ? await verifyPayment(ref) : null;
  const success = payment?.status === "success";

  return (
    <main className="min-h-[70vh] flex items-center">
      <section className="py-20 lg:py-32 w-full">
        <div className="container max-w-2xl text-center">
          {success ? (
            <>
              {/* Success icon */}
              <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-10 w-10 text-primary"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </div>

              <h1 className="font-heading text-3xl font-semibold leading-tight lg:text-4xl">
                Thank you{payment.full_name ? `, ${payment.full_name.split(" ")[0]}` : ""}!
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Your donation of{" "}
                <span className="font-semibold text-foreground">
                  {payment.currency} {payment.amount.toLocaleString()}
                </span>{" "}
                has been received. You'll get a receipt at your email shortly.
              </p>
              <p className="mt-3 text-sm text-muted-foreground">
                Reference: <span className="font-mono">{payment.reference}</span>
              </p>
            </>
          ) : (
            <>
              <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-10 w-10 text-muted-foreground"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 8v4M12 16h.01" />
                </svg>
              </div>
              <h1 className="font-heading text-3xl font-semibold leading-tight lg:text-4xl">
                Payment not confirmed
              </h1>
              <p className="mt-4 text-muted-foreground">
                We couldn't verify your payment. If you were charged, please
                contact us at{" "}
                <a
                  href="mailto:contact@thebanceyfoundation.org"
                  className="underline underline-offset-2 hover:text-foreground"
                >
                  contact@thebanceyfoundation.org
                </a>{" "}
                with your reference number and we'll sort it out.
              </p>
            </>
          )}

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/" className={buttonVariants({ variant: "default", size: "lg" })}>
              Back to home
            </Link>
            <Link href="/donate" className={buttonVariants({ variant: "outline", size: "lg" })}>
              Donate again
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
