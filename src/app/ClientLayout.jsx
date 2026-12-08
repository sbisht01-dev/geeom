'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from '@studio-freight/lenis';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Home/Footer';

const PATH_TO_PAGE = {
  '/': 'Home',
  '/services': 'Services',
  '/about': 'About Us',
  '/contact': 'Contact',
  '/resources': 'Resources',
};

export default function ClientLayout({ children }) {
  const pathname = usePathname();
  const [activePage, setActivePage] = useState('Home');

  // Automatically update the active page based on the URL path
  useEffect(() => {
    setActivePage(PATH_TO_PAGE[pathname] ?? '');
  }, [pathname]);

  // --- Lenis Smooth Scroll Setup ---
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5, // How long the animation lasts (in seconds)
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Easing function
      smoothTouch: true, // Enable smooth scrolling for touch devices
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // --- Tab switch title change ---
  useEffect(() => {
    document.initialTitle = document.title;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        // Tab is NOT visible (user switched away)
        document.title = 'Come back to your future.';
      } else {
        document.title = document.initialTitle;
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange, false);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <>
      <Navbar activePage={activePage} />
      <main>
        {children}
        <Footer />
      </main>
    </>
  );
}
