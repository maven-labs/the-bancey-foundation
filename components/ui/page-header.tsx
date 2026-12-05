import Image from "next/image";

interface PageHeaderProps {
  prefix?: string;
  title: string;
  image?: string;
}

function PageHeader({ prefix, title, image }: PageHeaderProps) {
  if (image) {
    // Full-bleed image header — title overlaid bottom-left over a gradient.
    return (
      <section className="relative w-full" style={{ aspectRatio: "5 / 2" }}>
        <Image
          src={image}
          alt=""
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="container pb-8 md:pb-10 lg:pb-14">
            {prefix && (
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                {prefix}
              </p>
            )}
            <h1 className="max-w-3xl font-heading text-[2rem] font-normal leading-[1.1] tracking-tight text-white md:text-5xl lg:text-[3.5rem]">
              {title}
            </h1>
          </div>
        </div>
      </section>
    );
  }

  // No image — dark header so the transparent navbar remains readable.
  // Swap in a real photo later by passing the image prop.
  return (
    <section className="relative bg-[#0f1117]">
      <div className="pt-28 pb-10 md:pt-36 md:pb-14">
        <div className="container">
          {prefix && (
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              {prefix}
            </p>
          )}
          <h1 className="max-w-3xl font-heading text-[2rem] font-normal leading-[1.1] tracking-tight text-white md:text-5xl lg:text-[3.5rem]">
            {title}
          </h1>
        </div>
      </div>
    </section>
  );
}

export default PageHeader;
