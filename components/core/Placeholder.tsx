/**
 * Replaceable placeholder shown when a real asset has not been dropped in yet.
 * Calm, neutral, clearly marked — never a fake/generated image.
 */
export function Placeholder({
  label,
  aspect = "aspect-video",
  className = "",
}: {
  label: string;
  aspect?: string;
  className?: string;
}) {
  return (
    <div
      className={`flex ${aspect} w-full items-center justify-center rounded-image border border-dashed border-line bg-divider ${className}`}
    >
      <span className="px-4 text-center text-small text-muted">{label}</span>
    </div>
  );
}
