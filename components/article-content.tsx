"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { RichText } from "@graphcms/rich-text-react-renderer";
import type { Article } from "@/lib/hygraph";
import { Icons } from "./ui/icons";
import { Button, buttonVariants } from "./ui/button";
import { cn } from "@/lib/utils";

// ─── Lightbox ─────────────────────────────────────────────────────────────────

interface LightboxProps {
  photos: NonNullable<Article["photoGallery"]>;
  startIndex: number;
  onClose: () => void;
}

function Lightbox({ photos, startIndex, onClose }: LightboxProps) {
  const [index, setIndex] = useState(startIndex);

  const prev = useCallback(
    () => setIndex((i) => (i - 1 + photos.length) % photos.length),
    [photos.length],
  );
  const next = useCallback(
    () => setIndex((i) => (i + 1) % photos.length),
    [photos.length],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, prev, next]);

  const photo = photos[index];

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div
        className="relative flex h-full max-h-[90vh] w-full max-w-[90vw] items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={photo.url}
          alt={`Photo ${index + 1} of ${photos.length}`}
          fill
          sizes="90vw"
          className="object-contain"
          priority
        />
      </div>

      <button
        onClick={onClose}
        aria-label="Close"
        className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/25"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M1 1l16 16M17 1L1 17"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/40 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
        {index + 1} / {photos.length}
      </div>

      {photos.length > 1 && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous photo"
            className="absolute left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/25"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M10 2L4 8l6 6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next photo"
            className="absolute right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/25"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 2l6 6-6 6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </>
      )}
    </div>,
    document.body,
  );
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function shareUrl(platform: "x" | "facebook" | "whatsapp") {
  if (typeof window === "undefined") return "#";
  const url = encodeURIComponent(window.location.href);
  const text = encodeURIComponent(document.title);
  return {
    x: `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
    whatsapp: `https://wa.me/?text=${text}%20${url}`,
  }[platform];
}

// ─── Inline photo — single photo rendered full-width in the body ──────────────

function InlinePhoto({
  photo,
  index,
  onExpand,
}: {
  photo: NonNullable<Article["photoGallery"]>[number];
  index: number;
  onExpand: (i: number) => void;
}) {
  return (
    <figure
      className="not-prose group relative my-10 cursor-pointer overflow-hidden rounded-[4px] bg-neutral-100"
      style={{ aspectRatio: "3 / 2" }}
      onClick={() => onExpand(index)}
    >
      <Image
        src={photo.url}
        alt={`Photo ${index + 1}`}
        fill
        sizes="(max-width: 768px) 100vw, 640px"
        className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
      />
      {/* Expand icon */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onExpand(index);
        }}
        aria-label="View full size"
        className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100"
      >
        <svg
          width="13"
          height="13"
          viewBox="0 0 14 14"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M8.5 1H13v4.5M13 1l-5.5 5.5M5.5 13H1V8.5M1 13l5.5-5.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </figure>
  );
}

// ─── Left sidebar — metadata + horizontal share (combined) ───────────────────

// Each metadata section sits below a thick foreground-coloured top border.
function MetaSection({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="first:pt-0 pt-4 pb-6">
      <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-foreground">
        {label}
      </p>
      {children}
    </div>
  );
}

