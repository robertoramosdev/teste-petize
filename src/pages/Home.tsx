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
  Image,
  List,
  ListItem,
  Avatar,
  Text,
  Spinner
} from '@chakra-ui/react';
import { motion, AnimatePresence } from 'framer-motion';
import { getGitHubUser, searchGitHubUsers } from '../api';

const MotionFlex = motion(Flex);
const MotionBox = motion(Box);

export const Home = () => {
  const { t } = useTranslation();
  const [username, setUsername] = useState('');
  const [suggestions, setSuggestions] = useState<any[]>([]);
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
        setSuggestions(users);
      } catch (error) {
        console.error(error);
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
      navigate(`/profile/${targetUser}`);
    } catch (error: any) {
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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.2, 0.65, 0.3, 0.9] },
    },
  };

  return (
    <Flex h="100vh" align="center" justify="center" bg="white" p={4}>
      <MotionFlex
        direction="column"
        align="center"
        w="full"
        maxW="800px"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <MotionBox variants={itemVariants} mb="56px">
          <Image src="/logo.svg" alt="Logo" maxW="488px" w="full" h="auto" />
        </MotionBox>

        <MotionBox variants={itemVariants} w="full" position="relative">
          <FormControl as="form" onSubmit={(e) => handleSearch(e)}>
            <Flex gap={3} align="center">
              <Box position="relative" flex={1}>
                <Input
                  placeholder="Search GitHub user..."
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
                  <Spinner 
                    size="sm" 
                    position="absolute" 
                    right="3" 
                    top="14px" 
                    color="#8C19D2" 
                  />
                )}
              </Box>
              <Button
                type="submit"
                h="48px"
                w="full"
                maxW="176px"
                bg="#8C19D2"
                color="white"
                isLoading={isLoading}
                _hover={{ bg: '#7615B3' }}
              >
                Search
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
                top="52px"
                left="0"
                w="calc(100% - 188px)"
                bg="white"
                boxShadow="xl"
                borderRadius="md"
                border="1px solid"
                borderColor="gray.100"
                zIndex={10}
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
        </MotionBox>
      </MotionFlex>
    </Flex>
  );
};