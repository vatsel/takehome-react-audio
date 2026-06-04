import { useEffect, useRef, useState } from "react";
import { BarsCircle } from "./BarsCircle";
import ExIcon from "./icons/ExIcon";
import PulsingBorder from "./PulsingBorder";
import type { ColorScheme } from "../models";



type Props = {
    percent: number;
    showFailed?: boolean;
    className?: string;
    secondaryColorsMode?: boolean;
};

export default function RadialTimer({ percent, showFailed, className, secondaryColorsMode }: Props){
    const target = Math.min(Math.max(percent, 0), 100);

    const [display, setDisplay] = useState(target);
    const current = useRef(target);
    const reqAnimFrame = useRef<number>(undefined);

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (prefersReduced) {
            current.current = target;
            setDisplay(target);
            return;
        }

        const tick = () => {
            const delta = target - current.current;

            if (Math.abs(delta) < 1) {
                current.current = target;
                setDisplay(target);
                return;
            }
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
            role={showFailed ? "img" : "progressbar"}
            aria-label={showFailed ? "Failed" : undefined}
            aria-valuenow={showFailed ? undefined : roundedPercent}
            aria-valuemin={showFailed ? undefined : 0}
            aria-valuemax={showFailed ? undefined : 100}
            className={`relative flex size-20.5 rounded-full mt-9
                media-enter
                items-center justify-center
                font-normal text-2xl 
                border 
                ${secondaryColorsMode
                    ? "bg-tertiary-weak border-secondary-strong/20 text-secondary-strong timer-shadow-secondary" 
                    : showFailed 
                        ? "bg-tertiary-weak border-tertiary/20 text-tertiary timer-shadow-secondary" 
                        : "bg-primary-weakest border-primary-strong/20 text-primary timer-shadow-primary"} 
                ${className ?? ''}
            `}
        >
            {!showFailed && <PulsingBorder strongMode secondaryColorsMode={secondaryColorsMode} />}

            <BarsCircle percentFilled={showFailed ? 0 : roundedPercent} />

            {showFailed 
                ? <ExIcon />
                : `${roundedPercent}%` 
            }
        </span>
    )
}