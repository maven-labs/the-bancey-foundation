import Link from "next/link";
import { buttonVariants } from "./ui/button";
import SectionHeader from "./ui/section-header";
import Image from "next/image";
import { Icons } from "./ui/icons";

function AboutUs() {
  return (
    <section>
      <div className="py-12 lg:py-20 xl:py-28">
        <div className="container">
          <SectionHeader title="The Foundation" />
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-34">
            {/* Image */}
            <div className="relative flex-1 aspect-video overflow-hidden">
              <Image
                src="https://eu-west-2.graphassets.com/cmh9c5mp1008u01upato95unp/cmwn9ecwyq1l206mec3or4h50"
                alt="A young woman empowered through The Bancey Foundation programmes"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-center"
              />
            </div>

            {/* Text */}
            <div className="block flex-1">
              <p className="text-base lg:text-lg">
                The Bancey Foundation (TBF) is an organization dedicated to
                creating positive change through education, climate action and
                social innovation.
              </p>
              <p className="text-base lg:text-lg mt-4">
                We cultivate transformative leadership, advance environmental
                sustainability, and create equitable opportunities so that every
                individual can thrive and contribute to build a more just and
                resilient future for all.
              </p>
              <div className="mt-6">
                <Link
                  href="/about"
                  className={buttonVariants({
                    variant: "link",
                    size: "lg",
                  })}
                >
                  Learn More
                  <Icons.arrowRight className="hidden group-hover:inline-block" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutUs;
