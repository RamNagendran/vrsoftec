import { LinearProgress } from '@mui/material';
import { motion, useScroll } from 'framer-motion';
import { useState, useEffect } from 'react';

const ProgressBar = () => {
  const [progress, setProgress] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const { scrollYProgress } = useScroll();
  
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      setProgress(latest * 100);
      setIsScrolling(true);
      
      // Clear previous timeout
      if (window.scrollTimeout) {
        clearTimeout(window.scrollTimeout);
      }
      
      // Set new timeout
      window.scrollTimeout = setTimeout(() => {
        setIsScrolling(false);
      }, 150); // Wait 150ms after scroll stops
    });
    
    return () => {
      unsubscribe();
      if (window.scrollTimeout) {
        clearTimeout(window.scrollTimeout);
      }
    };
  }, [scrollYProgress]);

  return (
    <motion.div
      style={{
        position: 'fixed',
        top: '64px',
        left: 0,
        right: 0,
        zIndex: 1100
      }}
    >
      <LinearProgress 
        variant="determinate" 
        value={progress} 
        sx={{ 
          height: 4,
          bgcolor: 'rgba(255, 140, 0, 0.1)',
          '& .MuiLinearProgress-bar': {
            bgcolor: '#FF8C00',
            backgroundImage: 'linear-gradient(90deg, #FF4500, #FF8C00, #FFA500)',
            boxShadow: '0 1px 4px rgba(255, 140, 0, 0.4)',
            animation: isScrolling ? 'shimmer 2s infinite linear' : 'none',
            '@keyframes shimmer': {
              '0%': { backgroundPosition: '-200% 0' },
              '100%': { backgroundPosition: '200% 0' }
            },
            backgroundSize: '200% auto',
            transition: 'all 0.3s ease'
          }
        }}
      />
    </motion.div>
  );
};

export default ProgressBar;