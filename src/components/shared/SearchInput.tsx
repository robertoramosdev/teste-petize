import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  Flex, 
  Input, 
  Button, 
  useToast, 
  FormControl,
  Box,
  List,
  ListItem,
  Avatar,
  Text,
  Spinner
} from '@chakra-ui/react';
import { motion, AnimatePresence } from 'framer-motion';
import { getGitHubUser, searchGitHubUsers } from '../../api';
import type { User } from '../../types/github';

const MotionBox = motion(Box);

interface SearchInputProps {
  variant?: 'large' | 'nav';
}

export const SearchInput = ({ variant = 'large' }: SearchInputProps) => {
  const { t } = useTranslation();
  const [username, setUsername] = useState('');
  const [suggestions, setSuggestions] = useState<User[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const toast = useToast();

  useEffect(() => {
    if (username.length < 3) {
      setSuggestions([]);
      return;
    }

    const delayDebounceFn = setTimeout(async () => {
      setIsTyping(true);
      try {
        const users = await searchGitHubUsers(username);
        setSuggestions(users as User[]);
      } catch {
        setSuggestions([]);
      } finally {
        setIsTyping(false);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [username]);

  const handleSearch = async (e?: React.FormEvent, selectedUser?: string) => {
    if (e) e.preventDefault();
    const targetUser = selectedUser || username;
    if (!targetUser.trim()) return;

    setIsLoading(true);
    try {
      await getGitHubUser(targetUser);
      setSuggestions([]);
      navigate(`/profile/${targetUser}`);
    } catch {
      toast({
        title: t('home.error'),
        description: t('home.notFound'),
        status: 'error',
        duration: 3000,
        isClosable: true,
        position: 'top',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box w="full" position="relative">
      <FormControl as="form" onSubmit={(e) => handleSearch(e)}>
        <Flex 
          gap={3} 
          align="center" 
          direction={{ base: 'column', md: 'row' }}
        >
          <Box position="relative" w="full" flex={1}>
            <Input
              placeholder={t('home.placeholder')}
              h="48px"
              bg="white"
              border="1px solid"
              borderColor="gray.200"
              borderRadius="md"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              _focus={{ borderColor: '#8C19D2', boxShadow: 'none' }}
            />
            {isTyping && (
              <Spinner size="sm" position="absolute" right="3" top="14px" color="#8C19D2" />
            )}
          </Box>
          <Button
            type="submit"
            h="48px"
            w="full"
            maxW={{ base: "full", md: variant === 'large' ? "176px" : "100px" }}
            bg="#8C19D2"
            color="white"
            isLoading={isLoading}
            _hover={{ bg: '#7615B3' }}
          >
            {t('home.button')}
          </Button>
        </Flex>
      </FormControl>

      <AnimatePresence>
        {suggestions.length > 0 && (
          <MotionBox
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            position="absolute"
            top={{ base: "110px", md: "52px" }}
            left="0"
            w={{ base: "full", md: variant === 'large' ? "calc(100% - 188px)" : "full" }}
            bg="white"
            boxShadow="xl"
            borderRadius="md"
            border="1px solid"
            borderColor="gray.100"
            zIndex={20}
            overflow="hidden"
          >
            <List>
              {suggestions.map((user) => (
                <ListItem
                  key={user.id}
                  px={4}
                  py={3}
                  display="flex"
                  alignItems="center"
                  cursor="pointer"
                  _hover={{ bg: 'gray.50' }}
                  onClick={() => handleSearch(undefined, user.login)}
                >
                  <Avatar size="sm" src={user.avatar_url} mr={3} />
                  <Text fontWeight="medium" color="gray.700">{user.login}</Text>
                </ListItem>
              ))}
            </List>
          </MotionBox>
        )}
      </AnimatePresence>
    </Box>
  );
};