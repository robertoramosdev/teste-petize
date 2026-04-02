import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Flex, Box, useToast, Spinner, Center } from '@chakra-ui/react';
import { Navbar } from '../components/profile/Navbar';
import { ProfileSidebar } from '../components/profile/ProfileSidebar';
import { RepositoryCard } from '../components/profile/RepositoryCard';
import { getGitHubUser, getUserRepos } from '../api';

export const Profile = () => {
  const { username } = useParams<{ username: string }>();
  const [user, setUser] = useState<any>(null);
  const [repos, setRepos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  useEffect(() => {
    const fetchData = async () => {
      if (!username) return;
      
      setLoading(true);
      try {
        const [userData, reposData] = await Promise.all([
          getGitHubUser(username),
          getUserRepos(username)
        ]);
        
        setUser(userData);
        setRepos(reposData);
      } catch (error: any) {
        toast({
          title: 'Erro ao carregar dados',
          description: error.response?.status === 403 
            ? 'Limite de taxa da API excedido. Use um Token.' 
            : 'Usuário não encontrado.',
          status: 'error',
          duration: 5000,
          isClosable: true,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [username, toast]);

  if (loading) {
    return (
      <Center h="100vh">
        <Spinner size="xl" color="#8C19D2" thickness="4px" />
      </Center>
    );
  }

  return (
    <Box minH="100vh" bg="#FCFCFC">
      <Navbar />
      <Flex justify="center" w="full" pt="40px" pb="40px">
        <Flex w="full" maxW="1200px" gap="32px" px={4}>
          <ProfileSidebar user={user} />
          <Box 
            w="full" 
            maxW="900px" 
            maxH="800px" 
            bg="white" 
            borderRadius="4px" 
            overflowY="auto"
            boxShadow="sm"
            css={{
              '&::-webkit-scrollbar': { width: '4px' },
              '&::-webkit-scrollbar-thumb': { background: '#8C19D2', borderRadius: '4px' },
            }}
          >
            {repos.map((repo) => (
              <RepositoryCard key={repo.id} repo={repo} />
            ))}
          </Box>
        </Flex>
      </Flex>
    </Box>
  );
};