import { z } from 'zod';

export const UserSchema = z.object({
  login: z.string(),
  id: z.number(),
  avatar_url: z.string().url(),
  html_url: z.string().url(),
  name: z.string().nullable(),
  bio: z.string().nullable(),
  public_repos: z.number(),
  followers: z.number(),
  following: z.number(),
  location: z.string().nullable(),
  blog: z.string().nullable(),
  company: z.string().nullable(),
  email: z.string().nullable(),
  twitter_username: z.string().nullable(),
});

export const RepositorySchema = z.object({
  id: z.number(),
  name: z.string(),
  full_name: z.string(),
  description: z.string().nullable(),
  html_url: z.string().url(),
  stargazers_count: z.number(),
  forks_count: z.number(),
  language: z.string().nullable(),
  updated_at: z.string(),
});

export const RepositoryListSchema = z.array(RepositorySchema);

export type User = z.infer<typeof UserSchema>;
export type Repository = z.infer<typeof RepositorySchema>;