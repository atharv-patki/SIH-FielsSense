"use client";

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Menu, X, ChevronDown, Globe, Download } from 'lucide-react';
import AuthModal from '@/components/forms/AuthModal';
import styles from './Navbar.module.scss';

const Navbar = () => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentLang, setCurrentLang] = useState('EN');
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      // Update active section based on scroll position
      const sections = ['home', 'about', 'features', 'ai', 'fpi', 'contact'];
      const scrollPos = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;
          
          if (scrollPos >= offsetTop && scrollPos < offsetBottom) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setShowLangDropdown(false);
  }, [pathname]);

  const navigation = [
    { name: 'Home', section: 'home' },
    { name: 'About', section: 'about' },
    { name: 'Features', section: 'features' },
    { name: 'AI', section: 'ai' },
    { name: 'FPI', section: 'fpi' },
    { name: 'Contact', section: 'contact' },
  ];

  const languages = [
    { code: 'EN', name: 'English', flag: '🇺🇸' },
    { code: 'HI', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'MR', name: 'मराठी', flag: '🇮🇳' },
    { code: 'TE', name: 'తెలుగు', flag: '🇮🇳' },
  ];

  const handleLanguageChange = (langCode: string) => {
    setCurrentLang(langCode);
    setShowLangDropdown(false);
  };

  const handleGetStartedClick = () => {
    setShowAuthModal(true);
  };

  // Handle Download App Click
  const handleDownloadAppClick = () => {
    const element = document.getElementById('mobile-app');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      alert('FieldSense mobile app coming soon! Download will be available shortly.');
    }
  };

  const handleCloseAuthModal = () => {
    setShowAuthModal(false);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  const handleNavClick = (e: React.MouseEvent, section: string) => {
    e.preventDefault();
    scrollToSection(section);
  };

  return (
    <>
      <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
        <div className={styles.container}>
          {/* Logo */}
          <button 
            onClick={(e) => handleNavClick(e, 'home')}
            className={styles.logo}
            type="button"
          >
            <div className={styles.logoIcon}>
              <span className={styles.icon}>🌱</span>
            </div>
            <div className={styles.logoText}>
              <span className={styles.logoName}>FieldSense</span>
              <span className={styles.logoTagline}>Powered by KrishiMitra AI</span>
            </div>
          </button>

          {/* Navigation */}
          <nav className={styles.nav}>
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={(e) => handleNavClick(e, item.section)}
                className={`${styles.navLink} ${activeSection === item.section ? styles.active : ''}`}
                type="button"
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className={styles.actions}>
            {/* Language Selector */}
            <div className={styles.langSelector}>
              <button 
                className={styles.langButton}
                onClick={() => setShowLangDropdown(!showLangDropdown)}
                type="button"
              >
                <Globe size={16} />
                <span>{currentLang}</span>
                <ChevronDown size={14} className={showLangDropdown ? styles.rotated : ''} />
              </button>
              
              {showLangDropdown && (
                <div className={styles.langDropdown}>
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      className={`${styles.langOption} ${currentLang === lang.code ? styles.active : ''}`}
                      onClick={() => handleLanguageChange(lang.code)}
                      type="button"
                    >
                      <span className={styles.flag}>{lang.flag}</span>
                      <span>{lang.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Get Started Button */}
            <button 
              className={styles.getStartedBtn}
              onClick={handleGetStartedClick}
              type="button"
            >
              Get Started
            </button>

            {/* 🔥 Download App Button - WHITE BACKGROUND, GREEN TEXT & BORDER, CAPSULE SHAPE */}
            <button 
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.75rem 1.25rem', // 🔥 Same size as Get Started
                background: 'white', // 🔥 White background
                border: '2px solid #16a34a', // 🔥 Green border
                color: '#16a34a', // 🔥 Green text
                borderRadius: '50px', // 🔥 Capsule shape (fully rounded)
                fontWeight: '600',
                fontSize: '0.875rem',
                transition: 'all 0.2s ease',
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#16a34a'; // 🔥 Green background on hover
                e.currentTarget.style.color = 'white'; // 🔥 White text on hover
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(22, 163, 74, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'white'; // 🔥 Back to white
                e.currentTarget.style.color = '#16a34a'; // 🔥 Back to green text
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
              onClick={handleDownloadAppClick}
              type="button"
            >
              <Download size={16} />
              <span>Download App</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              className={styles.mobileMenuBtn}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle mobile menu"
              type="button"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`${styles.mobileMenu} ${isMobileMenuOpen ? styles.open : ''}`}>
          <div className={styles.mobileMenuContent}>
            <div className={styles.mobileNav}>
              {navigation.map((item) => (
                <button
                  key={item.name}
                  onClick={(e) => handleNavClick(e, item.section)}
                  className={`${styles.mobileNavLink} ${activeSection === item.section ? styles.active : ''}`}
                  type="button"
                >
                  {item.name}
                </button>
              ))}
              
              <Link 
                href="/dashboard" 
                className={styles.mobileDashboardLink}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Dashboard
              </Link>
            </div>

            <div className={styles.mobileActions}>
              <button 
                className={styles.mobileGetStarted}
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  handleGetStartedClick();
                }}
                type="button"
              >
                Get Started
              </button>

              {/* 🔥 Mobile Download App Button - WHITE BACKGROUND, GREEN TEXT & BORDER, CAPSULE SHAPE */}
              <button 
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  justifyContent: 'center',
                  width: '100%',
                  padding: '0.875rem', // 🔥 Same size as Get Started mobile
                  background: 'white', // 🔥 White background
                  border: '2px solid #16a34a', // 🔥 Green border
                  color: '#16a34a', // 🔥 Green text
                  borderRadius: '50px', // 🔥 Capsule shape
                  fontWeight: '600',
                  fontSize: '0.9rem',
                  marginTop: '0.75rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#16a34a'; // 🔥 Green background on hover
                  e.currentTarget.style.color = 'white'; // 🔥 White text on hover
                  e.currentTarget.style.transform = 'translateY(-1px)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(22, 163, 74, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'white'; // 🔥 Back to white
                  e.currentTarget.style.color = '#16a34a'; // 🔥 Back to green text
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  handleDownloadAppClick();
                }}
                type="button"
              >
                <Download size={16} />
                <span>Download App</span>
              </button>
            </div>

            <div className={styles.mobileLangSelector}>
              <div className={styles.mobileLangTitle}>Language</div>
              <div className={styles.mobileLangOptions}>
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    className={`${styles.mobileLangBtn} ${currentLang === lang.code ? styles.active : ''}`}
                    onClick={() => handleLanguageChange(lang.code)}
                    type="button"
                  >
                    <span className={styles.flag}>{lang.flag}</span>
                    <span>{lang.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div 
            className={styles.mobileMenuOverlay}
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
      </header>

      {showAuthModal && (
        <AuthModal onClose={handleCloseAuthModal} />
      )}
    </>
  );
};

export default Navbar;
