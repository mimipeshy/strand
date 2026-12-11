import { wpApi } from "../config";

export interface Term {
  id: number;
  name: string;
  slug: string;
}

export interface Article {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  contentHtml: string;
  date: string;
  readingMinutes: number;
  image: { url: string; alt: string; width?: number; height?: number } | null;
  category: Term | null;
  categories: Term[];
  tags: Term[];
  author: string | null;
}

export interface ArticlePage {
  articles: Article[];
  total: number;
  totalPages: number;
  ok: boolean;
}

interface WPTerm extends Term {
  taxonomy: string;
}

interface WPMedia {
  source_url?: string;
  alt_text?: string;
  media_details?: {
    width?: number;
    height?: number;
    sizes?: Record<string, { source_url: string; width: number; height: number }>;
  };
}

interface WPPost {
  id: number;
  slug: string;
  date: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  jetpack_featured_media_url?: string;
  _embedded?: {
    author?: { name?: string }[];
    "wp:featuredmedia"?: WPMedia[];
    "wp:term"?: WPTerm[][];
  };
}

const NAMED: Record<string, string> = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
  hellip: "…", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“",
  ndash: "–", mdash: "—",
};

export function decodeEntities(value: string): string {
  return value
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&([a-z]+);/gi, (m, n) => NAMED[n.toLowerCase()] ?? m);
}

export function stripHtml(value: string): string {
  return decodeEntities(value.replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
}

function toArticle(post: WPPost): Article {
  const media = post._embedded?.["wp:featuredmedia"]?.[0];
  const terms = (post._embedded?.["wp:term"] ?? []).flat();
  const categories = terms.filter((t) => t.taxonomy === "category");
  const tags = terms.filter((t) => t.taxonomy === "post_tag");
  const title = stripHtml(post.title.rendered);
  const words = stripHtml(post.content.rendered).split(" ").length;
  const large = media?.media_details?.sizes?.large;

  return {
    id: post.id,
    slug: post.slug,
    title,
    excerpt: stripHtml(post.excerpt.rendered).replace(/\s*\[(?:…|\.\.\.)\]\s*$/, "…"),
    contentHtml: post.content.rendered,
    date: post.date,
    readingMinutes: Math.max(1, Math.round(words / 220)),
    image: media?.source_url
      ? {
          url: large?.source_url ?? media.source_url,
          alt: media.alt_text || title,
          width: large?.width ?? media.media_details?.width,
          height: large?.height ?? media.media_details?.height,
        }
      : post.jetpack_featured_media_url
        ? { url: post.jetpack_featured_media_url, alt: title }
        : null,
    category: categories[0] ?? null,
    categories,
    tags,
    author: post._embedded?.author?.[0]?.name ?? null,
  };
}

async function request(path: string, params: Record<string, string | number>) {
  const url = new URL(`${wpApi}/${path}`);
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, String(value));

  try {
    const res = await fetch(url, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return {
      data: (await res.json()) as unknown,
      total: Number(res.headers.get("x-wp-total") ?? 0),
      totalPages: Number(res.headers.get("x-wp-totalpages") ?? 0),
    };
  } catch (err) {
    console.warn(`[wordpress] ${url.pathname} failed:`, err instanceof Error ? err.message : err);
    return null;
  }
}

/** Published posts only (the public API never returns drafts). Never throws. */
export async function getPosts(
  opts: { page?: number; perPage?: number; category?: number } = {}
): Promise<ArticlePage> {
  const { page = 1, perPage = 9, category } = opts;
  const params: Record<string, string | number> = {
    _embed: 1,
    status: "publish",
    page,
    per_page: perPage,
  };
  if (category) params.categories = category;

  const res = await request("posts", params);
  if (!res || !Array.isArray(res.data)) {
    return { articles: [], total: 0, totalPages: 0, ok: false };
  }
  return {
    articles: (res.data as WPPost[]).map(toArticle),
    total: res.total,
    totalPages: res.totalPages,
    ok: true,
  };
}