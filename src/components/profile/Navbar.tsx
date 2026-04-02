import { 
  Flex, 
  Image, 
  Box, 
  Button, 
  IconButton, 
  useDisclosure, 
  Collapse, 
  Icon
} from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import { SearchInput } from '../shared/SearchInput';
import { useTranslation } from 'react-i18next';
import { LuSearch, LuX } from 'react-icons/lu';

export const Navbar = () => {
  const { i18n } = useTranslation();
  const { isOpen, onToggle } = useDisclosure(); // Controla o colapso da busca no mobile

  const toggleLanguage = () => {
    const newLang = i18n.language === 'pt' ? 'en' : 'pt';
    i18n.changeLanguage(newLang);
  };

  return (
    <Box 
      as="nav" 
      w="full" 
      bg="white" 
      borderBottom="1px solid" 
      borderColor="gray.100" 
      position="sticky" 
      top={0} 
      zIndex={10}
    >
      <Flex 
        w="full" 
        maxW="1400px" 
        mx="auto"
        align="center" 
        justify="space-between" 
        px={4} 
        h={{ base: "70px", md: "80px" }}
      >
        <Link to="/">
          <Image 
            src="/logo.svg" 
            alt="Logo" 
            w={{ base: "120px", md: "194px" }} 
            cursor="pointer"
            transition="opacity 0.2s"
            _hover={{ opacity: 0.8 }}
          />
        </Link>
        
        {/* Busca visível apenas em Desktop */}
        <Box w="full" maxW="600px" display={{ base: "none", md: "block" }} mx={4}>
          <SearchInput variant="nav" />
        </Box>

        <Flex align="center" gap={2}>
          {/* Botão de Lupa (apenas Mobile) */}
          <IconButton
            display={{ base: "flex", md: "none" }}
            onClick={onToggle}
            variant="ghost"
            color="#8C19D2"
            icon={isOpen ? <Icon as={LuX} /> : <Icon as={LuSearch} />}
            aria-label="Toggle Search"
          />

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

      {/* Barra de Busca Expansível (apenas Mobile) */}
      <Collapse in={isOpen} animateOpacity>
        <Box px={4} pb={4} display={{ base: "block", md: "none" }}>
          <SearchInput variant="nav" />
        </Box>
      </Collapse>
    </Box>
  );
};