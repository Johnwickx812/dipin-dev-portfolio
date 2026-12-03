import { createContext, useContext } from 'react';

export const SmoothScrollContext = createContext({
  scrollTo: () => {},
  prefersReducedMotion: false,
});

export const useSmoothScroll = () => useContext(SmoothScrollContext);
