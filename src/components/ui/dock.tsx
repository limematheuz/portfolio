import React, { createContext, useContext, useRef } from "react";
import {
  motion,
  type MotionValue,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";

interface DockContextValue {
  mouseX: MotionValue<number>;
  iconSize: number;
  iconMagnification: number;
  iconDistance: number;
}

const DockContext = createContext<DockContextValue | null>(null);

export interface DockProps {
  children: React.ReactNode;
  className?: string;
  iconSize?: number;
  iconMagnification?: number;
  iconDistance?: number;
}

export function Dock({
  children,
  className,
  iconSize = 40,
  iconMagnification = 58,
  iconDistance = 135,
}: DockProps) {
  const mouseX = useMotionValue(Infinity);

  return (
    <DockContext.Provider
      value={{ mouseX, iconSize, iconMagnification, iconDistance }}
    >
      <motion.nav
        aria-label="Navegación rápida del portfolio"
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className={cn(
          "mx-auto flex h-14 w-max items-end gap-1.5 rounded-2xl border border-border bg-surface/85 px-2.5 pb-2 shadow-xl backdrop-blur-xl",
          className
        )}
      >
        {children}
      </motion.nav>
    </DockContext.Provider>
  );
}

export interface DockIconProps {
  children: React.ReactNode;
  label: string;
  href?: string;
  onClick?: () => void;
  external?: boolean;
  active?: boolean;
  className?: string;
}

export function DockIcon({
  children,
  label,
  href,
  onClick,
  external = false,
  active = false,
  className,
}: DockIconProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const ctx = useContext(DockContext);

  const fallbackMouseX = useMotionValue(Infinity);
  const mouseX = ctx?.mouseX ?? fallbackMouseX;
  const size = ctx?.iconSize ?? 40;
  const magnification = ctx?.iconMagnification ?? 58;
  const distance = ctx?.iconDistance ?? 135;

  const distanceCalc = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const sizeTransform = useTransform(
    distanceCalc,
    [-distance, 0, distance],
    [size, magnification, size]
  );

  const animatedSize = useSpring(sizeTransform, {
    mass: 0.1,
    stiffness: 170,
    damping: 14,
  });

  const sharedClasses = cn(
    "group/dock relative flex aspect-square items-center justify-center rounded-xl border border-transparent bg-elevated/80 text-muted transition-colors hover:border-accent/40 hover:bg-accent-soft hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
    active && "border-accent/40 bg-accent-soft text-accent",
    className
  );

  const tooltip = (
    <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-border bg-surface px-2 py-0.5 font-mono text-[11px] font-medium text-foreground opacity-0 shadow-md transition-opacity group-hover/dock:opacity-100 group-focus-visible/dock:opacity-100">
      {label}
    </span>
  );

  return (
    <motion.div
      ref={ref}
      style={{ width: animatedSize, height: animatedSize }}
      className="relative flex items-center justify-center"
    >
      {href ? (
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          aria-label={label}
          className={cn(sharedClasses, "h-full w-full")}
        >
          {tooltip}
          {children}
        </a>
      ) : (
        <button
          type="button"
          onClick={onClick}
          aria-label={label}
          className={cn(sharedClasses, "h-full w-full cursor-pointer")}
        >
          {tooltip}
          {children}
        </button>
      )}
    </motion.div>
  );
}

export function DockSeparator() {
  return <div aria-hidden className="mx-0.5 mb-2 h-6 w-px bg-border" />;
}
