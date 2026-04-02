import { Box, Heading, Text, Flex, Icon, VStack, Link } from '@chakra-ui/react';
import { LuStar } from 'react-icons/lu';
import { useTranslation } from 'react-i18next';

export const RepositoryCard = ({ repo }: { repo: any }) => {
  const { t, i18n } = useTranslation();

  const formattedDate = new Date(repo.updated_at).toLocaleDateString(
    i18n.language === 'pt' ? 'pt-BR' : 'en-US'
  );

  return (
    <Box 
      w="full" 
      bg="white" 
      p={{ base: 4, md: 6 }} 
      borderBottom="1px solid" 
      borderColor="gray.100"
    >
      <VStack align="start" spacing={4}>
        <Box w="full">
          <Link 
            href={repo.html_url} 
            isExternal 
            _hover={{ textDecoration: 'none' }}
          >
            <Heading 
              size="sm" 
              color="gray.800" 
              mb={2} 
              _hover={{ color: "#8C19D2" }}
              transition="color 0.2s"
            >
              {repo.name}
            </Heading>
          </Link>
          <Text fontSize="sm" color="gray.600" noOfLines={{ base: 3, md: 2 }}>
            {repo.description || t('profile.noDescription')}
          </Text>
        </Box>
        <Flex align="center" gap={4} fontSize="xs" color="gray.500">
          <Flex align="center" gap={1}>
            <Icon as={LuStar} /> {repo.stargazers_count}
          </Flex>
          <Text>• {t('profile.updatedAt')} {formattedDate}</Text>
        </Flex>
      </VStack>
    </Box>
  );
};