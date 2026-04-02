import axios from 'axios';
import { UserSchema, RepositoryListSchema } from '../types/github';

const githubApi = axios.create({
  baseURL: 'https://api.github.com',
  headers: {
    Authorization: import.meta.env.VITE_GITHUB_TOKEN
      ? `token ${import.meta.env.VITE_GITHUB_TOKEN}`
      : undefined,
  },
});

githubApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!window.navigator.onLine) {
      return Promise.reject(new Error('OFFLINE_ERROR'));
    }
    if (error.response) {
      const { status } = error.response;
      if (status === 401 || status === 403) {
        return Promise.reject(new Error('AUTH_OR_RATE_LIMIT_ERROR'));
      }
      if (status === 404) {
        return Promise.reject(new Error('USER_NOT_FOUND'));
      }
    }
    return Promise.reject(error);
  }
);

export const getGitHubUser = async (username: string) => {
  const { data } = await githubApi.get(`/users/${username}`);
  return UserSchema.parse(data);
};

export const getUserRepos = async (
  username: string,
  page: number = 1,
  perPage: number = 10,
  sort: string = 'updated'
) => {
  const { data } = await githubApi.get(`/users/${username}/repos`, {
    params: { page, per_page: perPage, sort },
  });
  return RepositoryListSchema.parse(data);
};

export const searchGitHubUsers = async (query: string) => {
  const { data } = await githubApi.get(`/search/users`, {
    params: { q: query, per_page: 5 },
  });
  return data.items;
};

export default githubApi;