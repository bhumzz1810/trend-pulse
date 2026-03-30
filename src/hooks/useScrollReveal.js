import { useEffect } from 'react';

export function useScrollReveal() {
  useEffect(() => {
    const motionReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const selector = '.reveal, .reveal-left, .reveal-scale';
    const revealElement = (element) => element.classList.add('visible');
    const observeTree = (observer, node) => {
      if (!(node instanceof Element)) return;

      if (node.matches(selector) && !node.classList.contains('visible')) {
        observer.observe(node);
      }

      node.querySelectorAll(selector).forEach((element) => {
        if (!element.classList.contains('visible')) {
          observer.observe(element);
        }
      });
    };

    if (motionReduced || !('IntersectionObserver' in window)) {
      document.querySelectorAll(selector).forEach(revealElement);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          revealElement(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll(selector).forEach((element) => {
      if (!element.classList.contains('visible')) {
        observer.observe(element);
      }
    });

    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => observeTree(observer, node));
      });
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      mutationObserver.disconnect();
      observer.disconnect();
    };
  }, []);
}
