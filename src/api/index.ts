import axios from 'axios';

const githubApi = axios.create({
  baseURL: 'https://api.github.com',
});

export const getGitHubUser = async (username: string) => {
  const { data } = await githubApi.get(`/users/${username}`);
  return data;
};

export const searchGitHubUsers = async (query: string, perPage = 5) => {
  const { data } = await githubApi.get(`/search/users`, {
    params: {
      q: query,
      per_page: perPage,
    },
  });
  return data.items;
};

export default githubApi;