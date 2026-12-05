// Boundary type for the canonical JSON payloads; scripts validate the concrete schemas before build.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type RawRecord = Record<string, any>;

export interface Article extends RawRecord {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  category: string;
  kicker?: string;
  route: string;
  coverImage: string;
  coverCredit?: string;
  bodyFile: string;
  sourceIds: string[];
  chartIds: string[];
  authorIds: string[];
  body: string;
}

export interface Chart extends RawRecord {
  id: string;
  articleId: string;
  title: string;
  kind: string;
  placementAnchor: string;
  sourceIds: string[];
  data: RawRecord[];
  unit?: string;
  period?: string | number;
  note?: string;
  verificationStatus?: string;
  verificationNote?: string;
  verificationDate?: string;
  verificationEvidenceUrl?: string;
}

export interface ImageAttribution extends RawRecord {
  id: string;
  title: string;
  author: string;
  license: string;
  licenseUrl: string | null;
  sourcePage: string;
  downloadUrl: string;
  targetPath: string;
  caption: string;
  alt: string;
  rightsNote: string;
  status: string;
}

export interface CategoryDefinition {
  path: string;
  title: string;
  description: string;
  mainArticleIds: string[];
  relatedArticleIds: string[];
}
