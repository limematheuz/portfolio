import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-lg font-mono text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default:
          "border border-accent/30 bg-accent-soft px-2.5 py-1 text-accent",
        subtle:
          "border border-border bg-elevated px-2.5 py-1 text-foreground/90",
        outline:
          "border border-border bg-transparent px-2.5 py-1 text-muted",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-xl font-sans text-sm font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-accent px-5 py-2.5 text-accent-foreground shadow-sm hover:opacity-90",
        secondary:
          "border border-border bg-surface px-5 py-2.5 text-foreground hover:border-accent/45 hover:bg-elevated",
        ghost:
          "px-3 py-2 text-muted hover:bg-elevated hover:text-foreground",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  }
);

export interface ButtonLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof buttonVariants> {}

export function ButtonLink({
  className,
  variant,
  ...props
}: ButtonLinkProps) {
  return (
    <a className={cn(buttonVariants({ variant }), className)} {...props} />
  );
}

export function SectionHeading({
  title,
  subtitle,
  className,
}: {
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl space-y-2.5", className)}>
      <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base leading-relaxed text-muted">{subtitle}</p>
      )}
    </div>
  );
}
