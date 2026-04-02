import { useEffect, useState, useRef, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { 
  Box, Container, Avatar, Heading, Text, Button, 
  SimpleGrid, Select, Spinner, Link, VStack, HStack, Flex, Icon, useToast 
} from '@chakra-ui/react'
import { FaTwitter, FaLink, FaArrowLeft, FaStar } from 'react-icons/fa'
import { useTranslation } from 'react-i18next'
import axios from 'axios'

export const Profile = () => {
  const { username } = useParams()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const toast = useToast()
  
  const [user, setUser] = useState<any>(null)
  const [repos, setRepos] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [sort, setSort] = useState('updated')

  const observer = useRef<IntersectionObserver | null>(null)
  const lastRepoElementRef = useCallback((node: HTMLDivElement) => {
    if (loading) return
    if (observer.current) observer.current.disconnect()
    
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        setPage(prevPage => prevPage + 1)
      }
    })
    
    if (node) observer.current.observe(node)
  }, [loading, hasMore])

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get(`https://api.github.com/users/${username}`)
        setUser(response.data)
      } catch (error) {
        toast({
          title: t('home.error'),
          status: 'error',
          duration: 3000,
        })
        navigate('/')
      }
    }
    fetchUser()
  }, [username, navigate, t, toast])

  useEffect(() => {
    const fetchRepos = async () => {
      setLoading(true)
      try {
        const response = await axios.get(`https://api.github.com/users/${username}/repos`, {
          params: { 
            per_page: 10, 
            page: page, 
            sort: sort, 
            direction: 'desc' 
          }
        })
        
        setRepos(prev => page === 1 ? response.data : [...prev, ...response.data])
        setHasMore(response.data.length === 10)
      } catch (error) {
        setHasMore(false)
      } finally {
        setLoading(false)
      }
    }
    fetchRepos()
  }, [username, page, sort])

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSort(e.target.value)
    setRepos([])
    setPage(1)
    setHasMore(true)
  }

  if (!user) {
    return (
      <Flex h="100vh" align="center" justify="center">
        <Spinner color="teal.500" size="xl" thickness="4px" />
      </Flex>
    )
  }

  return (
    <Box bg="gray.50" minH="100vh" pb={20}>
      <Container maxW="container.lg" pt={8}>
        <Button 
          leftIcon={<FaArrowLeft />} 
          variant="ghost" 
          onClick={() => navigate('/')} 
          mb={8}
          _hover={{ bg: 'teal.50', color: 'teal.600' }}
        >
          {t('profile.back')}
        </Button>

        <VStack spacing={6} align="center" mb={12}>
          <Avatar 
            size="2xl" 
            src={user.avatar_url} 
            border="4px solid" 
            borderColor="white" 
            shadow="xl" 
          />
          <VStack spacing={1}>
            <Heading size="xl" color="gray.800">{user.name || user.login}</Heading>
            <Text color="teal.600" fontWeight="bold" fontSize="lg">@{user.login}</Text>
          </VStack>
          
          {user.bio && (
            <Text textAlign="center" maxW="600px" color="gray.600" fontSize="md">
              {user.bio}
            </Text>
          )}
          
          <HStack spacing={4}>
            {user.blog && (
              <Button 
                as="a" 
                href={user.blog.startsWith('http') ? user.blog : `https://${user.blog}`} 
                target="_blank" 
                leftIcon={<FaLink />} 
                colorScheme="teal"
                shadow="md"
              >
                Website
              </Button>
            )}
            {user.twitter_username && (
              <Button 
                as="a" 
                href={`https://twitter.com/${user.twitter_username}`} 
                target="_blank" 
                leftIcon={<FaTwitter />} 
                variant="outline" 
                colorScheme="twitter"
                bg="white"
              >
                Twitter
              </Button>
            )}
          </HStack>
        </VStack>

        <Flex 
          justify="space-between" 
          align="center" 
          mb={8} 
          direction={{ base: 'column', md: 'row' }} 
          gap={4}
          borderBottom="1px solid"
          borderColor="gray.200"
          pb={4}
        >
          <Heading size="md" color="gray.700">
            {t('profile.repos')} ({user.public_repos})
          </Heading>
          <HStack w={{ base: 'full', md: 'auto' }}>
            <Text fontWeight="bold" whiteSpace="nowrap" color="gray.600">
              {t('profile.sortBy')}:
            </Text>
            <Select 
              value={sort} 
              onChange={handleSortChange} 
              bg="white" 
              borderColor="gray.300"
              focusBorderColor="teal.400"
            >
              <option value="updated">Updated</option>
              <option value="created">Created</option>
              <option value="pushed">Pushed</option>
              <option value="full_name">Name</option>
            </Select>
          </HStack>
        </Flex>

        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
          {repos.map((repo, index) => {
            const isLastElement = repos.length === index + 1
            return (
              <Box 
                key={repo.id} 
                ref={isLastElement ? lastRepoElementRef : null}
                p={6} 
                bg="white" 
                shadow="sm" 
                borderRadius="xl" 
                borderWidth="1px" 
                borderColor="gray.100"
                _hover={{ shadow: 'lg', borderColor: 'teal.200', transform: 'translateY(-2px)' }} 
                transition="all 0.3s"
                display="flex"
                flexDirection="column"
                justifyContent="space-between"
              >
                <Box>
                  <Link 
                    href={repo.html_url} 
                    isExternal 
                    fontWeight="bold" 
                    fontSize="xl" 
                    color="teal.600"
                    _hover={{ color: 'teal.400' }}
                  >
                    {repo.name}
                  </Link>
                  <Text mt={2} color="gray.600" fontSize="sm" noOfLines={3}>
                    {repo.description || t('profile.noDescription')}
                  </Text>
                </Box>

                <Flex mt={6} justify="space-between" align="center">
                  <HStack color="orange.400" fontWeight="bold">
                    <Icon as={FaStar} />
                    <Text fontSize="sm">{repo.stargazers_count}</Text>
                  </HStack>
                  <Text fontSize="xs" color="gray.400" fontWeight="medium">
                    {new Date(repo.updated_at).toLocaleDateString()}
                  </Text>
                </Flex>
              </Box>
            )
          })}
        </SimpleGrid>

        {loading && (
          <Flex justify="center" mt={10}>
            <Spinner color="teal.500" size="lg" />
          </Flex>
        )}
      </Container>
    </Box>
  )
}