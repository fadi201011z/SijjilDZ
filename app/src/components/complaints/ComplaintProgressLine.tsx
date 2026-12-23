type Props = {
  progressPercent: number;
};

export function ComplaintProgressLine({ progressPercent }: Props) {
  const clamped = Math.max(0, Math.min(100, progressPercent));

  return (
    <div
      className="pointer-events-none absolute top-[22px] right-[10%] left-[10%] z-0 hidden h-[3px] sm:block"
      aria-hidden="true"
    >
      <div className="absolute inset-0 rounded-full bg-[#DCEAFF]" />
      <div
        className="absolute inset-y-0 right-0 rounded-full bg-[#0756AD] transition-all duration-500"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
