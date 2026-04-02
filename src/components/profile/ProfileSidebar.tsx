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

interface ProfileSidebarProps {
  user: any;
}

export const ProfileSidebar = ({ user }: ProfileSidebarProps) => {
  return (
    <Box 
      w="280px" 
      bg="white" 
      p={6} 
      borderRadius="4px" 
      position="sticky" 
      top="104px" 
      alignSelf="flex-start"
      boxShadow="0px 2px 4px rgba(0, 0, 0, 0.05)"
    >
      <VStack align="start" spacing={5}>
        <Flex align="center" gap={4}>
          <Avatar 
            size="xl" 
            src={user?.avatar_url} 
            name={user?.name} 
            border="1px solid"
            borderColor="gray.100"
          />
          <Box>
            <Heading size="md" color="#1A202C" fontWeight="600" lineHeight="1.2">
              {user?.name || 'Diego Silva'}
            </Heading>
            <Text color="gray.400" fontSize="sm">
              @{user?.login || 'diego.ssilva'}
            </Text>
          </Box>
        </Flex>
        
        <Text fontSize="sm" color="gray.600" lineHeight="1.6">
          {user?.bio || 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.'}
        </Text>

        <VStack align="start" spacing={3} w="full">
          <Flex align="center" gap={3} color="gray.600">
            <Icon as={LuUsers} w={5} h={5} /> 
            <Text fontSize="sm">
              <strong>{user?.followers || '240'}</strong> seguidores • <strong>{user?.following || '24'}</strong> seguindo
            </Text>
          </Flex>

          <Flex align="center" gap={3} color="gray.600">
            <Icon as={LuHeart} w={5} h={5} /> 
            <Text fontSize="sm"><strong>{user?.following || '24'}</strong> seguindo</Text>
          </Flex>
        </VStack>

        <Divider borderColor="gray.100" />

        <VStack align="start" spacing={4} w="full" color="gray.600">
          <Flex align="center" gap={3}>
            <Icon as={LuBriefcase} w={5} h={5} />
            <Text fontSize="sm">{user?.company || 'Petize'}</Text>
          </Flex>

          <Flex align="center" gap={3}>
            <Icon as={LuMapPin} w={5} h={5} />
            <Text fontSize="sm">{user?.location || 'São Paulo'}</Text>
          </Flex>

          <Flex align="center" gap={3}>
            <Icon as={LuMail} w={5} h={5} />
            <Text fontSize="sm">{user?.email || 'diego@petize.com.br'}</Text>
          </Flex>

          <Flex align="center" gap={3}>
            <Icon as={LuLink} w={5} h={5} />
            <Link 
              href={user?.blog || '#'} 
              isExternal 
              fontSize="sm" 
              color="gray.600"
              _hover={{ color: '#8C19D2' }}
            >
              {user?.blog || 'www.diegosilva.com.br'}
            </Link>
          </Flex>

          <Flex align="center" gap={3}>
            <Icon as={LuTwitter} w={5} h={5} />
            <Text fontSize="sm">@{user?.twitter_username || 'diegosilva'}</Text>
          </Flex>
        </VStack>

        <Button 
          w="full" 
          h="48px" 
          bg="#8C19D2" 
          color="white" 
          fontSize="md"
          fontWeight="600"
          _hover={{ bg: '#7615B3' }} 
          _active={{ bg: '#5F118F' }}
          borderRadius="4px"
          mt={2}
        >
          Contato
        </Button>
      </VStack>
    </Box>
  );
};