export default function HomeSectionFallback({
  minHeight = "min-h-[280px]",
}: {
  minHeight?: string;
}) {
  return (
    <div
      className={`${minHeight} animate-pulse bg-slate-50 dark:bg-[#0d1117]`}
      aria-hidden
    />
  );
}
