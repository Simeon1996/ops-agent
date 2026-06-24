import { cn } from "@/lib/utils";
import { getPerson } from "@/lib/data/people";

interface Props {
  personId: string;
  size?: number;
  className?: string;
}

/** Initials avatar tinted with the person's color. */
export function Avatar({ personId, size = 28, className }: Props) {
  const person = getPerson(personId);
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center font-medium text-white",
        className,
      )}
      style={{
        width: size,
        height: size,
        borderRadius: 9999,
        background: person.color,
        fontSize: Math.round(size * 0.4),
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.18)",
      }}
      title={`${person.name} · ${person.role}`}
    >
      {person.initials}
    </span>
  );
}
