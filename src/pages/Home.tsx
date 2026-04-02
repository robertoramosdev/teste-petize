import { Flex, Box, Image } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { SearchInput } from '../components/profile/shared/SearchInput';

const MotionFlex = motion(Flex);
const MotionBox = motion(Box);

export const Home = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { 
        staggerChildren: 0.1, 
        delayChildren: 0.2 
      }
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { 
        duration: 0.6, 
        ease: [0.2, 0.65, 0.3, 0.9] 
      },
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

        <MotionBox variants={itemVariants} w="full">
          <SearchInput variant="large" />
        </MotionBox>
      </MotionFlex>
    </Flex>
  );
};