import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  Flex, 
  Input, 
  Button, 
  VStack, 
  Heading, 
  Text, 
  useToast, 
  FormControl 
} from '@chakra-ui/react';
import axios from 'axios';

export const Home = () => {
  const { t } = useTranslation();
  const [username, setUsername] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const toast = useToast();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!username.trim()) return;

    setIsLoading(true);

    try {
      await axios.get(`https://api.github.com/users/${username}`);
      navigate(`/profile/${username}`);
    } catch (error: any) {
      if (error.response?.status === 404) {
        toast({
          title: t('home.error'),
          description: t('home.notFound'),
          status: 'error',
          duration: 3000,
          isClosable: true,
          position: 'top',
        });
      } else {
        toast({
          title: 'Erro',
          description: 'Ocorreu um erro inesperado.',
          status: 'error',
          duration: 3000,
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Flex h="100vh" align="center" justify="center" bg="gray.50" p={4}>
      <VStack 
        spacing={8} 
        w="full" 
        maxW="400px" 
        p={8} 
        bg="white" 
        borderRadius="xl" 
        shadow="2xl"
      >
        <VStack spacing={2} textAlign="center">
          <Heading size="lg" color="gray.700">
            {t('home.title')}
          </Heading>
          <Text color="gray.500">
            Encontre perfis e repositórios
          </Text>
        </VStack>

        <FormControl as="form" onSubmit={handleSearch}>
          <VStack spacing={4}>
            <Input
              placeholder={t('home.placeholder')}
              size="lg"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              focusBorderColor="teal.400"
            />
            <Button
              type="submit"
              colorScheme="teal"
              w="full"
              size="lg"
              isLoading={isLoading}
              loadingText="Buscando..."
            >
              {t('home.button')}
            </Button>
          </VStack>
        </FormControl>
      </VStack>
    </Flex>
  );
};