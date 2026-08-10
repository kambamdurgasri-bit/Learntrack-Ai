import { cn } from "../../lib/cn.js";

export default function Card({ as: Tag = "div", className, children, ...props }) {
  return (
    <Tag
      className={cn(
        "rounded-2xl border border-ink-400/10 bg-surface-card p-5 shadow-card",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