function MetaSidebar({ article }: { article: Article }) {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      /* silent */
    }
  };

  return (
    <aside className="sticky top-24 hidden self-start lg:block divide-y-2 divide-foreground">
      <div className="flex flex-col space-y-0">
        {/* Published */}
        <MetaSection label="Published">
          <time
            dateTime={article.publishedOn}
            className="text-[13px] font-medium text-neutral-700"
          >
            {formatDate(article.publishedOn)}
          </time>
        </MetaSection>

        {/* Category */}
        <MetaSection label="Category">
          <p className="text-[13px] font-medium text-neutral-700">
            {article.category}
          </p>
        </MetaSection>

        {/* Location — optional */}
        {article.location && (
          <MetaSection label="Location">
            <p className="text-[13px] font-medium text-neutral-700">
              {article.location}
            </p>
          </MetaSection>
        )}

        {/* Reading time — optional */}
        {article.readingTime && (
          <MetaSection label="Read length">
            <p className="text-[13px] font-medium text-neutral-700">
              {article.readingTime} min
            </p>
          </MetaSection>
        )}
      </div>

      {/* Authored by */}
      {article.author && (
        <MetaSection label="Authored by">
          <div className="flex items-center gap-2.5">
            {article.author.photo ? (
              <Image
                src={article.author.photo.url}
                alt={article.author.name}
                width={36}
                height={36}
                className="h-9 w-9 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[13px] font-semibold text-primary">
                {article.author.name[0].toUpperCase()}
              </div>
            )}
            <div>
              <p className="text-[13px] font-semibold text-neutral-900">
                {article.author.name}
              </p>
              <p className="text-[11px] text-neutral-500">
                {article.author.role}
              </p>
            </div>
          </div>
          {article.author.bio && (
            <p className="mt-3 text-[11px] leading-relaxed text-neutral-400">
              {article.author.bio}
            </p>
          )}
        </MetaSection>
      )}

      {/* Share */}
      <MetaSection label="Share">
        <div className="flex items-center gap-2 flex-wrap">
          {(["x", "facebook", "whatsapp"] as const).map((platform) => {
            const Icon = Icons[platform as keyof typeof Icons];
            const labels = {
              x: "Share on X",
              facebook: "Share on Facebook",
              whatsapp: "Share on WhatsApp",
            };
            return (
              <Link
                key={platform}
                href={shareUrl(platform)}
                aria-label={labels[platform]}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "icon" }),
                )}
              >
                <Icon className="size-4" />
              </Link>
            );
          })}
          <Button
            onClick={handleCopy}
            aria-label="Copy link"
            variant="outline"
            size="icon"
          >
            <Icons.copy className="size-4" />
          </Button>
        </div>
      </MetaSection>
    </aside>
  );
}

// ─── Pull quote ───────────────────────────────────────────────────────────────

function PullQuote({ text, source }: { text: string; source: string }) {
  return (
    <blockquote className="not-prose my-12 border-0">
      <span
        aria-hidden="true"
        className="mb-3 block select-none text-[80px] leading-[0.75] text-neutral-200"
        style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
      >
        &ldquo;
      </span>
      <p
        className="text-[24px] font-normal italic leading-[1.45] text-neutral-900"
        style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
      >
        {text}
        <span
          aria-hidden="true"
          className="ml-1 inline align-[-0.2em] text-[40px] leading-none not-italic text-neutral-200"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
        >
          &rdquo;
        </span>
      </p>
      {source && (
        <footer className="mt-5 text-[11px] font-semibold uppercase tracking-widest text-neutral-400">
          {source}
        </footer>
      )}
    </blockquote>
  );
}

// ─── References ───────────────────────────────────────────────────────────────

