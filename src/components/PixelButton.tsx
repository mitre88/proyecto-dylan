"use client";

import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "grass" | "dirt" | "gold" | "diamond" | "redstone" | "stone";
type Size = "sm" | "md" | "lg";

const variantClasses: Record<Variant, string> = {
  grass: "bg-[#5DBB46] hover:bg-[#6FCF52] active:bg-[#3F8A2E] text-white",
  dirt: "bg-[#8B5A2B] hover:bg-[#A06A2D] active:bg-[#6B3E1B] text-white",
  gold: "bg-[#F8C300] hover:bg-[#FFD400] active:bg-[#B98A00] text-black",
  diamond: "bg-[#4DD0E1] hover:bg-[#7CE9F2] active:bg-[#26A4B5] text-black",
  redstone: "bg-[#D6243A] hover:bg-[#E83A4A] active:bg-[#9F0E20] text-white",
  stone: "bg-[#7C7C7C] hover:bg-[#9C9C9C] active:bg-[#5C5C5C] text-white",
};

const sizeClasses: Record<Size, string> = {
  sm: "text-[10px] px-3 py-2 min-h-[40px]",
  md: "text-[11px] px-5 py-3 min-h-[48px]",
  lg: "text-sm px-6 py-4 min-h-[56px]",
};

interface StyleProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  fullWidth?: boolean;
}

interface BaseProps extends StyleProps {
  children: ReactNode;
}

interface PixelButtonProps
  extends BaseProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "size"> {
  href?: undefined;
}

interface PixelLinkProps extends BaseProps {
  href: string;
  prefetch?: boolean;
  external?: boolean;
}

type Props = PixelButtonProps | PixelLinkProps;

function classes({
  variant = "grass",
  size = "md",
  fullWidth,
  className = "",
}: StyleProps) {
  return `font-display tracking-wide pixel-border pixel-shadow uppercase no-select inline-flex items-center justify-center gap-2 leading-none transition-transform active:translate-y-1 active:shadow-none ${
    variantClasses[variant]
  } ${sizeClasses[size]} ${fullWidth ? "w-full" : ""} ${className}`;
}

export default function PixelButton(props: Props) {
  if ("href" in props && props.href) {
    const { href, prefetch, external, children, ...rest } = props;
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className={classes(rest)}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} prefetch={prefetch} className={classes(rest)}>
        {children}
      </Link>
    );
  }
  const { children, ...rest } = props as PixelButtonProps;
  return (
    <button
      type={rest.type ?? "button"}
      className={`${classes(rest)} hover:-translate-y-0.5`}
      {...rest}
    >
      {children}
    </button>
  );
}
