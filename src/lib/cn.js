import clsx from "clsx";

// Thin wrapper so components can compose conditional Tailwind classes
// without pulling in tailwind-merge just for this project's needs.
export function cn(...args) {
  return clsx(...args);
}
