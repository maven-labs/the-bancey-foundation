import Image from "next/image";
import Link from "next/link";
import SectionHeader from "./ui/section-header";
import { buttonVariants } from "./ui/button";
import { cn } from "@/lib/utils";

function WaysToGive() {
  return (
    <section>
      <div className="py-6 md:py-8 lg:py-12">
        <div className="container">
          <div className="flex flex-col">
            <SectionHeader title="Ways To Give" />
          </div>
          <div className="relative grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-4 md:gap-6 lg:gap-8 mt-4 md:mt-6 pt-2 lg:pt-8">
            <div className="col-span-full lg:col-span-6">
              <figure className="relative aspect-3/2 overflow-hidden">
                <Image
                  className="object-cover object-center transition-all duration-400 ease-in-out scale-[103%]"
                  src="/images/happy-joyful-muslim-businesswoman-posing-outside.jpg"
                  alt="A young woman smiling outdoors, representing the communities The Bancey Foundation serves"
                  fill
                />
              </figure>
            </div>
            <div className="col-span-full lg:col-span-6 flex flex-col justify-center">
              <h3 className="text-2xl md:text-[1.75rem] md:-tracking-[0.02em] md:leading-[1.15] lg:text-[2rem] 2xl:text-4xl tracking-tight leading-[1.15]">
                Your generosity powers leadership development, environmental
                action, and life-changing opportunities for young people across
                Ghana
              </h3>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
                <Link
                  href="/donate"
                  className={cn(
                    buttonVariants({ variant: "default", size: "lg" }),
                  )}
                >
                  Donate now
                </Link>
                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ variant: "link", size: "lg" }),
                  )}
                >
                  Become a partner
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WaysToGive;
