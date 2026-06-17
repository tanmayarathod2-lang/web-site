import { useEffect, useRef } from "react";

/**
 * Adds the `is-visible` class to the ref'd element when it enters the viewport.
 * Pairs with the `.reveal` base styles defined in index.css.
 */
export const useReveal = (options = { threshold: 0.15 }) => {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add("is-visible");
          observer.disconnect();
        }
      },
      options
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return ref;
};
