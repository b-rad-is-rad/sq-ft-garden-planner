export function ScheduleCell({
  window,
  bare = false,
}: {
  window: { relative: string; dateRange?: string };
  bare?: boolean;
}) {
  return (
    <div>
      {window.dateRange && (
        <span className="font-mono text-sm block">{window.dateRange}</span>
      )}
      <span className={window.dateRange ? "text-xs text-muted-foreground" : "text-sm"}>
        {bare && window.dateRange ? null : window.relative}
      </span>
    </div>
  );
}
