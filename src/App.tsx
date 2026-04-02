import { useState, useEffect, createContext, useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { 
  ChakraProvider, 
  extendTheme, 
  Box, 
  Text, 
  VStack, 
  Heading, 
  Button, 
  Center 
} from '@chakra-ui/react';
import { motion, AnimatePresence } from 'framer-motion';
import { Player } from '@lottiefiles/react-lottie-player';
import { useTranslation } from 'react-i18next';
import { Home } from './pages/Home';
import { Profile } from './pages/Profile';
import githubApi from './api';
import './i18n';

const theme = extendTheme({
  fonts: {
    heading: `'Inter', -apple-system, system-ui, sans-serif`,
    body: `'Inter', -apple-system, system-ui, sans-serif`,
  },
  styles: {
    global: {
      body: {
        bg: "white",
        color: "gray.800",
      },
    },
  },
});

const StatusContext = createContext({
  isOnline: true,
  isTokenValid: true,
});

const ErrorOverlay = ({ type }: { type: 'offline' | 'token' }) => {
  const { t } = useTranslation();
  
  return (
    <MotionBox
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      position="fixed"
      top={0}
      left={0}
      right={0}
      bottom={0}
      bg="rgba(255, 255, 255, 0.95)"
      zIndex={9999}
      display="flex"
      alignItems="center"
      justifyContent="center"
      backdropFilter="blur(8px)"
    >
      <VStack spacing={6} p={8} textAlign="center">
        <Box w="250px">
          <Player
            autoplay
            loop
            src={type === 'offline' 
              ? "https://assets9.lottiefiles.com/packages/lf20_0s6tfbuc.json" 
              : "https://assets10.lottiefiles.com/packages/lf20_ghp9m6.json"
            }
          />
        </Box>
        <Heading size="lg" color="gray.800">
          {type === 'offline' ? "Você está offline" : "Limite Excedido ou Token Inválido"}
        </Heading>
        <Text color="gray.600" maxW="md">
          {type === 'offline' 
            ? "Parece que sua conexão com a internet caiu. Verifique sua rede para continuar navegando." 
            : "O GitHub limitou suas requisições ou seu token de acesso expirou. Tente novamente mais tarde."
          }
        </Text>
        <Button 
          onClick={() => window.location.reload()} 
          bg="#8C19D2" 
          color="white" 
          _hover={{ bg: '#7615B3' }}
          size="lg"
          borderRadius="4px"
        >
          Tentar Novamente
        </Button>
      </VStack>
    </MotionBox>
  );
};

const MotionBox = motion(Box);

const PageTransition = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.3, ease: "easeInOut" }}
  >
    {children}
  </motion.div>
);

const AnimatedRoutes = () => {
  const location = useLocation();
  const { isOnline, isTokenValid } = useContext(StatusContext);

  return (
    <>
      <AnimatePresence>
        {!isOnline && <ErrorOverlay type="offline" key="offline-ui" />}
        {!isTokenValid && <ErrorOverlay type="token" key="token-ui" />}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition><Home /></PageTransition>} />
          <Route path="/profile/:username" element={<PageTransition><Profile /></PageTransition>} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </AnimatePresence>
    </>
  );
};

function App() {
  const [status, setStatus] = useState({ isOnline: navigator.onLine, isTokenValid: true });

  useEffect(() => {
    const handleOnline = () => setStatus(s => ({ ...s, isOnline: true }));
    const handleOffline = () => setStatus(s => ({ ...s, isOnline: false }));

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    const interceptor = githubApi.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.message === 'AUTH_OR_RATE_LIMIT_ERROR') {
          setStatus(s => ({ ...s, isTokenValid: false }));
        }
        return Promise.reject(error);
      }
    );

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      githubApi.interceptors.response.eject(interceptor);
    };
  }, []);

  return (
    <ChakraProvider theme={theme}>
      <StatusContext.Provider value={status}>
        <BrowserRouter>
          <AnimatedRoutes />
        </BrowserRouter>
      </StatusContext.Provider>
    </ChakraProvider>
  );
}

export default App;