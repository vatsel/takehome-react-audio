import { useRef } from 'react';

type Props = {
    children: React.ReactNode; 
    dragEnabled: boolean;
    onDraggingActive: () => void;
    onDraggingInactive: () => void;
    onHandleFiles: (files: FileList | null) => void;
    className?: string;
}

export default function AudioUploadCardShell(
    { children, dragEnabled, onDraggingActive, onDraggingInactive, onHandleFiles, className } 
    : Props
){

    const dragCounterRef = useRef(0);

    const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();

        if (!dragEnabled) return;

        dragCounterRef.current++;
        if (e.dataTransfer.types.includes('Files')) onDraggingActive();
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();

        if (!dragEnabled) return;

        dragCounterRef.current = Math.max(0, dragCounterRef.current - 1);
        if (dragCounterRef.current === 0) onDraggingInactive();
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();

        if (!dragEnabled) return;
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();

        if (!dragEnabled) return;

        dragCounterRef.current = 0;
        onDraggingInactive();
        onHandleFiles(e.dataTransfer.files);
    };


    return (
        <div
            role="region"
            aria-label="Upload audio file"
            className={`relative flex flex-col gap-16
                w-75 h-100
                items-center justify-center
                rounded-3xl
                transition-colors
                duration-400 ease-out
                ${className ? className : ''};
            `}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
        >
            
            {children}
        </div>
    )
}