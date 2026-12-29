import type { ComponentProps } from "react";

export function Button({ type = "button", className = "", ...props }: ComponentProps<"button">) {
  return (
    <button
      type={type}
      className={`rounded-lg bg-primary px-4 py-2 font-medium text-on-primary enabled:hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:opacity-50 ${className}`}
      {...props}
    />
  );
}
