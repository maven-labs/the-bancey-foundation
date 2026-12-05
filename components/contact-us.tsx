import { SOCIAL } from "@/lib/contact";
import Link from "next/link";
import SectionHeader from "./ui/section-header";

function ContactUs() {
  return (
    <section>
      <div className="py-6 md:py-8 lg:py-12">
        <div className="container">
          <div className="flex flex-col">
            <SectionHeader title="Connect With Us" />
          </div>
          <div className="relative grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-y-0 gap-4 md:gap-6 lg:gap-8 pt-2 lg:pt-8">
            <div className="col-span-full lg:col-span-6">
              <p className="md:text-lg lg:text-xl">
                Stay in touch and connect with The Bancey Foundation
              </p>
            </div>
            <div className="col-span-full lg:col-span-6 grid md:grid-cols-2 lg:divide-x divide-border">
              <div className="flex flex-col">
                <div className="pt-2 mt-9 md:pt-0 md:mt-0">
                  <ul className="text-primary font-normal lg:text-xl">
                    <li className="hover:underline">
                      <Link href="/contact">Contact &amp; Connect</Link>
                    </li>
                    <li className="hover:underline">
                      <Link href="/donate">Support Our Work</Link>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="flex flex-col md:ml-4">
                <div className="pt-2 mt-9 md:pt-0 md:mt-0">
                  <ul className="text-primary font-normal lg:text-xl">
                    <li className="hover:underline">
                      <Link href={SOCIAL.facebook.href} target="_blank" rel="noopener noreferrer">Facebook</Link>
                    </li>
                    <li className="hover:underline">
                      <Link href={SOCIAL.x.href} target="_blank" rel="noopener noreferrer">X</Link>
                    </li>
                    <li className="hover:underline">
                      <Link href={SOCIAL.instagram.href} target="_blank" rel="noopener noreferrer">Instagram</Link>
                    </li>
                    <li className="hover:underline">
                      <Link href={SOCIAL.linkedin.href} target="_blank" rel="noopener noreferrer">LinkedIn</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactUs;
