import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * ScrollToTop handles smooth scrolling on route and hash changes.
 * SEO meta tags, canonicals, hreflang, and JSON-LD are managed exclusively
 * by `src/common/SeoHeadManager.jsx` to prevent duplicate or conflicting tags.
 */
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const timer = setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          if (window.__lenis) {
            window.__lenis.scrollTo(element, { offset: -140 });
          } else {
            const top = element.getBoundingClientRect().top + window.pageYOffset - 140;
            window.scrollTo({ top, behavior: 'smooth' });
          }
        }
      }, 100);
      return () => clearTimeout(timer);
    }

    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant",
      });
    }
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
