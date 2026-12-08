'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'About Us', path: '/about' },
  { name: 'Resources', path: '/resources' },
  { name: 'Contact', path: '/contact' },
];

const Navbar = ({ activePage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });
  const itemsRef = useRef([]);

  useEffect(() => {
    const activeIndex = NAV_LINKS.findIndex((link) => link.name === activePage);
    const currentTab = itemsRef.current[activeIndex];

    if (currentTab) {
      setIndicatorStyle({
        left: currentTab.offsetLeft,
        width: currentTab.offsetWidth,
      });
    }
  }, [activePage]);

  return (
    <nav className={styles.nav} aria-label="Main Navigation">
      <div className={styles.brand}>
        <Link href="/" aria-label="GEEOM Securities Home" className={styles.styledLink}>
          <span className={styles.title}>GEEOM Securities</span>
        </Link>
      </div>

      {/* DESKTOP MENU */}
      <div className={styles.desktopMenu} role="menubar">
        <div
          className={styles.slidingIndicator}
          aria-hidden="true"
          style={{
            left: `${indicatorStyle.left}px`,
            width: `${indicatorStyle.width}px`,
          }}
        />

        {NAV_LINKS.map((link, index) => (
          <Link
            key={link.name}
            href={link.path}
            ref={(el) => (itemsRef.current[index] = el)}
            className={`${styles.navLink} ${activePage === link.name ? styles.navLinkActive : ''}`}
            role="menuitem"
          >
            {link.name}
          </Link>
        ))}
      </div>

      <button
        className={styles.hamburgerButton}
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-expanded={isMenuOpen}
        aria-label="Toggle navigation menu"
      >
        {isMenuOpen ? '✕' : '☰'}
      </button>

      {/* MOBILE MENU */}
      <div
        className={`${styles.mobileMenu} ${isMenuOpen ? styles.mobileMenuOpen : ''}`}
        aria-hidden={!isMenuOpen}
      >
        <ul className={styles.mobileNavList}>
          {NAV_LINKS.map((link) => (
            <li key={link.name}>
              <Link
                href={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`${styles.mobileLink} ${activePage === link.name ? styles.mobileLinkActive : ''}`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
