import type { ReactNode } from 'react';

type SectionHeadingProps = {
  index: string;
  title: string;
  children?: ReactNode;
};

/**
 * Documentation-style section header: mono index, title, and a rule line.
 */
export default function SectionHeading({ index, title, children }: SectionHeadingProps) {
  return (
    <div className="mb-10">
      <div className="flex items-center gap-4">
        <span aria-hidden="true" className="font-mono text-sm font-semibold text-brand">
          {index}
        </span>
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
        <span aria-hidden="true" className="h-px flex-1 bg-line/20" />
      </div>
      {children && <div className="mt-3 max-w-2xl text-sm text-subtle">{children}</div>}
    </div>
  );
}
