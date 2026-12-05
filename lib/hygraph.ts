// Single place for all Hygraph communication.
// Uses native fetch — no Apollo, no extra client library needed.
// All queries run server-side in Next.js App Router (async RSC).

// ─── Client ───────────────────────────────────────────────────────────────────

const HYGRAPH_URL = process.env.NEXT_HYGRAPH_ENDPOINT ?? "";

if (!HYGRAPH_URL) {
  throw new Error("Missing env: NEXT_HYGRAPH_ENDPOINT");
}

interface GraphQLResponse<T> {
  data: T;
  errors?: { message: string }[];
}

async function hygraph<T>(
  query: string,
  variables: Record<string, unknown> = {},
  // ISR: revalidate every 60 s by default; pass 0 for no-store
  revalidate: number | false = 60,
): Promise<T> {
  const res = await fetch(HYGRAPH_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables }),
    next: revalidate === false
      ? { revalidate: 0 }
      : { revalidate },
  });

  if (!res.ok) {
    throw new Error(`Hygraph fetch failed: ${res.status} ${res.statusText}`);
  }

  const json = (await res.json()) as GraphQLResponse<T>;

  if (json.errors?.length) {
    throw new Error(
      `Hygraph GraphQL error: ${json.errors.map((e) => e.message).join(", ")}`,
    );
  }

  return json.data;
}

// ─── Types ────────────────────────────────────────────────────────────────────

export interface HygraphAsset {
  url: string;
  width: number;
  height: number;
  alt?: string;
}

export interface HygraphRichText {
  raw: Record<string, unknown>;
  text: string;
}

export interface PullQuote {
  text: string;
  source: string;
}

export interface Reference {
  number: number;
  text: string;
  url?: string;
}

export interface Author {
  name: string;
  role: string;
  bio?: string;
  photo?: HygraphAsset;
}

export interface Article {
  slug: string;
  title: string;
  subtitle?: string;
  category: string;
  publishedOn: string;
  heroImage: HygraphAsset;
  body: HygraphRichText;
  author?: Author;
  // Optional — add to Hygraph schema to enable
  location?: string;
  readingTime?: number;
  pullQuotes?: PullQuote[];
  photoGallery?: HygraphAsset[];
  references?: Reference[];
}

// ─── Queries ──────────────────────────────────────────────────────────────────

const ARTICLE_FRAGMENT = /* GraphQL */ `
  fragment ArticleFields on Article {
    slug
    title
    subtitle
    category
    location
    publishedOn
    heroImage {
      url
      width
      height
    }
    body {
      raw
      text
    }
    photoGallery {
      url
      width
      height
    }
    author {
      name
      role
      bio
      photo {
        url
        width
        height
      }
    }
    publishedOn
  }
`;

// Single article by slug
const GET_ARTICLE = /* GraphQL */ `
  ${ARTICLE_FRAGMENT}
  query GetArticle($slug: String!) {
    article(where: { slug: $slug }) {
      ...ArticleFields
    }
  }
`;

// All slugs — used for generateStaticParams
const GET_ALL_SLUGS = /* GraphQL */ `
  query GetAllSlugs {
    articles(first: 500) {
      slug
    }
  }
`;

// ─── Data access functions ────────────────────────────────────────────────────

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const data = await hygraph<{ article: Article | null }>(
    GET_ARTICLE,
    { slug },
    60,
  );
  return data.article;
}

export async function getAllArticleSlugs(): Promise<string[]> {
  const data = await hygraph<{ articles: { slug: string }[] }>(
    GET_ALL_SLUGS,
    {},
    3600, // slugs change rarely — cache for 1 hour
  );
  return data.articles.map((a) => a.slug);
}
// ─── Article listing (cards) ──────────────────────────────────────────────────

export interface ArticleCard {
  slug: string;
  title: string;
  subtitle?: string;
  category: string;
  publishedOn: string;
  heroImage: HygraphAsset;
}

const GET_ARTICLES = /* GraphQL */ `
  query GetArticles($first: Int) {
    articles(first: $first, orderBy: publishedOn_DESC) {
      slug
      title
      subtitle
      category
      publishedOn
      heroImage {
        url
        width
        height
      }
    }
  }
`;

export async function getArticles(first = 20): Promise<ArticleCard[]> {
  const data = await hygraph<{ articles: ArticleCard[] }>(
    GET_ARTICLES,
    { first },
    60,
  );
  return data.articles;
}

// ─── Gallery assets ───────────────────────────────────────────────────────────
// Tag images with "gallery" in Hygraph Assets to include them here.

export interface GalleryAsset {
  id: string;
  url: string;
  width: number;
  height: number;
  fileName: string;
  alt?: string;
}

const GET_GALLERY_ASSETS = /* GraphQL */ `
  query GetGalleryAssets {
    assets(where: { tags_contains_some: ["gallery"] }, first: 50) {
      id
      url
      width
      height
      fileName
      alt
    }
  }
`;

export async function getGalleryAssets(): Promise<GalleryAsset[]> {
  const data = await hygraph<{ assets: GalleryAsset[] }>(
    GET_GALLERY_ASSETS,
    {},
    3600,
  );
  return data.assets;
}

// ─── Programs ─────────────────────────────────────────────────────────────────

export interface Program {
  id: string;
  slug: string;
  title: string;
  description: string;
  image: {
    url: string;
    width: number;
    height: number;
  };
}

const GET_PROGRAMS = /* GraphQL */ `
  query GetPrograms {
    programs(first: 50) {
      # id
      # slug
      title
      description
      image {
        url
        width
        height
      }
    }
  }
`;

export async function getPrograms(): Promise<Program[]> {
  const data = await hygraph<{ programs: Program[] }>(GET_PROGRAMS, {}, 60);
  return data.programs;
}

const GET_PROGRAM = /* GraphQL */ `
  query GetProgram($slug: String!) {
    program(where: { slug: $slug }) {
      id
      slug
      title
      description
      image {
        url
        width
        height
      }
    }
  }
`;

export async function getProgramBySlug(slug: string): Promise<Program | null> {
  const data = await hygraph<{ program: Program | null }>(
    GET_PROGRAM,
    { slug },
    60,
  );
  return data.program;
}

const GET_ALL_PROGRAM_SLUGS = /* GraphQL */ `
  query GetAllProgramSlugs {
    programs(first: 500) {
      slug
    }
  }
`;

export async function getAllProgramSlugs(): Promise<string[]> {
  const data = await hygraph<{ programs: { slug: string }[] }>(
    GET_ALL_PROGRAM_SLUGS,
    {},
    3600,
  );
  return data.programs.map((p) => p.slug);
}
