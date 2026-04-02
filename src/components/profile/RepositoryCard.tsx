import { Box, Heading, Text, Flex, Icon, VStack } from '@chakra-ui/react';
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
      maxW="856px" 
      h="166px" 
      bg="white" 
      p={6} 
      borderRadius="4px" 
      borderBottom="1px solid" 
      borderColor="gray.100"
    >
      <VStack align="start" h="full" justify="space-between" spacing={2}>
        <Box w="full">
          <Heading size="sm" color="gray.800" mb={2}>{repo.name}</Heading>
          <Text fontSize="sm" color="gray.600" noOfLines={2}>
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