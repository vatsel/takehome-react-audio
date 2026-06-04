import { useEffect, useReducer } from "react";


import ArrowUpIcon from "./icons/ArrowUpIcon";
import DashedBorderDefaultFigma from "./DashedBorderDefaultFigma";
import WaveformIcon from "./icons/WaveformIcon";
import TickIcon from "./icons/TickIcon";
import RadialTimer from "./RadialTimer";
import AudioUploadCardShell from "./AudioUploadCardShell";
import TextAndCta from "./TextAndCta";
import { createEndpoint } from "../server-mock";
import type { CardEvent, View } from "../models";
import { CONTENT_MAP, ERROR_MAP, FAILURE_REASON_MAP, LIVE_ARIA_ANNOUNCEMENTS, MAX_FILE_SIZE_BYTES, WAIT_COMPLETE_HOLD_MS } from "../constants";
import PulsingBorder from "./PulsingBorder";
import { getFileSize } from "../utils";


function stateReducer(viewState: View, cardEvent: CardEvent): View {
    if (cardEvent.type === 'DRAG_ENTER'){
        if (viewState.state === 'ready-to-upload' || viewState.state === 'drag-over'){
            return {
                state: 'drag-over', 
                // carry through any existing feedback
                rejectionReason: viewState.rejectionReason 
            };
        }

    } else if (cardEvent.type === "DRAG_LEAVE"){
        if (viewState.state === 'ready-to-upload' || viewState.state === 'drag-over'){
            return {
                state: 'ready-to-upload', 
                // carry through any existing feedback
                rejectionReason: viewState.rejectionReason 
            };
        }
    } else if (cardEvent.type === "UPLOAD_STARTED"){
        if (viewState.state === 'ready-to-upload' || viewState.state === 'drag-over'){
            return { 
                state: 'uploading-audio', 
                timerProgress: 0, 
                fileSize: cardEvent.fileSize,
                fileScale: cardEvent.fileScale,
            };
        }
      
    } else if (cardEvent.type === 'SERVER_PROGRESS'){
        if (viewState.state === 'uploading-audio') {
            return {
                ...viewState,
                timerProgress: cardEvent.progress,
            };
        }    
        if (viewState.state === 'generating-transcription') {
            return {state: 'generating-transcription', timerProgress: cardEvent.progress };
        }

    } else if (cardEvent.type === 'SERVER_DONE'){
        if (viewState.state === 'uploading-audio') {
            return { state: 'upload-complete', timerProgress: 100, fileSize: viewState.fileSize, fileScale: viewState.fileScale };
        }
        if (viewState.state === 'generating-transcription') {
            return { state: 'transcription-complete', timerProgress: 100 };
        }

        return viewState;

    } else if (cardEvent.type === 'TRANSITION_COMPLETE'){
        if (viewState.state === 'upload-complete') {
            return { state: 'generating-transcription', timerProgress: 0 };
        }
        if (viewState.state === 'transcription-complete') {
            return { state: 'success' };
        }

    } else if (cardEvent.type === 'CTA_CLICKED'){
        switch(viewState.state){
            case 'ready-to-upload':
            case 'drag-over':
                // CTA not present, it's the file browser, ignore
                break;

            case 'transcription-failed':
            case 'upload-failed':
            case 'after-component':
                return {state: 'ready-to-upload'};

            case 'uploading-audio':
            case 'upload-complete':
            case 'generating-transcription':
            case 'transcription-complete':
                return { state: 'ready-to-upload' };

            case 'success':
                return {state: 'after-component'};

            default:
                assertNever(viewState);
        }

    } else if (cardEvent.type === 'SERVER_FAILED'){
        const failureReason = cardEvent.reason;

        if (viewState.state === 'uploading-audio' || viewState.state === 'upload-complete') {
            return { state: 'upload-failed', failureReason };
        }
        
        if (viewState.state === 'generating-transcription' || viewState.state === 'transcription-complete') {
            return { state: 'transcription-failed', failureReason };
        }

    } else if (cardEvent.type === 'FILE_REJECTED'){
        if (viewState.state === 'ready-to-upload' || viewState.state === 'drag-over'){
            return { state: viewState.state, rejectionReason: cardEvent.reason };
        }
    }     

    // no-op, stay where you are
    return viewState; 
}


