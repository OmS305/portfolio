import React, { createContext, useContext, useState, useEffect } from 'react';

// Create App Context
const AppContext = createContext();

// Custom hook to use App Context
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

// App Context Provider
export const AppProvider = ({ children }) => {
  // Theme state
  const [theme, setTheme] = useState('dark'); // F1 theme is primarily dark
  
  // Scroll state for navigation highlighting
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollY, setScrollY] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  
  // Loading state
  const [isLoading, setIsLoading] = useState(true);
  
  // Mobile menu state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handle scroll events
  useEffect(() => {
    let scrollTimeout;
    
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);
      setIsScrolling(true);
      
      // Clear existing timeout
      clearTimeout(scrollTimeout);
      
      // Set scrolling to false after scroll ends
      scrollTimeout = setTimeout(() => {
        setIsScrolling(false);
      }, 150);
      
      // Determine active section based on scroll position
      const sections = ['hero', 'about', 'skills', 'experience', 'projects', 'achievements', 'contact'];
      const sectionElements = sections.map(id => document.getElementById(id));
      
      let currentSection = 'hero';
      
      sectionElements.forEach((element, index) => {
        if (element) {
          const rect = element.getBoundingClientRect();
          const sectionTop = rect.top + currentScrollY;
          const sectionHeight = rect.height;
          
          // Check if section is in viewport (with offset for header)
          if (currentScrollY >= sectionTop - 100 && currentScrollY < sectionTop + sectionHeight - 100) {
            currentSection = sections[index];
          }
        }
      });
      
      setActiveSection(currentSection);
    };

    // Add scroll listener
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Initial call to set active section
    handleScroll();
    
    // Cleanup
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);

  // Handle initial loading
  useEffect(() => {
    // Disable loading immediately for debugging
    setIsLoading(false);
    
    // const loadingTimer = setTimeout(() => {
    //   setIsLoading(false);
    // }, 1000);

    // return () => clearTimeout(loadingTimer);
  }, []);

  // Smooth scroll to section
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80; // Account for fixed header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    
    // Close mobile menu if open
    setIsMobileMenuOpen(false);
  };

  // Toggle mobile menu
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Close mobile menu
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Context value
  const contextValue = {
    // Theme
    theme,
    setTheme,
    
    // Scroll state
    activeSection,
    setActiveSection,
    scrollY,
    isScrolling,
    
    // Loading state
    isLoading,
    setIsLoading,
    
    // Mobile menu
    isMobileMenuOpen,
    toggleMobileMenu,
    closeMobileMenu,
    
    // Navigation functions
    scrollToSection
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContext;