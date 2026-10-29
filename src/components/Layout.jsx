import { useLayoutEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import ScrollTopButton from './ScrollTopButton.jsx';

export default function Layout() {
  const { pathname } = useLocation();

  // Jump (not smooth-scroll) to the top before the new page paints, so a link
  // clicked low on one page never lands mid-way down the next.
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <ScrollTopButton />
    </>
  );
}
