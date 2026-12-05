import { TBF_EMAIL, TBF_PHONE_NUMBERS } from "@/lib/contact";
import Link from "next/link";

const CONTACT_SECTIONS = [
  {
    heading: "Give with us",
    body: "Support the work of The Bancey Foundation and help us create equitable opportunities for young people across Ghana.",
    links: [
      { label: "Support a cause", href: "/donate" },
      // { label: "Become a partner", href: "/contact" },
    ],
  },
  {
    heading: "Call us",
    body: "Our team is available to answer questions about our programmes, partnerships, and how to get involved.",
    links: [
      {
        label: TBF_PHONE_NUMBERS.primary,
        href: `tel:${TBF_PHONE_NUMBERS.primary}`,
      },
      {
        label: TBF_PHONE_NUMBERS.secondary,
        href: `tel:${TBF_PHONE_NUMBERS.secondary}`,
      },
    ],
  },
  {
    heading: "Email us",
    body: "For general enquiries, media requests, or volunteer opportunities, reach us by email and we will respond promptly.",
    links: [
      {
        label: TBF_EMAIL,
        href: `mailto:${TBF_EMAIL}`,
      },
    ],
  },
];

function GettingInvolved() {
  return (
    <section>
      <div className="py-6 md:py-8 lg:py-12">
        <div className="container">
          <div className="relative grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-4 md:gap-6 lg:gap-8 border-t-3 border-foreground pt-2 lg:pt-8">
            <div className="col-span-full xl:col-span-3 text-xl md:text-[1.375rem] xl:text-[2rem] leading-6 md:leading-6.25 xl:leading-9 font-heading font-semibold">
              Getting Involved
            </div>
            <div className="col-span-full xl:col-span-9">
              <ul className="grid md:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
                {CONTACT_SECTIONS.map((section) => (
                  <li
                    key={section.heading}
                    className="pb-4 md:pb-6 lg:pb-8 flex flex-col border-b"
                  >
                    <h4 className="font-semibold mb-3">{section.heading}</h4>
                    <p className="text-sm text-muted-foreground">
                      {section.body}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {section.links.map((link) => (
                        <li key={link.href} className="text-sm">
                          <Link
                            href={link.href}
                            className="text-primary hover:underline break-all"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default GettingInvolved;
