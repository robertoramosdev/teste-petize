import { 
  Box, 
  VStack, 
  Avatar, 
  Heading, 
  Text, 
  Flex, 
  Icon, 
  Button, 
  Link, 
  Divider 
} from '@chakra-ui/react';
import { 
  LuUsers, 
  LuMapPin, 
  LuMail, 
  LuLink, 
  LuTwitter, 
  LuBriefcase,
  LuHeart
} from 'react-icons/lu';
import { useTranslation } from 'react-i18next';

interface ProfileSidebarProps {
  user: any;
}

export const ProfileSidebar = ({ user }: ProfileSidebarProps) => {
  const { t } = useTranslation();

  // Helper para formatar links externos
  const formatUrl = (url: string) => {
    if (!url) return '#';
    return url.startsWith('http') ? url : `https://${url}`;
  };

  // Lógica de ação do botão de contato
  const handleContact = () => {
    if (user?.email) {
      window.location.href = `mailto:${user.email}`;
    } else if (user?.twitter_username) {
      window.open(`https://twitter.com/${user.twitter_username}`, '_blank');
    } else if (user?.blog) {
      window.open(formatUrl(user.blog), '_blank');
    }
  };

  // Define se o botão de contato deve estar ativo (se houver QUALQUER meio de contato)
  const canContact = user?.email || user?.twitter_username || user?.blog;

  return (
    <VStack w="350px" spacing="40px" align="stretch" shadow={'none'} border={'none'}>
      <Box 
        bg="white" 
        p={8} 
        borderRadius="4px" 
        boxShadow="0px 2px 4px rgba(0, 0, 0, 0.05)"
      >
        <VStack align="start" spacing={6}>
          <Flex align="center" gap={5}>
            <Avatar 
              size="lg" 
              src={user?.avatar_url} 
              name={user?.name || user?.login} 
              border="1px solid"
              borderColor="gray.100"
            />
            <Box>
              <Heading size="md" color="#1A202C" fontWeight="600" lineHeight="1.2">
                {user?.name || user?.login}
              </Heading>
              <Text color="gray.400" fontSize="md">
                @{user?.login}
              </Text>
            </Box>
          </Flex>
          
          {user?.bio && (
            <Text fontSize="md" color="gray.600" lineHeight="1.6">
              {user.bio}
            </Text>
          )}

          <VStack align="start" spacing={4} w="full">
            <Flex align="center" gap={3} color="gray.600">
              <Icon as={LuUsers} w={6} h={6} /> 
              <Text fontSize="md">
                <strong>{user?.followers || 0}</strong> {t('profile.followers')}
              </Text>
            </Flex>

            <Flex align="center" gap={3} color="gray.600">
              <Icon as={LuHeart} w={6} h={6} /> 
              <Text fontSize="md">
                <strong>{user?.following || 0}</strong> {t('profile.following')}
              </Text>
            </Flex>
          </VStack>

          <Divider borderColor="gray.100" />

          <VStack align="start" spacing={5} w="full" color="gray.600">
            {user?.company && (
              <Flex align="center" gap={3}>
                <Icon as={LuBriefcase} w={5} h={5} />
                <Text fontSize="md" noOfLines={1}>{user.company}</Text>
              </Flex>
            )}

            {user?.location && (
              <Flex align="center" gap={3}>
                <Icon as={LuMapPin} w={5} h={5} />
                {/* Ação: Abre o Google Maps com a localização */}
                <Link 
                  href={`https://www.google.com/maps/search/${encodeURIComponent(user.location)}`}
                  isExternal
                  fontSize="md"
                  _hover={{ color: '#8C19D2' }}
                >
                  {user.location}
                </Link>
              </Flex>
            )}

            {user?.email && (
              <Flex align="center" gap={3}>
                <Icon as={LuMail} w={5} h={5} />
                <Link href={`mailto:${user.email}`} fontSize="md" _hover={{ color: '#8C19D2' }}>
                  {user.email}
                </Link>
              </Flex>
            )}

            {user?.blog && (
              <Flex align="center" gap={3}>
                <Icon as={LuLink} w={5} h={5} />
                <Link 
                  href={formatUrl(user.blog)} 
                  isExternal 
                  fontSize="md" 
                  noOfLines={1}
                  _hover={{ color: '#8C19D2' }}
                >
                  {user.blog}
                </Link>
              </Flex>
            )}

            {user?.twitter_username && (
              <Flex align="center" gap={3}>
                <Icon as={LuTwitter} w={5} h={5} />
                <Link 
                  href={`https://twitter.com/${user.twitter_username}`} 
                  isExternal 
                  fontSize="md"
                  _hover={{ color: '#8C19D2' }}
                >
                  @{user.twitter_username}
                </Link>
              </Flex>
            )}
          </VStack>
        </VStack>
      </Box>

      <Button 
        w="full" 
        h="56px" 
        bg="#8C19D2" 
        color="white" 
        fontSize="lg"
        fontWeight="600"
        _hover={{ bg: '#7615B3' }} 
        _active={{ bg: '#5F118F' }}
        borderRadius="4px"
        onClick={handleContact}
        isDisabled={!canContact}
      >
        {t('profile.contact')}
      </Button>
    </VStack>
  );
};