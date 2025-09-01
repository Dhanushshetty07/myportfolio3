import React from 'react';
import { useTheme, useMediaQuery } from '@mui/material';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import NavigationIcon from '@mui/icons-material/Navigation';

import Drawer from './components/Drawer';
import About from './components/about';
import Home from './components/Home';
import Projects from './components/Projects';
import ProjectSDM from './components/ProjectSDM';
import Contact from './components/Contact';

function App() {
  const [activeSection, setActiveSection] = React.useState('home');
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [error, setError] = React.useState(null);
  
  // Always call hooks at the top level
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const scrollToSection = (sectionId) => {
    try {
      if (!sectionId) return;
      
      const section = document.querySelector(`[data-section="${sectionId}"]`);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
      // Close mobile drawer after navigation
      if (isMobile) {
        setMobileOpen(false);
      }
    } catch (error) {
      console.warn('Error scrolling to section:', error);
      setError(error);
    }
  };

  const handleDrawerToggle = () => {
    try {
      setMobileOpen(!mobileOpen);
    } catch (error) {
      console.warn('Error toggling drawer:', error);
      setError(error);
    }
  };

  React.useEffect(() => {
    const handleScroll = () => {
      try {
        const sections = ['home', 'about', 'projects', 'contact'];
        const scrollPosition = window.scrollY + 100; // Offset for better detection

        for (let i = sections.length - 1; i >= 0; i--) {
          const section = document.querySelector(`[data-section="${sections[i]}"]`);
          if (section && section.offsetTop <= scrollPosition) {
            setActiveSection(sections[i]);
            break;
          }
        }
      } catch (error) {
        console.warn('Error in scroll handler:', error);
        setError(error);
      }
    };

    try {
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    } catch (error) {
      console.warn('Error setting up scroll listener:', error);
      setError(error);
    }
  }, []);

  // If there's an error, show a fallback UI
  if (error) {
    return (
      <div style={{ 
        padding: '20px', 
        textAlign: 'center', 
        fontFamily: 'Arial, sans-serif',
        backgroundColor: '#f8f9fa',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <h1>Something went wrong</h1>
        <p>We're sorry, but something unexpected happened. Please refresh the page.</p>
        <button 
          onClick={() => window.location.reload()} 
          style={{
            padding: '10px 20px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Refresh Page
        </button>
      </div>
    );
  }

  return (
    <div className="App" style={{ display: 'flex' }}>
      {/* Mobile Menu Button */}
      {isMobile && (
        <Box
          sx={{
            position: 'fixed',
            top: 16,
            left: 16,
            zIndex: 1300,
            bgcolor: 'white',
            borderRadius: '50%',
            boxShadow: 3,
          }}
        >
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ p: 1 }}
          >
            <NavigationIcon />
          </IconButton>
        </Box>
      )}

      {/* Mobile Backdrop */}
      {isMobile && mobileOpen && (
        <Box
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            bgcolor: 'rgba(0, 0, 0, 0.5)',
            zIndex: 1100,
          }}
          onClick={handleDrawerToggle}
        />
      )}

      {/* Drawer */}
      <Drawer
        onSelect={(id) => scrollToSection(id)}
        activeSection={activeSection}
        profile={{ name: 'Dhanush Shetty', role: 'Full Stack Developer', avatarUrl: '' }}
        width={320}
        mobileOpen={mobileOpen}
        onClose={handleDrawerToggle}
        isMobile={isMobile}
      />
      
      {/* Main Content */}
      <div style={{ 
        flex: 1, 
        marginLeft: isMobile ? 0 : '320px',
        paddingTop: isMobile ? 80 : 0
      }}>
        {/* Home Section */}
        <div data-section="home">
          <Home />
        </div>

        {/* About Section */}
        <div data-section="about">
          <About
            name="Dhanush Shetty"
            role="Full Stack Developer"
            onContact={() => scrollToSection('contact')}
            onDownloadResume={() => console.log('Download resume clicked')}
          />
        </div>

        {/* Projects Section */}
        <div data-section="projects">
          <Projects />
          <ProjectSDM />
        </div>

        {/* Contact Section */}
        <div data-section="contact">
          <Contact
            onPhone={() => (window.location.href = 'tel:+91 8088216656')}
            onEmail={() => (window.location.href = 'mailto:dhanushetty2611@gmail.com')}
            onLinkedIn={() => window.open('https://www.linkedin.com/in/dhanush-shetty-b98897374', '_blank', 'noopener,noreferrer')}
          />
        </div>
      </div>
    </div>
  );
}

export default App;