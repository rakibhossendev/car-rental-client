interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

/**
 * Shared heading block for homepage sections.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  const isLeft = align === "left";

  return (
    <div className={`space-y-3 ${isLeft ? "text-left" : "text-center"}`}>
      <p className="text-xs font-semibold uppercase tracking-widest text-brand">
        {eyebrow}
      </p>

      <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
        {title}
      </h2>

      {description && (
        <p
          className={`max-w-xl text-sm leading-6 text-muted-foreground sm:text-base ${
            isLeft ? "" : "mx-auto"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
