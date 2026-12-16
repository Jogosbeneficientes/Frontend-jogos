export function ProgressBar({ value, label = 'arrecadado' }: { value: number; label?: string }) {
  return (
    <div className="progress-wrap">
      <div className="progress-track" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
        <span style={{ width: `${Math.min(100, value)}%` }} />
      </div>
      <small>{value}% {label}</small>
    </div>
  );
}
