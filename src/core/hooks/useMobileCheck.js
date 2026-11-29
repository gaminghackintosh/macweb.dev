import { useState, useEffect, useCallback, useRef } from "react";

export function useMobileCheck(breakpoint = 1024) {
  const [isMobile, setIsMobile] = useState(false);
  const rafRef = useRef(null);
  const lastUpdateRef = useRef(0);
  const isMobileRef = useRef(false);

  useEffect(() => {
    const checkIsMobile = () => {
      const newIsMobile = window.innerWidth <= breakpoint;
      isMobileRef.current = newIsMobile;
      setIsMobile(newIsMobile);
      lastUpdateRef.current = performance.now();
    };

    checkIsMobile();

    const handler = () => {
      const now = performance.now();
      const elapsed = now - lastUpdateRef.current;
      
      if (elapsed >= 100 || !lastUpdateRef.current) {
        if (rafRef.current) {
          cancelAnimationFrame(rafRef.current);
        }
        
        rafRef.current = requestAnimationFrame(() => {
          const finalIsMobile = window.innerWidth <= breakpoint;
          if (isMobileRef.current !== finalIsMobile) {
            isMobileRef.current = finalIsMobile;
            setIsMobile(finalIsMobile);
            lastUpdateRef.current = performance.now();
          }
          rafRef.current = null;
        });
      }
    };

    window.addEventListener("resize", handler, { passive: true });

    return () => {
      window.removeEventListener("resize", handler);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [breakpoint]);

  return isMobile;
}