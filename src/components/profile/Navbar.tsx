import { Flex, Image, Box, Button } from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import { SearchInput } from './shared/SearchInput';
import { useTranslation } from 'react-i18next';

export const Navbar = () => {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'pt' ? 'en' : 'pt';
    i18n.changeLanguage(newLang);
  };

  return (
    <Flex as="nav" w="full" bg="white" justify="center" borderBottom="1px solid" borderColor="gray.100" h="80px" position="sticky" top={0} zIndex={10}>
      <Flex w="full" maxW="1400px" align="center" justify="space-between" px={4} gap={4}>
        <Link to="/">
          <Image 
            src="/logo.svg" 
            alt="Logo" 
            w="194px" 
            cursor="pointer"
            transition="opacity 0.2s"
            _hover={{ opacity: 0.8 }}
          />
        </Link>
        
        <Box w="full" maxW="600px">
          <SearchInput variant="nav" />
        </Box>

        <Button 
          onClick={toggleLanguage} 
          variant="outline" 
          size="sm" 
          borderColor="#8C19D2" 
          color="#8C19D2"
          _hover={{ bg: '#8C19D2', color: 'white' }}
          minW="45px"
        >
          {i18n.language.toUpperCase()}
        </Button>
      </Flex>
    </Flex>
  );
};