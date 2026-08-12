import { Link } from "react-router-dom";
import type { ButtonHTMLAttributes, MouseEventHandler, ReactNode } from "react";
import { cn } from "../../utils/cn";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  to?: string;
  href?: string;
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  className?: string;
  ariaLabel?: string;
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLElement>;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  to,
  href,
  type = "button",
  className,
  ariaLabel,
  disabled = false,
  onClick,
}: ButtonProps) {
  const buttonClassName = cn("btn", `btn-${variant}`, `btn-${size}`, className);

  if (to) {
    return (
      <Link className={buttonClassName} to={to} aria-label={ariaLabel} onClick={onClick as MouseEventHandler<HTMLAnchorElement>}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a className={buttonClassName} href={href} aria-label={ariaLabel} onClick={onClick as MouseEventHandler<HTMLAnchorElement>}>
        {children}
      </a>
    );
  }

  return (
    <button
      className={buttonClassName}
      type={type}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={onClick as MouseEventHandler<HTMLButtonElement>}
    >
      {children}
    </button>
  );
}