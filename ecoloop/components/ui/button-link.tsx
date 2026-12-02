import Link from "next/link";
import type { ComponentProps } from "react";

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: "primary" | "secondary";
  size?: "default" | "small";
};

export function ButtonLink({
  children,
  className = "",
  size = "default",
  variant = "primary",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={`button button--${variant}${size === "small" ? " button--small" : ""}${className ? ` ${className}` : ""}`}
      {...props}
    >
      {children}
    </Link>
  );
}
