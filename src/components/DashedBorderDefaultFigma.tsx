type Props = {
    cornerRadiusPx: number;
    className?: string;
}


export default function DashedBorderDefaultFigma({className, cornerRadiusPx}: Props){
    return (
        <svg
            className={`pointer-events-none absolute
                duration-200 ease-out transition-all
                ${className ? className : ""}
            `}
            style={{
                top: '0.5px',
                left: '0.5px',
                width: 'calc(100% - 1px)',
                height: 'calc(100% - 1px)',
            }}
            overflow="visible"
            aria-hidden
        >
            <rect
                x="0" y="0"
                width="100%" height="100%"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="4 4"
                rx={cornerRadiusPx - 0.5}
            />
        </svg>
    )
}