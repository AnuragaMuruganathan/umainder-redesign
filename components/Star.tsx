/** The four-point star ornament from the UMA logo. Decorative only. */
export function Star({ className }: { className?: string }) {
  return (
    <svg className={`star ${className ?? ''}`} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M50 0 C53 30 58 44 100 50 C58 56 53 70 50 100 C47 70 42 56 0 50 C42 44 47 30 50 0 Z"
      />
    </svg>
  );
}
