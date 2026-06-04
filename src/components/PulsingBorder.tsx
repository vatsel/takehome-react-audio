import type { ColorScheme } from "../models";


type Props = {
    strongMode?: boolean;
    tightMode?: boolean;
    secondaryColorsMode?: boolean;
}

export default function PulsingBorder({ strongMode, tightMode, secondaryColorsMode}: Props){

    return (
        <>
            {Array.from({length: 3}).map( (_,i) => 
                <span 
                    key={`pulsing-border${i}`}
                    className={`pulse pulse-animation-loop-in
                        
                        ${strongMode 
                            ? secondaryColorsMode
                                ? 'outline-secondary-strong pulse-more-opaque'
                                : 'outline-primary pulse-more-opaque' 
                            : 'outline-foreground'
                        }
                        ${tightMode ? 'pulse-tight' : ''}
                    `} 
                    aria-hidden 
                />
            )}
        </>
    )
}