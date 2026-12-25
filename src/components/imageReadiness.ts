import { createContext } from "react";

/**
 * False while a deck scene is too far away to be worth downloading. Every scene
 * is stacked in the same viewport, so `loading="lazy"` alone never defers them.
 */
export const ImageReadiness = createContext(true);
