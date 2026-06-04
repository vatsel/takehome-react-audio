export type TextContent = {
    title: string;
    cta: string;
    subtitle?: string;
}

type TextAndCtaProps = {
    textContent: TextContent;
    handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    ctaCallback: () => void;    
    inputFileMode?: boolean;
    errorStr?: string;
}

export default function TextAndCta(
    {textContent, inputFileMode, ctaCallback, handleFileChange, errorStr} 
    : TextAndCtaProps
){
    return (
        <div className="flex flex-col items-center gap-3">
            <div className={`flex flex-col items-center gap-0.5
                min-h-14.5
                text-secondary-strongest 
            `}>
                <span className={`text-base text-center leading-6 font-medium whitespace-pre-wrap`}>
                    {textContent.title}
                </span>
                <span className={`
                    text-xs font-normal text-center 
                    whitespace-pre-wrap`}
                >
                    {textContent.subtitle}
                </span>
            </div>

            {inputFileMode 
                ? <label className="cta">
                    {textContent.cta}
                    <input 
                        type="file"
                        className="sr-only"
                        accept=".wav,audio/wav"
                        onChange={handleFileChange}
                    />
                </label>
                : <button 
                    className="cta"
                    type="button"
                    onClick={ctaCallback}
                >
                    {textContent.cta}
                </button>
            }
            <span 
                role="alert" 
                className="min-h-6 text-error text-xs font-semibold whitespace-pre-wrap"
            >
                {errorStr}
            </span>
            
        </div>
    )
}