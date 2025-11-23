export interface ResearchCitation {
  authors: string;
  title: string;
  publication: string;
  year: number;
  url?: string;
  keyFindings: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  tags: string[];
  readTime: string;
  researchCitations?: ResearchCitation[];
  practicalTips?: string[];
}

export interface BlogSectionProps {
  featuredPost?: BlogPost;
  recentPosts?: BlogPost[];
  onPostClick?: (post: BlogPost) => void;
}