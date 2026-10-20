export interface KeywordLink {
  keyword: string;
  to: string;
  articleTitle?: string;
  external?: boolean;
}

export interface ExternalReference {
  title: string;
  publisher: string;
  url: string;
  summary: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface ComparisonTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface VisualStepDiagram {
  title: string;
  subtitle: string;
  steps: {
    badge: string;
    heading: string;
    detail: string;
  }[];
}

export interface ContentSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: ComparisonTable;
  callout?: {
    title: string;
    body: string;
  };
}

export interface RichLesson {
  slug: string;
  number: string;
  categoryId: string;
  categoryTitle: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  heroImage: string;
  heroAlt: string;
  heroCaption: string;
  secondaryImage: string;
  secondaryAlt: string;
  secondaryCaption: string;
  publishedDate: string;
  updatedDate: string;
  readMinutes: number;
  quickAnswer: string;
  keyTakeaways: string[];
  diagram: VisualStepDiagram;
  sections: ContentSection[];
  shortKeywords: KeywordLink[];
  longKeywords: KeywordLink[];
  externalArticles: ExternalReference[];
  relatedArticleSlugs: string[];
  faqs: FaqItem[];
}

export interface WebArticle {
  slug: string;
  category:
    | "Authority Filings"
    | "Tax & Plates"
    | "Insurance & Cash Flow"
    | "Safety & Compliance";
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  heroImage: string;
  heroAlt: string;
  heroCaption: string;
  publishedDate: string;
  updatedDate: string;
  readMinutes: number;
  quickAnswer: string;
  keyTakeaways: string[];
  diagram: VisualStepDiagram;
  sections: ContentSection[];
  shortKeywords: KeywordLink[];
  longKeywords: KeywordLink[];
  externalArticles: ExternalReference[];
  relatedLessonSlugs: string[];
  relatedArticleSlugs: string[];
  faqs: FaqItem[];
}
