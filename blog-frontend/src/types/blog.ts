export interface StrapiImage {
  url: string;
}

export interface Blog {
  id: number;
  title: string;
  slug: string;
  content: any[];
  coverImage: StrapiImage | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}
