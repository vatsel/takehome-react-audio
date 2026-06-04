
export type FileRejectionReason = 'wrong-type' | 'too-many-files' | 'empty' | 'too-large';
export type AcceptRejectionReason = { rejectionReason?: FileRejectionReason };
export type ActionFailureReason = 'server-error' | 'connection-error' | 'cancelled';
export type WithFailureReason = { failureReason: ActionFailureReason };
export type TimerProgress = { timerProgress: number };
export type FileScale = 'Gb' | 'Mb' | 'Kb';
export type FileInfo = {fileSize: number, fileScale: FileScale}
export type ColorScheme = 'primary' | 'secondary';

export type CardEvent = {type: 'SERVER_PROGRESS', progress: number }
    | {type: 'CTA_CLICKED'}
    | {type: 'FILE_REJECTED', reason: FileRejectionReason }
    | {type: 'SERVER_DONE'}
    | {type: 'TRANSITION_COMPLETE'}
    | {type: 'UPLOAD_STARTED', fileSize: number, fileScale: FileScale }
    | {type: 'DRAG_ENTER'}
    | {type: 'DRAG_LEAVE'}
    | {type: 'SERVER_FAILED', reason: ActionFailureReason};


export type View = { state: 'ready-to-upload' } & AcceptRejectionReason
    | { state: 'drag-over'} & AcceptRejectionReason
    | { state: 'uploading-audio'} & TimerProgress & FileInfo
    | { state: 'upload-complete' } & TimerProgress & FileInfo
    | { state: 'upload-failed'} & WithFailureReason
    | { state: 'generating-transcription'} & TimerProgress
    | { state: 'transcription-complete'} & TimerProgress
    | { state: 'transcription-failed'} & WithFailureReason
    | { state: 'success' }
    | { state: 'after-component' };

export type ViewState = View['state'];