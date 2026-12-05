import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "./ui/button";
import { cn } from "@/lib/utils";

function CTA() {
  return (
    <section className="bg-[#f8f9fd] overflow-hidden">
      <div className="container">
        <div className="flex flex-col lg:flex-row-reverse">
          {/* Image — bleeds to the right edge on desktop */}
          <div className="relative h-72 w-full lg:h-auto lg:w-1/2 shrink-0 overflow-hidden">
            <Image
              src="https://images.pexels.com/photos/20333030/pexels-photo-20333030.jpeg"
              alt="A young woman empowered through The Bancey Foundation programmes"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-center"
              priority={false}
            />
          </div>

          {/* Copy */}
          <div className="flex flex-1 flex-col items-start justify-center gap-6 py-12 pr-0 lg:py-20 lg:pr-16">
            <h2 className="font-heading text-[1.75rem] leading-tight font-bold md:text-[2.25rem] xl:text-[2.75rem]">
              Join us in creating <br className="hidden lg:block" />
              lasting change.
            </h2>
            <p className="max-w-md text-base leading-relaxed text-muted-foreground">
              Every contribution — big or small — helps us empower young people,
              advance gender equity, and build climate-resilient communities
              across Ghana and Africa.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/donate"
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "px-10",
                )}
              >
                Donate now
              </Link>
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ variant: "ghost-cta", size: "lg" }),
                )}
              >
                Get involved
                <span
                  aria-hidden="true"
                  className="inline-block translate-x-0 opacity-60 transition-all duration-200 group-hover/ghost:translate-x-1 group-hover/ghost:opacity-100"
                >
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTA;
