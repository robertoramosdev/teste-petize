import { useState, useEffect, useRef, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { 
  Flex, 
  Box, 
  useToast, 
  Spinner, 
  Center, 
  VStack, 
  Text 
} from '@chakra-ui/react';
import { useTranslation } from 'react-i18next';
import { Navbar } from '../components/profile/Navbar';
import { ProfileSidebar } from '../components/profile/ProfileSidebar';
import { RepositoryCard } from '../components/profile/RepositoryCard';
import { getGitHubUser, getUserRepos } from '../api';

export const Profile = () => {
  const { username } = useParams<{ username: string }>();
  const { t } = useTranslation();
  const [user, setUser] = useState<any>(null);
  const [allRepos, setAllRepos] = useState<any[]>([]);
  const [displayRepos, setDisplayRepos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const toast = useToast();

  // Ref para o elemento que dispara o scroll
  const observer = useRef<IntersectionObserver | null>(null);
  
  // Função que o Observer chama quando vê o final da lista
  const lastElementRef = useCallback((node: HTMLDivElement) => {
    if (loadingMore) return;
    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && displayRepos.length < allRepos.length) {
        loadMoreItems();
      }
    });

    if (node) observer.current.observe(node);
  }, [loadingMore, displayRepos.length, allRepos.length]);

  const loadMoreItems = () => {
    setLoadingMore(true);
    // Simula um delay de rede para o spinner aparecer (opcional)
    setTimeout(() => {
      const nextBatch = allRepos.slice(0, displayRepos.length + 5);
      setDisplayRepos(nextBatch);
      setLoadingMore(false);
    }, 800);
  };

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
        setAllRepos(reposData);
        setDisplayRepos(reposData.slice(0, 5));
      } catch (error: any) {
        toast({
          title: t('profile.loadError'),
          description: t('profile.userNotFound'),
          status: 'error',
          duration: 5000,
          isClosable: true,
        });
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [username, toast, t]);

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
      <Flex justify="center" w="full" pt="40px" pb="80px">
        <Flex w="full" maxW="1400px" gap="32px" px={4} align="flex-start">
          <ProfileSidebar user={user} />
          
          <VStack flex="1" spacing={0} align="stretch">
            <VStack 
              spacing={0}
              bg="white" 
              borderRadius="4px" 
              boxShadow="0px 2px 4px rgba(0, 0, 0, 0.05)"
              align="stretch"
              border="1px solid"
              borderColor="gray.100"
            >
              <Box 
                maxH="75vh" 
                overflowY="auto"
                css={{
                  '&::-webkit-scrollbar': { width: '4px' },
                  '&::-webkit-scrollbar-thumb': { background: '#8C19D2', borderRadius: '4px' },
                }}
              >
                {displayRepos.map((repo) => (
                  <RepositoryCard key={repo.id} repo={repo} />
                ))}

                {/* Elemento invisível que dispara o carregamento ao ser visto */}
                <Box ref={lastElementRef} h="10px" />

                {loadingMore && (
                  <Flex justify="center" align="center" py={6} w="full">
                    <Spinner color="#8C19D2" size="xs" thickness="2px" />
                    <Text ml={3} color="gray.400" fontSize="xs" fontWeight="500">
                      {t('profile.loadingMore')}
                    </Text>
                  </Flex>
                )}
              </Box>
            </VStack>

            <Flex justify="flex-end" mt={4} px={1}>
              <Text fontSize="xs" color="gray.400" fontWeight="400">
                {t('profile.showLabel')} {displayRepos.length} {t('profile.of')} {allRepos.length} {t('profile.repos').toLowerCase()}
              </Text>
            </Flex>
          </VStack>
        </Flex>
      </Flex>
    </Box>
  );
};