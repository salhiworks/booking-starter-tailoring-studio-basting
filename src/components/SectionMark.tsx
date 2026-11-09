/**
 * A section's label: its number, a short run of basting stitch, and its name in
 * small capitals. Decorative — hidden from screen readers; the heading below
 * names the section.
 */
export function SectionMark({ n, label, tone }: { n: number; label: string; tone?: 'on-dark' }) {
  return (
    <p className={`section-mark ${tone ? `section-mark--${tone}` : ''}`} aria-hidden="true">
      <span className="section-mark__n">{String(n).padStart(2, '0')}</span>
      <span className="stitch section-mark__stitch" />
      <span className="section-mark__label">{label}</span>
    </p>
  );
}
