import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/ui/page-header";
import { getPrograms } from "@/lib/hygraph";

export const metadata = {
  title: "Programs | The Bancey Foundation",
  description:
    "Explore The Bancey Foundation's programmes empowering communities across Ghana and Africa.",
};

async function ProgramsPage() {
  const programs = await getPrograms();

  return (
    <>
      <PageHeader
        title="Our Programs"
      />

      <section className="py-12 lg:py-20">
        <div className="container">
          {programs.length === 0 ? (
            <p className="text-muted-foreground">Programs coming soon.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {programs.map((program) => (
                <Link
                  key={program.id}
                  href={`/programs/${program.slug}`}
                  className="group relative block aspect-3/2 w-full overflow-hidden"
                >
                  <Image
                    src={program.image.url}
                    alt={program.title}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-b from-black/5 via-black/20 to-black/85" />
                  <div className="absolute inset-0 flex items-end p-4 md:p-6">
                    <div className="max-w-2xl text-white">
                      <h2 className="text-xl md:text-[1.375rem] xl:text-3xl font-heading font-semibold underline-offset-4 group-hover:underline">
                        {program.title}
                      </h2>
                      <p className="mt-2 text-sm md:text-base line-clamp-2">
                        {program.description}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default ProgramsPage;
