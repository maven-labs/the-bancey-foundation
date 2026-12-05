import { notFound } from "next/navigation";
import Image from "next/image";
import PageHeader from "@/components/ui/page-header";
import MentorshipRegistrationForm from "@/components/mentorship-registration-form";
import { getProgramBySlug, getAllProgramSlugs } from "@/lib/hygraph";

export async function generateStaticParams() {
  const slugs = await getAllProgramSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = await getProgramBySlug(slug);
  if (!program) return {};
  return {
    title: `${program.title} | The Bancey Foundation`,
    description: program.description,
  };
}

async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = await getProgramBySlug(slug);

  if (!program) notFound();

  return (
    <>
      <PageHeader title={program.title} />

      {program.image && (
        <section className="relative h-72 md:h-[480px] overflow-hidden">
          <Image
            src={program.image.url}
            alt={program.title}
            fill
            sizes="100vw"
            className="object-cover object-center"
            priority
          />
        </section>
      )}

      <section className="py-12 lg:py-20">
        <div className="container max-w-4xl">
          <p className="text-base lg:text-lg text-muted-foreground">
            {program.description}
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-20 bg-muted/40">
        <div className="container max-w-4xl">
          <MentorshipRegistrationForm />
        </div>
      </section>
    </>
  );
}

export default ProgramDetailPage;
