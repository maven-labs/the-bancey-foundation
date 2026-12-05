import Image from "next/image";
import Link from "next/link";
import { getArticles, type ArticleCard } from "@/lib/hygraph";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

async function AllStories() {
  const articles = await getArticles(20);

  if (articles.length === 0) {
    return (
      <div className="py-12 container">
        <p className="text-muted-foreground">
          No stories published yet — check back soon.
        </p>
      </div>
    );
  }

  return (
    <div>
      {articles.length > 0 && (
        <section>
          <div className="py-6 md:py-8 lg:py-12">
            <div className="container">
              <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4 xl:gap-6">
                {articles.map((article) => (
                  <article
                    className="group relative w-full flex flex-col cursor-pointer"
                    key={article.slug}
                  >
                    <div className="mb-2 lg:mb-3">
                      <div className="aspect-3/2 overflow-hidden">
                        <Image
                          src={article.heroImage.url}
                          alt={article.title}
                          width={article.heroImage.width}
                          height={article.heroImage.height}
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-all duration-300 ease-in-out"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <span className="text-sm font-medium text-primary">
                        {article.category}
                      </span>
                      <Link
                        href={`/impact-stories/${article.slug}`}
                        className="after:absolute after:inset-0 after:z-10"
                      >
                        <h4 className="font-heading font-semibold text-lg leading-tight mb-1 line-clamp-2">
                          <span className="animate-underline pb-[2px]">{article.title}</span>
                        </h4>
                      </Link>
                      <div className="mt-auto pt-4">
                        <span className="text-sm text-muted-foreground">
                          {formatDate(article.publishedOn)}
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default AllStories;
