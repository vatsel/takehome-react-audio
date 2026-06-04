

type Props = {
    animateLoop?: boolean;
    strongMode?: boolean;
    tightMode?: boolean;
}

export default function PulsingBorder({animateLoop, strongMode, tightMode}: Props){
    return (
        <>
            {Array.from({length: 3}).map( (_,i) => 
                <span 
                    key={`pulsing-border${i}`}
                    className={`pulse 
                        ${animateLoop ? "pulse-animation-loop-in" : ""}
                        
                        ${strongMode 
                            ? 'outline-primary pulse-strong' 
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