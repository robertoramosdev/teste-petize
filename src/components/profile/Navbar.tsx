import { Flex, Image, Box } from '@chakra-ui/react';
import { SearchInput } from './shared/SearchInput';

export const Navbar = () => {
  return (
    <Flex as="nav" w="full" bg="white" justify="center" borderBottom="1px solid" borderColor="gray.100" h="80px" position="sticky" top={0} zIndex={10}>
      <Flex w="full" maxW="1200px" align="center" justify="space-between" px={4}>
        <Image src="/logo.svg" alt="Logo" w="194px" />
        <Box w="full" maxW="400px">
          <SearchInput />
        </Box>
      </Flex>
    </Flex>
  );
};