export default function AudioUploadCard(
    {testInitialStatus}: 
    {testInitialStatus?: View; }
){

    const [ cardStatus, dispatch ] = useReducer(
        stateReducer, testInitialStatus ?? {state: 'ready-to-upload'}
    );

    useEffect(() => {
        if (cardStatus.state !== 'upload-complete' && cardStatus.state !== 'transcription-complete') return;

        const timer = setTimeout(
            () => dispatch({ type: 'TRANSITION_COMPLETE' }),
            WAIT_COMPLETE_HOLD_MS
        );

        return () => clearTimeout(timer);
    }, [cardStatus.state]);

    // simulate server queries
    useEffect(() => {
        if (cardStatus.state !== 'uploading-audio' 
            && cardStatus.state !== 'generating-transcription'){
            return;
        }

        let cancelled = false;
        const query = createEndpoint();   

        async function poll() {
            if (cancelled) return;
            const result = await query();

            // extra safe second return to avoid any race condition
            if (cancelled) return; 

            if (!result.success) { 
                dispatch({ type: 'SERVER_FAILED', reason: 'server-error' }); 
                return; 
            }

            // theoretically we show a dispatch at 100% before the transition
            dispatch({ type: 'SERVER_PROGRESS', progress: result.progress });
            
            if (result.progress >= 100) { 
                dispatch({ type: 'SERVER_DONE' }); 
                return; 
            }

            // recurse
            poll();
        }
        
        // launch poll
        poll();

        return () => { cancelled = true; };
    }, [cardStatus.state]); 


    const handleFiles = (files: FileList | null) => {
        if (!files || files.length === 0){ 
            dispatch({ type: 'FILE_REJECTED', reason: 'empty' }); 
            return; 
        }
        if (files.length > 1){ 
            dispatch({ type: 'FILE_REJECTED', reason: 'too-many-files' }); 
            return; 
        }
        const file = files[0];
        const isWav = file.type === 'audio/wav' 
            || file.type === 'audio/x-wav' 
            || /\.wav$/i.test(file.name);

        if (!isWav) { 
            dispatch({ type: 'FILE_REJECTED', reason: 'wrong-type' }); 
            return; 
        }
        const fileSizeInB = file.size;

        if (fileSizeInB > MAX_FILE_SIZE_BYTES) {
            dispatch({ type: 'FILE_REJECTED', reason: 'too-large' });
            return;
        }

        const [size, scale] = getFileSize(fileSizeInB);
        // all clear
        dispatch({ type: 'UPLOAD_STARTED', fileSize: size, fileScale: scale });
    };

    const handleFileChange = (e : React.ChangeEvent<HTMLInputElement>) => {
        handleFiles(e.target.files);
        e.target.value = '';
    };

    const handleCtaClick = () => {
        dispatch({type: 'CTA_CLICKED'});
    }

    const cardIsPrimaryColour = cardStatus.state === 'drag-over' 
        || cardStatus.state === 'success';
    const canAcceptDrop = cardStatus.state === 'ready-to-upload' 
        || cardStatus.state === 'drag-over';


    return (
        <AudioUploadCardShell
            dragEnabled={canAcceptDrop}
            onDraggingActive={() => dispatch({type: 'DRAG_ENTER'})}
            onDraggingInactive={() => dispatch({type: 'DRAG_LEAVE'})}
            onHandleFiles={handleFiles}
            className={`
                ${cardIsPrimaryColour 
                        ? 'bg-primary-weakest' 
                        : 'bg-secondary-weakest' } 
                ${canAcceptDrop
                    ? 'border border-transparent'
                    : cardIsPrimaryColour
                        ? 'border border-primary/50'
                        : 'border border-secondary-weak'}
            `}
        >
            <span
                aria-live="polite"
                aria-atomic="true"
                className="sr-only"
            >
                {LIVE_ARIA_ANNOUNCEMENTS[cardStatus.state] ?? ''}
            </span>
            {renderContent(
                cardIsPrimaryColour, 
                cardStatus, 
                handleCtaClick, 
                handleFileChange
            )}
        </AudioUploadCardShell>
    );
}

