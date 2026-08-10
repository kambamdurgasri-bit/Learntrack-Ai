import { cn } from "../../lib/cn.js";

export default function Skeleton({ className }) {
  return (
    <div
      className={cn("animate-pulse rounded-lg bg-surface-sunken", className)}
      role="status"
      aria-label="Loading"
    />
  );
}
