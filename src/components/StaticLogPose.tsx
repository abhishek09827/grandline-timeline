export function StaticLogPose() {
  return (
    <svg
      viewBox="0 0 120 120"
      className="w-24 h-24 sm:w-28 sm:h-28 shrink-0"
      fill="none"
      aria-label="Grand Line Log Pose"
    >
      <circle cx="60" cy="60" r="46" stroke="var(--border)" strokeWidth="2" />
      <circle cx="60" cy="60" r="36" fill="var(--surface-1)" stroke="var(--gold)" strokeWidth="3" />
      <circle cx="60" cy="60" r="28" fill="var(--surface-2)" stroke="var(--info)" strokeWidth="1.2" strokeOpacity="0.6" />
      <polygon points="60,34 65,60 60,64 55,60" fill="var(--gold)" />
      <polygon points="60,86 65,60 60,56 55,60" fill="var(--info)" />
      <circle cx="60" cy="60" r="4" fill="var(--text)" />
    </svg>
  );
}
