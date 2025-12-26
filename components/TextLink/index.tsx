import clsx from "clsx";
import Link, { type LinkProps } from "next/link";
import type { ReactNode } from "react";

type TextLinkColor =
  | "primary"
  | "secondary"
  | "accent"
  | "neutral"
  | "info"
  | "success"
  | "warning"
  | "error";

interface TextLinkProps extends LinkProps {
  children: ReactNode;
  color?: TextLinkColor;
  className?: string;
}

const COLOR_CLASSES: Record<TextLinkColor, string> = {
  primary: "link-primary",
  secondary: "link-secondary",
  accent: "link-accent",
  neutral: "link-neutral",
  info: "link-info",
  success: "link-success",
  warning: "link-warning",
  error: "link-error",
};

const TextLink = ({
  children,
  color = "primary",
  className,
  ...props
}: TextLinkProps) => (
  <Link className={clsx("link", COLOR_CLASSES[color], className)} {...props}>
    {children}
  </Link>
);

export default TextLink;
