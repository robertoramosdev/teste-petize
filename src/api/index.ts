import axios from 'axios';

const githubApi = axios.create({
  baseURL: 'https://api.github.com',
  headers: {
    Authorization: import.meta.env.VITE_GITHUB_TOKEN 
      ? `token ${import.meta.env.VITE_GITHUB_TOKEN}` 
      : undefined,
  },
});

export const getGitHubUser = async (username: string) => {
  const { data } = await githubApi.get(`/users/${username}`);
  return data;
};

export const getUserRepos = async (username: string) => {
  const { data } = await githubApi.get(`/users/${username}/repos`, {
    params: {
      sort: 'updated',
      per_page: 100,
    },
  });
  return data;
};

export const searchGitHubUsers = async (query: string) => {
  const { data } = await githubApi.get(`/search/users`, {
    params: {
      q: query,
      per_page: 5,
    },
  });
  return data.items;
};

export default githubApi;