function renderContent(
    cardIsPrimaryColour: boolean,
    cardStatus: View, 
    onCtaClick: () => void,
    onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
){
    const inputFileMode = cardStatus.state === 'drag-over' || cardStatus.state === 'ready-to-upload';
    const errString = 'rejectionReason' in cardStatus && cardStatus.rejectionReason
    ? ERROR_MAP[cardStatus.rejectionReason]
    : "";
    const textContent = CONTENT_MAP[cardStatus.state];

    const subtitle = cardStatus.state === 'uploading-audio'
        ? `${((cardStatus.timerProgress / 100) * cardStatus.fileSize).toFixed(1)}/${cardStatus.fileSize.toFixed(1)}${cardStatus.fileScale}`
        : cardStatus.state === 'upload-complete'
            ? `${cardStatus.fileSize.toFixed(1)}/${cardStatus.fileSize.toFixed(1)}${cardStatus.fileScale}`
            : cardStatus.state === 'upload-failed' || cardStatus.state === 'transcription-failed'
                ? FAILURE_REASON_MAP[cardStatus.failureReason]
                : textContent.subtitle;

    return(
        <>
            {renderMedia(cardIsPrimaryColour, cardStatus)}
            <TextAndCta
                textContent={{ ...textContent, subtitle }}
                handleFileChange={onFileChange}
                ctaCallback={() => onCtaClick()}
                inputFileMode={inputFileMode}
                errorStr={errString}
            />
        </>
    )
}


function assertNever(x: never): never {
    throw new Error(`Unhandled state: ${JSON.stringify(x)}`);
}


function renderMedia(
    cardIsPrimaryColour: boolean,
    cardStatus: View, 
){
    switch(cardStatus.state){
        case 'ready-to-upload': 
        case 'drag-over':
            return (
                <>
                    <DashedBorderDefaultFigma 
                        className={`
                            ${cardIsPrimaryColour 
                                ? 'text-primary/50'
                                : 'text-secondary-weak'}`}
                        cornerRadiusPx={24} // 24 = rounded-3xl
                    />
                    <span className="chip media-enter pointer-events-none">
                        <PulsingBorder 
                            strongMode={cardStatus.state === 'drag-over'} 
                            tightMode={cardStatus.state === 'drag-over'}
                        />
                        <WaveformIcon 
                            className={`${cardIsPrimaryColour 
                                ? 'text-primary animation-waveform-bar'
                                : 'text-tertiary animation-in-waveform-bar'
                            }`} 
                        />
                        <span className={`absolute right-0 bottom-0 
                            translate-x-1/3 translate-y-1/3
                            size-7 rounded-full z-10 
                            border border-foreground/10 
                            grid place-items-center
                            transition-transform duration-200 ease-out
                            shadow-md
                            ${cardIsPrimaryColour 
                                    ? "bg-primary"
                                    : "bg-secondary-weak"}
                            ${cardStatus.state === 'drag-over'
                                ? "-translate-y-10"
                                : ""
                            }
                            `}
                        >
                            <ArrowUpIcon 
                                className={`
                                    duration-200 ease-out transition-all
                                    ${cardIsPrimaryColour 
                                        ? "text-background"
                                        : "text-secondary-strong" }
                                    ${cardStatus.state === 'drag-over' 
                                        ? "rotate-180" 
                                        : ""}
                                `}
                            />
                        </span>
                    </span>
                </>
            );

        case 'uploading-audio':
        case 'upload-complete':
            return <RadialTimer
                key="uploading-audio"
                percent={cardStatus.timerProgress}
            />;

        case 'generating-transcription':
        case 'transcription-complete':
            return <RadialTimer
                key="generating-transcription"
                percent={cardStatus.timerProgress}
                secondaryColorsMode
            />;

        case 'transcription-failed':
        case 'upload-failed':
            return <RadialTimer 
                percent={0}
                showFailed 
            />;

        case 'success':
            return (
                <span className="chip media-enter">
                    <span
                        className={`size-8.5 rounded-full bg-primary/10 
                            grid place-items-center text-primary
                            transition-transform
                            animate-[scale-in_0.2s_ease-out_forwards] 
                            `}
                    >
                        {cardStatus.state === 'success' && <TickIcon />}
                    </span>
                </span>
            );

        case 'after-component':
            return <span className="chip invisible" />

        default:
            assertNever(cardStatus);
    }
}