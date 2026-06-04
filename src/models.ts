
export type FileRejectionReason = 'wrong-type' | 'too-many-files' | 'empty';
export type AcceptRejectionReason = { rejectionReason?: FileRejectionReason };
export type TimerProgress = { timerProgress: number };
export type FileScale = 'Gb' | 'Mb' | 'Kb';

export type CardEvent = {type: 'SERVER_PROGRESS', progress: number } 
    | {type: 'CTA_CLICKED'} 
    | {type: 'FILE_REJECTED', reason: FileRejectionReason } 
    | {type: 'SERVER_DONE'} 
    | {type: 'UPLOAD_STARTED', fileSize: number, fileScale: FileScale } 
    | {type: 'DRAG_ENTER'} 
    | {type: 'DRAG_LEAVE'} 
    | {type: 'SERVER_FAILED'};


export type View = { state: 'ready-to-upload' } & AcceptRejectionReason
    | { state: 'drag-over'} & AcceptRejectionReason
    | { state: 'uploading-audio', fileSize: number, fileScale: FileScale } & TimerProgress
    | { state: 'upload-failed'}
    | { state: 'generating-transcription'} & TimerProgress
    | { state: 'transcription-failed'}
    | { state: 'success' }
    | { state: 'after-component' };

export type ViewState = View['state'];