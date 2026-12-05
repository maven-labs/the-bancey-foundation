import type { Metadata } from "next";
import PageHeader from "@/components/ui/page-header";
import DonateForm from "@/components/donate-form";

export const metadata: Metadata = {
  title: "Donate | The Bancey Foundation",
  description:
    "Support The Bancey Foundation. Your donation empowers young people, advances gender equity, and builds climate-resilient communities across Ghana.",
};

export default function DonatePage() {
  return (
    <main>
      <PageHeader prefix="Support Us" title="Make a Donation" />

      <section className="py-12 lg:py-20">
        <div className="container">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
            {/* Left — context */}
            <div className="flex flex-1 flex-col gap-6">
              <h2 className="font-heading text-2xl font-semibold leading-snug lg:text-3xl">
                Every contribution creates lasting change.
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground lg:text-lg">
                Your donation directly funds mentorship programmes, gender equity
                initiatives, and climate education for communities across Ghana
                and Africa.
              </p>

              <div className="flex flex-col gap-4 mt-2">
                {[
                  { amount: "GHS 50", impact: "Provides learning materials for one student for a term." },
                  { amount: "GHS 100", impact: "Sponsors a young woman's participation in a skills workshop." },
                  { amount: "GHS 200", impact: "Funds a community climate education session." },
                  { amount: "GHS 500", impact: "Supports a mentee through a full mentorship cycle." },
                ].map(({ amount, impact }) => (
                  <div key={amount} className="flex gap-4 items-start">
                    <span className="mt-0.5 shrink-0 text-sm font-bold text-primary w-20">
                      {amount}
                    </span>
                    <span className="text-sm text-muted-foreground leading-relaxed">
                      {impact}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 border-t pt-6">
                <p className="text-xs text-muted-foreground leading-relaxed">
                  The Bancey Foundation is a registered non-profit in Ghana
                  (Company No. 05433951). For enquiries about donations, contact{" "}
                  <a
                    href="mailto:contact@thebanceyfoundation.org"
                    className="underline underline-offset-2 hover:text-foreground transition-colors"
                  >
                    contact@thebanceyfoundation.org
                  </a>
                  .
                </p>
              </div>
            </div>

            {/* Right — form */}
            <div className="flex-1 lg:max-w-md">
              <DonateForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
