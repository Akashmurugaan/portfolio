import { useNavigate, useLocation } from 'react-router-dom';

/*
 * Returns go(id): scrolls to a home-page section, or routes to it.
 * - 'about' opens the separate /about page
 * - any other id scrolls on the home page, or navigates to /#id from other pages
 */
export function useSectionNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return id => {
    // Qualifications live on the About page
    if (id === 'qualifications') {
      if (pathname === '/about') document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      else navigate('/about#qualifications');
      return;
    }
    if (id === 'about') {
      if (pathname !== '/about') navigate('/about');
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (pathname === '/') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(`/#${id}`);
    }
  };
}
