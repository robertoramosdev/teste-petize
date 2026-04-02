import { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, Link as RouterLink } from 'react-router-dom';
import {
  Flex,
  Box,
  Spinner,
  Center,
  VStack,
  Text,
  Button,
  Heading,
  Select
} from '@chakra-ui/react';
import { motion, AnimatePresence } from 'framer-motion';
import { Player } from '@lottiefiles/react-lottie-player';
import { useTranslation } from 'react-i18next';
import { Navbar } from '../components/profile/Navbar';
import { ProfileSidebar } from '../components/profile/ProfileSidebar';
import { RepositoryCard } from '../components/profile/RepositoryCard';
import { getGitHubUser, getUserRepos } from '../api';
import catAnimation from '../assets/cat.json';
import type { Repository, User } from '../types/github';

const MotionBox = motion(Box);
const MotionFlex = motion(Flex);

export const Profile = () => {
  const { username } = useParams<{ username: string }>();
  const { t } = useTranslation();


  const [user, setUser] = useState<User | null>(null);
  const [repos, setRepos] = useState<Repository[]>([]);

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [sort, setSort] = useState<'created' | 'updated' | 'pushed' | 'full_name'>('updated');
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(false);

  const observer = useRef<IntersectionObserver | null>(null);

  const lastElementRef = useCallback((node: HTMLDivElement) => {
    if (loadingMore || !hasMore) return;
    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        setPage(prev => prev + 1);
      }
    });

    if (node) observer.current.observe(node);
  }, [loadingMore, hasMore]);

  useEffect(() => {
    const fetchUser = async () => {
      if (!username) return;
      setLoading(true);
      setError(false);
      try {
        const userData = await getGitHubUser(username);
        setUser(userData);
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [username]);

  useEffect(() => {
    const fetchRepos = async () => {
      if (!username) return;
      setLoadingMore(true);
      try {
        const data = await getUserRepos(username, page, 10, sort);
        setRepos(prev => (page === 1 ? data : [...prev, ...data]));
        setHasMore(data.length === 10);
      } catch (err) {
        // Erro silencioso conforme solicitado
      } finally {
        setLoadingMore(false);
      }
    };
    fetchRepos();
  }, [username, page, sort]);

  type SortOption = 'created' | 'updated' | 'pushed' | 'full_name';

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSort(e.target.value as SortOption);
    setPage(1);
    setRepos([]);
  };

  if (loading) {
    return (
      <Center h="100vh">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Spinner size="xl" color="#8C19D2" thickness="4px" />
        </motion.div>
      </Center>
    );
  }

  if (error || !user) {
    return (
      <Box minH="100vh" bg="#FCFCFC">
        <Navbar />
        <Center flexDir="column" pt="100px" px={4} textAlign="center">
          <MotionBox
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Player autoplay loop src={catAnimation} style={{ height: '300px', width: '300px' }} />
            <Heading size="lg" mt={6} fontWeight="700" color="#171923">
              {t('profile.userNotFoundTitle')}
            </Heading>
            <Text color="gray.500" mt={2} maxW="400px">
              {t('profile.userNotFoundDesc')}
            </Text>
            <Button
              as={RouterLink}
              to="/"
              mt={8}
              bg="#8C19D2"
              color="white"
              _hover={{ bg: '#7615B3' }}
              px={10}
              h="48px"
            >
              {t('profile.backHome')}
            </Button>
          </MotionBox>
        </Center>
      </Box>
    );
  }

  return (
    <Box minH="100vh" bg="#FCFCFC">
      <Navbar />
      <Flex
        justify="center" w="full"
        pt={{ base: "20px", md: "40px" }}
        pb={{ base: "80px", md: "0px" }}
      >
        <Flex
          w="full" maxW="1400px" px={4} gap={{ base: "24px", md: "32px" }}
          direction={{ base: "column", md: "row" }}
          align={{ base: "center", md: "flex-start" }}
        >
          <MotionBox
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            w={{ base: "full", md: "auto" }}
          >
            <ProfileSidebar user={user} />
          </MotionBox>

          <VStack flex="1" spacing={4} align="stretch" w="full">
            <MotionFlex
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              justify="space-between" align="center" bg="white" p={4}
              borderRadius="4px" border="1px solid" borderColor="gray.100"
              boxShadow="0px 2px 4px rgba(0, 0, 0, 0.05)"
            >
              <Text fontWeight="600" color="gray.700" fontSize="lg">{t('profile.repos')}</Text>
              <Select
                w={{ base: "160px", md: "200px" }} size="sm" borderRadius="4px"
                focusBorderColor="#8C19D2" onChange={handleSortChange} value={sort}
              >
                <option value="updated">{t('profile.sort.updated')}</option>
                <option value="created">{t('profile.sort.created')}</option>
                <option value="pushed">{t('profile.sort.pushed')}</option>
                <option value="full_name">{t('profile.sort.fullName')}</option>
              </Select>
            </MotionFlex>

            <MotionBox
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              bg="white" borderRadius="4px" border="1px solid" borderColor="gray.100"
              boxShadow="0px 2px 4px rgba(0, 0, 0, 0.05)"
            >
              <Box
                maxH={{ base: "none", md: "70vh" }}
                overflowY={{ base: "visible", md: "auto" }}
                css={{
                  '&::-webkit-scrollbar': { width: '4px' },
                  '&::-webkit-scrollbar-thumb': { background: '#8C19D2', borderRadius: '4px' },
                }}
              >
                <AnimatePresence mode="popLayout">
                  {repos.map((repo, index) => (
                    <MotionBox
                      key={repo.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.03 }}
                    >
                      <RepositoryCard repo={repo} />
                    </MotionBox>
                  ))}
                </AnimatePresence>
                <Box ref={lastElementRef} h="10px" />
                {loadingMore && (
                  <Center py={6}>
                    <Spinner color="#8C19D2" size="sm" />
                  </Center>
                )}
              </Box>
            </MotionBox>

            <Flex justify={{ base: "center", md: "flex-end" }} mt={2} px={1} mb={4}>
              <Text fontSize="xs" color="gray.400">
                {t('profile.showLabel')} {repos.length} {t('profile.of')} {user.public_repos} {t('profile.repos').toLowerCase()}
              </Text>
            </Flex>
          </VStack>
        </Flex>
      </Flex>
    </Box>
  );
};