import { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, Link as RouterLink } from 'react-router-dom';
import { 
  Flex, 
  Box, 
  useToast, 
  Spinner, 
  Center, 
  VStack, 
  Text,
  Button,
  Heading
} from '@chakra-ui/react';
import { Player } from '@lottiefiles/react-lottie-player';
import { useTranslation } from 'react-i18next';
import { Navbar } from '../components/profile/Navbar';
import { ProfileSidebar } from '../components/profile/ProfileSidebar';
import { RepositoryCard } from '../components/profile/RepositoryCard';
import { getGitHubUser, getUserRepos } from '../api';
import catAnimation from '../assets/cat.json';

export const Profile = () => {
  const { username } = useParams<{ username: string }>();
  const { t } = useTranslation();
  const [user, setUser] = useState<any>(null);
  const [allRepos, setAllRepos] = useState<any[]>([]);
  const [displayRepos, setDisplayRepos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(false);
  const toast = useToast();

  const observer = useRef<IntersectionObserver | null>(null);
  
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
      setError(false);
      try {
        const [userData, reposData] = await Promise.all([
          getGitHubUser(username),
          getUserRepos(username)
        ]);
        
        setUser(userData);
        setAllRepos(reposData);
        setDisplayRepos(reposData.slice(0, 5));
      } catch (err: any) {
        setError(true);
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

  if (error || !user) {
    return (
      <Box minH="100vh" bg="#FCFCFC">
        <Navbar />
        <Center flexDir="column" pt="100px" px={4} textAlign="center">
          <Player
            autoplay
            loop
            src={catAnimation}
            style={{ height: '300px', width: '300px' }}
          />
          <Heading size="lg" color="gray.800" mt={6}>
            {t('profile.userNotFoundTitle') || "Usuário não encontrado"}
          </Heading>
          <Text color="gray.500" mt={2} maxW="400px">
            {t('profile.userNotFoundDesc') || "Verifique se digitou o nome corretamente ou tente uma nova busca acima."}
          </Text>
          <Button
            as={RouterLink}
            to="/"
            mt={8}
            bg="#8C19D2"
            color="white"
            _hover={{ bg: '#7615B3' }}
            size="lg"
          >
            {t('profile.backHome') || "Voltar para o Início"}
          </Button>
        </Center>
      </Box>
    );
  }

  return (
    <Box minH="100vh" bg="#FCFCFC">
      <Navbar />
      <Flex justify="center" w="full" pt={{ base: "20px", md: "40px" }} pb="80px">
        <Flex 
          w="full" 
          maxW="1400px" 
          gap={{ base: "24px", md: "32px" }} 
          px={4} 
          direction={{ base: "column", md: "row" }}
          align={{ base: "center", md: "flex-start" }}
        >
          <ProfileSidebar user={user} />
          
          <VStack flex="1" spacing={0} align="stretch" w="full">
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
                maxH={{ base: "none", md: "75vh" }} 
                overflowY={{ base: "visible", md: "auto" }}
                css={{
                  '&::-webkit-scrollbar': { width: '4px' },
                  '&::-webkit-scrollbar-thumb': { background: '#8C19D2', borderRadius: '4px' },
                }}
              >
                {displayRepos.length > 0 ? (
                  displayRepos.map((repo) => (
                    <RepositoryCard key={repo.id} repo={repo} />
                  ))
                ) : (
                  <Center py={20} flexDir="column">
                    <Text color="gray.400">{t('profile.noRepos') || "Este usuário não possui repositórios públicos."}</Text>
                  </Center>
                )}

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

            <Flex justify={{ base: "center", md: "flex-end" }} mt={4} px={1}>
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