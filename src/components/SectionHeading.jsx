/**
 * Editorial Section Heading
 * Matches the Mirai visual identity: mono eyebrow with burgundy slash,
 * expressive display headline (with optional accent phrase), and
 * optional vertical hairline + supporting statement.
 */
export default function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  as = 'h2',
  className = '',
  align = 'split',
}) {
  const HeadingTag = as;

  return (
    <div
      className={`flex flex-col gap-6 ${
        align === 'split'
          ? 'lg:flex-row lg:items-end lg:justify-between'
          : 'items-start'
      } ${className}`}
    >
      <div className="max-w-2xl">
        {eyebrow && (
          <p className="font-mono-label text-mirai-muted mb-4 flex items-center gap-2.5">
            <span className="text-mirai-accent font-medium" aria-hidden="true">
              /
            </span>
            <span>{eyebrow}</span>
          </p>
        )}
        <div className="overflow-hidden pb-[0.14em] -mb-[0.14em]">
          <HeadingTag
            data-animate="text-mask"
            className="heading-section text-mirai-text"
          >
            {title}
            {accent && (
              <>
                {' '}
                <span className="text-mirai-accent">{accent}</span>
              </>
            )}
          </HeadingTag>
        </div>
      </div>

      {description && (
        <div
          data-animate="reveal-up"
          className={
            align === 'split'
              ? 'lg:border-l lg:border-white/15 lg:pl-7 lg:max-w-md'
              : 'max-w-xl'
          }
        >
          <p className="prose-body text-sm sm:text-base">{description}</p>
        </div>
      )}
    </div>
  );
}
