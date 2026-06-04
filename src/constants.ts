import type { TextContent } from "./components/TextAndCta";
import type { ActionFailureReason, FileRejectionReason, ViewState } from "./models";


export const WAIT_COMPLETE_HOLD_MS = 400;
export const MAX_FILE_SIZE_BYTES = 2 * 1024 ** 3; // 2 GB

const ERR_INCORRECT_FILETYPE = "Isn't a .wav file";
const ERR_MULTIPLE_FILES = 'Upload one file at a time';
const ERR_NO_FILE = 'No file selected';
const ERR_TOO_LARGE = 'File exceeds the 2 GB limit';

const ERR_SERVER = 'We had an error on our side\nplease try again';
const ERR_CONNECTION = 'There was a connection error\nplease try again';
const ABORTED = 'Cancelled by user';

export const FAILURE_REASON_MAP: Record<ActionFailureReason, string> = {
    'server-error':     ERR_SERVER,
    'connection-error': ERR_CONNECTION,
    'cancelled':        ABORTED,
};

export const ERROR_MAP: Record<FileRejectionReason, string> = {
    'wrong-type' : ERR_INCORRECT_FILETYPE,
    'empty': ERR_NO_FILE,
    'too-many-files' : ERR_MULTIPLE_FILES,
    'too-large': ERR_TOO_LARGE,
}

const UPLOAD_TEXTS = { 
    title: 'Upload voice recording', 
    subtitle: 'Drag and drop WAV-file\nto generate transcription or',
    cta: 'Browse files',
};

const TRANSCRIBING_TEXTS = {
    title: 'Transcribing...',
    cta: 'Cancel',
};

const UPLOADING_TEXTS = {
    title: 'Uploading...',
    cta: 'Cancel',
};

export const CONTENT_MAP: Record<ViewState, TextContent> = {
    'ready-to-upload': UPLOAD_TEXTS,
    'drag-over': UPLOAD_TEXTS,
    'uploading-audio': UPLOADING_TEXTS,
    'upload-complete': UPLOADING_TEXTS,
    'upload-failed': {
        title: 'Upload incomplete',
        cta: 'Retry',
    },
    'generating-transcription': TRANSCRIBING_TEXTS,
    'transcription-complete': TRANSCRIBING_TEXTS,
    'transcription-failed': {
        title: "Transcription incomplete",
        cta: 'Retry',
    },
    'success': {
        title: 'Uploaded\nsuccessfully!',
        cta: 'Continue',
    },
    'after-component': {
        title: '(the demo is done)',
        cta: 'Restart',
    },
};

export const LIVE_ARIA_ANNOUNCEMENTS: Partial<Record<ViewState, string>> = {
    'uploading-audio':           'Uploading audio file',
    'generating-transcription':  'Transcribing audio',
    'success':                   'Upload complete',
    'upload-failed':             'Upload failed',
    'transcription-failed':      'Transcription failed',
};