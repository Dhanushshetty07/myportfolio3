import React, { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';


export default function Home() {
  const [currentRole, setCurrentRole] = useState(0);
  const [animatedText, setAnimatedText] = useState('');
  const [welcomeText, setWelcomeText] = useState('');
  const [isAnimating, setIsAnimating] = useState(true);
  const [isWelcomeAnimating, setIsWelcomeAnimating] = useState(true);
  const [currentBackground, setCurrentBackground] = useState(0);
  const [imageError, setImageError] = useState(false);
  const roles = ['I am Full Stack Developer', 'I am Designer'];
  const fullText = "I am Dhanush Shetty";
  const welcomeFullText = "Welcome";

  
  // Background images for slideshow
  const backgroundImages = [
    '/IMG-20250717-WA0020_1.jpg'
  ];

  // Fallback background color if images fail to load
  const fallbackBackground = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
  
  // Role switcher effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prevRole) => (prevRole + 1) % roles.length);
    }, 2000);
    
    return () => clearInterval(interval);
  }, [roles.length]);

  // Background slideshow effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBackground((prev) => (prev + 1) % backgroundImages.length);
    }, 4000); // Change background every 4 seconds
    
    return () => clearInterval(interval);
  }, [backgroundImages.length]);

  // Letter-by-letter animation effect for name
  useEffect(() => {
    if (!isAnimating) return;
    
    let currentIndex = 0;
    const animationSpeed = 100; // milliseconds per character
    
    const animateText = () => {
      if (currentIndex <= fullText.length) {
        setAnimatedText(fullText.slice(0, currentIndex));
        currentIndex++;
        setTimeout(animateText, animationSpeed);
      } else {
        setIsAnimating(false);
      }
    };
    
    animateText();
  }, [isAnimating, fullText]);

  // Letter-by-letter animation effect for welcome
  useEffect(() => {
    if (!isWelcomeAnimating) return;
    
    let currentIndex = 0;
    const animationSpeed = 80; // slightly faster for welcome
    
    const animateWelcome = () => {
      if (currentIndex <= welcomeFullText.length) {
        setWelcomeText(welcomeFullText.slice(0, currentIndex));
        currentIndex++;
        setTimeout(animateWelcome, animationSpeed);
      } else {
        setIsWelcomeAnimating(false);
      }
    };
    
    animateWelcome();
  }, [isWelcomeAnimating, welcomeFullText]);

  // Handle image loading errors
  const handleImageError = () => {
    console.warn('Background image failed to load, using fallback');
    setImageError(true);
  };

  // Preload images to check if they exist
  useEffect(() => {
    const preloadImages = async () => {
      try {
        for (const imagePath of backgroundImages) {
          const img = new Image();
          img.onerror = () => {
            console.warn(`Failed to load image: ${imagePath}`);
            setImageError(true);
          };
          img.src = imagePath;
        }
      } catch (error) {
        console.warn('Error preloading images:', error);
        setImageError(true);
      }
    };
    
    preloadImages();
  }, [backgroundImages]);

  return (
    <Box 
      component="section" 
      sx={{ 
        py: { xs: 2, sm: 4, md: 6 }, 
        textAlign: 'center',
        minHeight: '100vh',
        height: '100vh',
        backgroundImage: imageError ? fallbackBackground : `url("${backgroundImages[currentBackground]}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'background-image 2s ease-in-out',
        imageRendering: 'high-quality',
        '@media (min-resolution: 2dppx)': {
          backgroundSize: 'cover',
          imageRendering: 'high-quality',
        },
        '@media (min-resolution: 3dppx)': {
          backgroundSize: 'cover',
          imageRendering: 'high-quality',
        },
        '@keyframes fadeInOut': {
          '0%, 100%': {
            opacity: 1,
          },
          '50%': {
            opacity: 0.3,
          },
        },
        '@keyframes blink': {
          '0%, 50%': {
            opacity: 1,
          },
          '51%, 100%': {
            opacity: 0,
          },
        },
      }}
    >
      {/* Dark overlay for better text readability */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          bgcolor: 'rgba(0, 0, 0, 0.3)',
        }}
      />
      
      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1, px: { xs: 2, sm: 3 } }}>
        <Typography 
          variant="h4" 
          sx={{ 
            fontWeight: 800, 
            mb: 2,
            color: 'white',
            textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
            minHeight: { xs: '2rem', sm: '2.5rem' },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'serif',
            letterSpacing: '0.1em',
            fontSize: { xs: '1.5rem', sm: '2.125rem' },
            fontStyle: 'italic',
            textTransform: 'uppercase'
          }}
        >
          <Box
            component="span"
            sx={{
              position: 'relative'
            }}
          >
            {welcomeText}
          </Box>
        </Typography>
        <Typography 
          variant="h3" 
          sx={{ 
            fontWeight: 800, 
            mt: 1,
            color: 'white',
            textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
            minHeight: { xs: '2.5rem', sm: '3.5rem' },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'serif',
            letterSpacing: '0.1em',
            fontSize: { xs: '1.75rem', sm: '3rem' },
            fontStyle: 'italic',
            textTransform: 'uppercase'
          }}
        >
          <Box
            component="span"
            sx={{
              position: 'relative'
            }}
          >
            {animatedText}
          </Box>
        </Typography>
        <Typography 
          variant="h3" 
          sx={{ 
            fontWeight: 800, 
            mt: 1,
            color: 'white',
            textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
            minHeight: { xs: '2.5rem', sm: '3.5rem' },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: { xs: '1.5rem', sm: '2.5rem' }
          }}
        >
          <Box
            component="span"
            sx={{
              opacity: 1,
              transition: 'opacity 0.5s ease-in-out',
              animation: 'fadeInOut 2s ease-in-out infinite'
            }}
          >
            {roles[currentRole]}
          </Box>
        </Typography>
        <Typography 
          variant="body1" 
          sx={{ 
            mt: 1.5,
            color: 'white',
            textShadow: '1px 1px 2px rgba(0,0,0,0.5)',
            fontSize: { xs: '0.9rem', sm: '1.1rem' },
            px: { xs: 1, sm: 0 }
          }}
        >
          I craft responsive, accessible, and performant web experiences with React and modern tooling.
        </Typography>
      </Container>
    </Box>
  );
}