function References({ references }: { references: Article["references"] }) {
  if (!references?.length) return null;
  return (
    <section className="not-prose mt-14 border-t border-neutral-100 pt-8">
      <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
        References
      </p>
      <ol className="space-y-3.5">
        {references.map((ref) => (
          <li key={ref.number} className="flex items-baseline gap-3">
            <span className="min-w-5 text-[11px] font-semibold tabular-nums text-neutral-400">
              {ref.number}.
            </span>
            <span className="text-[13px] leading-relaxed text-neutral-600">
              {ref.text}
              {ref.url && (
                <>
                  {" "}
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    {ref.url.replace(/^https?:\/\//, "")}
                  </a>
                </>
              )}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}

// ─── Rich text renderers ──────────────────────────────────────────────────────

const richTextRenderers = {
  p: ({ children }: { children: React.ReactNode }) => (
    <p className="mb-6 text-[17px] font-light leading-[1.8] text-neutral-800">
      {children}
    </p>
  ),
  h2: ({ children }: { children: React.ReactNode }) => (
    <h2
      className="mb-5 mt-12 text-[26px] font-normal leading-[1.3] tracking-tight text-neutral-900"
      style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
    >
      {children}
    </h2>
  ),
  h3: ({ children }: { children: React.ReactNode }) => (
    <h3 className="mb-4 mt-8 text-[19px] font-semibold leading-snug text-neutral-900">
      {children}
    </h3>
  ),
  bold: ({ children }: { children: React.ReactNode }) => (
    <strong className="font-semibold text-neutral-900">{children}</strong>
  ),
  italic: ({ children }: { children: React.ReactNode }) => (
    <em className="italic">{children}</em>
  ),
  a: ({ children, href }: { children: React.ReactNode; href?: string }) => (
    <a
      href={href}
      className="border-b border-primary/30 text-primary transition-colors hover:border-primary"
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  ),
  ul: ({ children }: { children: React.ReactNode }) => (
    <ul className="mb-6 ml-5 list-disc space-y-2 text-[17px] font-light leading-relaxed text-neutral-800">
      {children}
    </ul>
  ),
  ol: ({ children }: { children: React.ReactNode }) => (
    <ol className="mb-6 ml-5 list-decimal space-y-2 text-[17px] font-light leading-relaxed text-neutral-800">
      {children}
    </ol>
  ),
  li: ({ children }: { children: React.ReactNode }) => (
    <li className="pl-1">{children}</li>
  ),
  img: ({
    src,
    altText,
    width,
    height,
  }: {
    src?: string;
    altText?: string;
    width?: number;
    height?: number;
  }) =>
    src ? (
      <figure className="not-prose my-10">
        <div className="relative overflow-hidden rounded-sm bg-neutral-100">
          <Image
            src={src}
            alt={altText ?? ""}
            width={width ?? 1200}
            height={height ?? 630}
            className="w-full object-cover"
          />
        </div>
        {altText && (
          <figcaption className="mt-2.5 text-[12px] text-neutral-400">
            {altText}
          </figcaption>
        )}
      </figure>
    ) : null,
  blockquote: ({ children }: { children: React.ReactNode }) => (
    <blockquote className="my-8 border-l-2 border-primary/30 pl-6 text-[16px] italic leading-relaxed text-neutral-600">
      {children}
    </blockquote>
  ),
};

// ─── Main component ───────────────────────────────────────────────────────────

export default function ArticleContent({ article }: { article: Article }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const photos = article.photoGallery ?? [];
  const photoCount = Math.min(photos.length, 8);

  // Split the body AST into (photoCount + 1) sections.
  // One photo is inserted after each section except the last.
  const bodyChildren =
    (article.body.raw as { children?: unknown[] }).children ?? [];
  const total = bodyChildren.length;

  const sections: Array<{ children: unknown[] }> = [];
  if (photoCount === 0) {
    sections.push({ children: bodyChildren });
  } else {
    const sliceSize = Math.ceil(total / (photoCount + 1));
    for (let i = 0; i <= photoCount; i++) {
      sections.push({
        children: bodyChildren.slice(i * sliceSize, (i + 1) * sliceSize),
      });
    }
  }

  const [quote1, quote2] = article.pullQuotes ?? [];
  // Inject pull quotes at ~40% and ~65% of sections
  const q1At = Math.floor(sections.length * 0.4);
  const q2At = Math.floor(sections.length * 0.65);

  return (
    <div className="min-h-screen">
      {/* ── Article header ──────────────────────────────────────────────── */}
      <header className="mx-auto max-w-3xl px-6 pb-10 pt-12 text-center">
        <h1 className="mb-5 font-heading text-[48px] font-normal leading-[1.12] tracking-[-0.02em] md:text-[54px]">
          {article.title}
        </h1>
        {article.subtitle && (
          <p className="mx-auto mb-8 max-w-130 leading-relaxed text-muted-foreground">
            {article.subtitle}
          </p>
        )}
      </header>

      {/* ── Hero image ──────────────────────────────────────────────────── */}
      <div className="mb-16">
        <div className="relative aspect-16/7 overflow-hidden bg-muted">
          <Image
            src={article.heroImage.url}
            alt={article.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </div>

      {/* ── Three-column body — Rothschild layout ───────────────────────── */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 px-6 lg:grid-cols-[minmax(0,1fr)_220px] lg:gap-x-16">
        {/* CENTRE — body prose with photos woven in */}
        <article className="w-full min-w-0 pb-24">
          {sections.map((section, idx) => (
            <div key={idx}>
              {/* Body prose section */}
              {section.children.length > 0 && (
                <RichText
                  content={
                    { children: section.children } as Parameters<
                      typeof RichText
                    >[0]["content"]
                  }
                  renderers={richTextRenderers}
                />
              )}

              {/* Pull quotes at their natural positions */}
              {idx === q1At && quote1 && (
                <PullQuote text={quote1.text} source={quote1.source} />
              )}
              {idx === q2At && quote2 && (
                <PullQuote text={quote2.text} source={quote2.source} />
              )}

              {/* Photo after this section (not after the last section) */}
              {idx < photoCount && photos[idx] && (
                <InlinePhoto
                  photo={photos[idx]}
                  index={idx}
                  onExpand={setLightboxIndex}
                />
              )}
            </div>
          ))}

          <References references={article.references} />
        </article>

        {/* RIGHT — metadata + share (sticky) */}
        <MetaSidebar article={article} />
      </div>

      {/* Lightbox — rendered at root, shared across all inline photos */}
      {lightboxIndex !== null && photos.length > 0 && (
        <Lightbox
          photos={photos}
          startIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </div>
  );
}
