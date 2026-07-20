import { apiFetch } from './client';

export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

export function getPosts(): Promise<Post[]> {
  return apiFetch<Post[]>('/posts');
}

export function getPost(id: number): Promise<Post> {
  return apiFetch<Post>(`/posts/${id}`);
}
