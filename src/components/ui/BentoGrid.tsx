import { cn } from "../../lib/utils";
import React from "react";

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "grid md:auto-rows-[18rem] grid-cols-1 md:grid-cols-3 gap-6",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "row-span-1 rounded-3xl group/bento hover:shadow-xl transition duration-200 shadow-input bg-white border border-[color:var(--color-border)] justify-between flex flex-col space-y-4 hover:border-brand/40 overflow-hidden",
        className
      )}
    >
      {header && <div className="h-full w-full opacity-60 group-hover/bento:opacity-100 transition duration-200">{header}</div>}
      
      <div className="group-hover/bento:-translate-y-1 transition duration-200 p-8 flex flex-col h-full justify-end">
        {icon && <div className="mb-4">{icon}</div>}
        <div className="font-display font-bold text-dark text-xl mb-2 mt-2">
          {title}
        </div>
        <div className="font-sans font-normal text-slate-500 text-sm leading-relaxed">
          {description}
        </div>
      </div>
    </div>
  );
};
