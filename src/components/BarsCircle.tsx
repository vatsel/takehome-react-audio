const TOTAL_PATHS = 72;

type Props = {
  percentFilled?: number;
}

export function BarsCircle({ percentFilled = 0}: Props) {
  const pathsFilled = Math.round((percentFilled / 100) * TOTAL_PATHS);

  return (
    <svg
        width="76"
        className="absolute"
        height="76"
        viewBox="0 0 76 76"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
      {Array.from({ length: TOTAL_PATHS }, (_, i) => {
        const isFilled = i < pathsFilled;

        return <path
          key={i}
          d="M38 0.75V4.75"
          stroke="currentColor"
          strokeOpacity={isFilled ? 0.5 : 0.2}
          strokeWidth={1.5}
          strokeLinecap="round"
          transform={`rotate(${(i / TOTAL_PATHS) * 360} 38 38)`}
        />
      })}
    </svg>
  );
}
