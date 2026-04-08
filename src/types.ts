export type UserRole = 'admin' | 'user';

export interface UserProfile {
  uid: string;
  email: string;
  role: UserRole;
  createdAt: any;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  content: string;
  category: string;
  type: 'blog' | 'review';
  affiliateLink?: string;
  imageUrl?: string;
  status: 'published' | 'draft';
  authorId: string;
  createdAt: any;
  updatedAt: any;
}

export interface Prompt {
  id: string;
  title: string;
  description: string;
  promptText: string;
  category: string;
  tags: string[];
  imageUrl?: string;
  authorId: string;
  createdAt: any;
}
