import Link from "next/link";
import type { ArticleCard } from "@/lib/hygraph";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function ArticleCard({ article }: { article: ArticleCard }) {
  return (
    <div className="group relative w-[292.75px] md:w-65 lg:w-89 xl:w-83 flex-none shrink-0">
      <div className="aspect-3/2 overflow-hidden">
        <img
          src={article.heroImage.url}
          alt={article.title}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-all duration-300 ease-in-out"
        />
      </div>
      <div className="pt-5 pb-3 xl:pt-8 xl:pb-4 flex flex-col gap-2 xl:gap-4">
        <div className="flex items-center flex-nowrap gap-1">
          <span className="text-xs leading-none text-muted-foreground uppercase truncate">
            {article.category}
          </span>
          <span className="text-xs text-muted-foreground uppercase">-</span>
          <span className="shrink-0 text-xs text-muted-foreground uppercase">
            {formatDate(article.publishedOn)}
          </span>
        </div>
        <Link href={`/impact-stories/${article.slug}`}>
          <span className="absolute inset-0"></span>
          <p className="text-base xl:text-2xl leading-5 xl:leading-7.5 font-semibold line-clamp-2">
            <span className="animate-underline pb-[2px]">{article.title}</span>
          </p>
        </Link>
        {article.subtitle && (
          <div className="text-sm xl:text-base text-muted-foreground leading-4.5 xl:leading-5 line-clamp-2">
            <span>{article.subtitle}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default ArticleCard;
