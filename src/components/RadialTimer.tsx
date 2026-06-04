import { useEffect, useRef, useState } from "react";
import { BarsCirle } from "./BarsCircle";
import ExIcon from "./icons/ExIcon";
import PulsingBorder from "./PulsingBorder";

type Props = {
    percent: number;
    showFailed?: boolean;
    className?: string;
};

export default function RadialTimer({ percent, showFailed, className }: Props){
    const target = Math.min(Math.max(percent, 0), 100);

    const [display, setDisplay] = useState(target);
    const current = useRef(target);
    const reqAnimFrame = useRef<number>(undefined);

    useEffect(() => {
        const tick = () => {
            const delta = target - current.current;


            if (Math.abs(delta) < 1) {
                // jump to target if the change is too small
                current.current = target;
                setDisplay(target);
                return;
            }
            // the ease-out function
            current.current += Math.sqrt(Math.abs(delta)) * Math.sign(delta) * 0.6;
            setDisplay(current.current);
            reqAnimFrame.current = requestAnimationFrame(tick);
        };
        reqAnimFrame.current = requestAnimationFrame(tick);

        return () => { 
            if (reqAnimFrame.current) cancelAnimationFrame(reqAnimFrame.current); 
        };
    }, [target]);

    const roundedPercent = Math.round(display);

    return (
        <span
            className={`relative flex size-20.5 rounded-full mt-9
                media-enter
                items-center justify-center
                font-normal text-2xl 
                border 
                ${showFailed 
                    ? "bg-tertiary-weak border-tertiary/20 text-tertiary timer-shadow-secondary" 
                    : "bg-primary-weakest border-primary-strong/20 text-primary timer-shadow-primary" 
                }
                ${className ?? ''}
            `}
        >
            <PulsingBorder animateLoop={!showFailed} strongMode />

            <BarsCirle percentFilled={showFailed ? 0 : roundedPercent} />

            {showFailed 
                ? <ExIcon />
                : `${roundedPercent}%` 
            }
        </span>
    )
}