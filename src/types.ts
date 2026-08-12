export type PostStatus = 'pending' | 'published' | 'rejected';

export interface AuthorInfo {
  name: string;
  bilkentId: string;
  department: string;
}

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  author: AuthorInfo;
  status: PostStatus;
  tags: string[];
  createdAt: string;
  publishedAt?: string;
  imageUrl?: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  imageUrl?: string;
  guestSpeaker?: string;
  collaboration?: string;
}

export interface Resource {
  id: string;
  title: string;
  author: string;
  url: string;
  type: 'pdf' | 'link' | 'video';
  tags: string[];
  addedAt: string;
}
