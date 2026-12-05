import ArticleCard from "./ui/article-card";
import SectionHeader from "./ui/section-header";
import { getArticles } from "@/lib/hygraph";
import Link from "next/link";
import { buttonVariants } from "./ui/button";

async function Stories() {
  const articles = await getArticles(6);

  return (
    <section>
      <div className="py-6 md:py-8 lg:py-12">
        <div className="container">
          <SectionHeader
            title="Latest Stories & Events"
            action={
              <Link
                href="/impact-stories"
                className={buttonVariants({ variant: "link", size: "lg" })}
              >
                View All
              </Link>
            }
          />
        </div>
        {articles.length === 0 ? (
          <div className="container mt-12">
            <p className="text-muted-foreground text-sm">Stories coming soon.</p>
          </div>
        ) : (
          <div className="relative mt-12">
            <div className="flex gap-x-4 overflow-x-auto scroll-smooth px-5 sm:px-8 lg:px-[calc((100vw-1024px)/2+2rem)] xl:px-[calc((100vw-1536px)/2+2rem)] no-scrollbar">
              {articles.map((article) => (
                <ArticleCard article={article} key={article.slug} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Stories;
