type Props = {
    cornerRadiusPx: number;
    className?: string;
}


export default function DashedBorderDefaultFigma({className, cornerRadiusPx}: Props){
    return (
        <svg 
            className={`pointer-events-none absolute inset-0 
                h-full w-full 
                duration-200 ease-out transition-all
                ${className ?? ""}
            `}
            aria-hidden
        >
            <rect
                x="0.5" y="0.5"
                width="calc(100% - 1px)" height="calc(100% - 1px)"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="4 4"
                rx={cornerRadiusPx - 0.5}
            />
            </svg>
    )
}