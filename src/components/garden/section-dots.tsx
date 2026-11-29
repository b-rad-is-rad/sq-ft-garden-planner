import { getDotPositions } from "@/lib/spacing";
import { Vegetable } from "@/lib/vegetables";

export function SectionDots({
  vegetable,
  widthFt,
  heightFt,
  dotClassName = "bg-primary",
}: {
  vegetable: Vegetable;
  widthFt: number;
  heightFt: number;
  dotClassName?: string;
}) {
  const positions = getDotPositions(vegetable.perSquareFoot, widthFt, heightFt, vegetable.dotLayout);

  return (
    <div className="absolute inset-0 pointer-events-none">
      {positions.map((p, i) => (
        <span
          key={i}
          className={`absolute rounded-full ${dotClassName}`}
          style={{
            left: `${p.xPct}%`,
            top: `${p.yPct}%`,
            width: "14%",
            maxWidth: 10,
            aspectRatio: "1 / 1",
            transform: "translate(-50%, -50%)",
          }}
        />
      ))}
    </div>
  );
}
