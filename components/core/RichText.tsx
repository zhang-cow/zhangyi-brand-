/**
 * Renders `**marked**` spans in a copy string as <strong>.
 *
 * Used to emphasise achievement figures (500+, 23.02%, 98% …) in both locales
 * without putting raw HTML in the content files. Deliberately minimal: the only
 * syntax is `**…**`, so nothing in the copy can inject markup.
 */
export function RichText({
  text,
  strongClassName = "font-semibold text-ink",
}: {
  text: string;
  /** Override when the surrounding text isn't dark-on-light (e.g. cards). */
  strongClassName?: string;
}) {
  const parts = text.split(/\*\*(.+?)\*\*/g);

  return (
    <>
      {parts.map((part, i) =>
        // Odd indices are the captured groups, i.e. the marked spans.
        i % 2 === 1 ? (
          <strong key={i} className={strongClassName}>
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}
