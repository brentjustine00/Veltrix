"use client";

import { ButtonHTMLAttributes, forwardRef, useRef } from "react";
import { cn } from "@/lib/cn";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
  strength?: number;
};

export const MagneticButton = forwardRef<HTMLButtonElement, Props>(
  function MagneticButton(
    { className, variant = "primary", strength = 18, ...props },
    ref
  ) {
    const innerRef = useRef<HTMLButtonElement | null>(null);

    return (
      <button
        ref={(node) => {
          innerRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        onPointerMove={(e) => {
          const el = innerRef.current;
          if (!el) return;
          const r = el.getBoundingClientRect();
          const x = e.clientX - (r.left + r.width / 2);
          const y = e.clientY - (r.top + r.height / 2);
          el.style.setProperty("--tx", `${(x / r.width) * (strength * 0.4)}px`);
          el.style.setProperty("--ty", `${(y / r.height) * (strength * 0.4)}px`);
        }}
        onPointerLeave={() => {
          const el = innerRef.current;
          if (!el) return;
          el.style.setProperty("--tx", `0px`);
          el.style.setProperty("--ty", `0px`);
        }}
        className={cn(
          "group relative inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold tracking-wide uppercase",
          "transition-all duration-200 will-change-transform",
          "active:scale-[0.97]",
          variant === "primary" && [
            "bg-accent-amber text-[#0e0c09] rounded-lg",
            "hover:bg-accent-orange",
            "shadow-[0_0_20px_rgba(245,158,11,0.2)]",
            "hover:shadow-[0_0_30px_rgba(245,158,11,0.35)]",
          ],
          variant === "secondary" && [
            "bg-transparent text-text rounded-lg",
            "border-2 border-accent-amber/40",
            "hover:border-accent-amber hover:bg-accent-amber/10",
          ],
          className
        )}
        style={{
          transform: "translate3d(var(--tx,0px), var(--ty,0px), 0)",
        }}
        {...props}
      />
    );
  }
);
