export default function WaveformIcon(props: React.SVGProps<SVGSVGElement>){
    return (
        <svg 
            width="22" 
            height="24" 
            viewBox="0 0 22 24" 
            fill="currentColor" 
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            {...props}
        >
            <rect className="waveform-bar" y="4" width="2" height="16" rx="1"/>
            <rect className="waveform-bar" x="5" width="2" height="24" rx="1"/>
            <rect className="waveform-bar" x="10" y="6" width="2" height="12" rx="1"/>
            <rect className="waveform-bar" x="15" width="2" height="24" rx="1"/>
            <rect className="waveform-bar" x="20" y="9" width="2" height="6" rx="1"/>
        </svg>
    ) 
}
