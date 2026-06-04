import type { TextContent } from "./components/TextAndCta";
import type { FileRejectionReason, ViewState } from "./models";

const ERR_INCORRECT_FILETYPE = "Isn't a .wav file";
const ERR_MULTIPLE_FILES = 'Too many files';
const ERR_NO_FILE = 'No file selected';

const ERR_SERVER = 'Something went wrong on our side';
const ERR_CONNECTION = 'Please check your connection';
const ABORTED = 'Cancelled';

export const ERROR_MAP: Record<FileRejectionReason, string> = {
    'wrong-type' : ERR_INCORRECT_FILETYPE,
    'empty': ERR_NO_FILE,
    'too-many-files' : ERR_MULTIPLE_FILES,
}

export const CONTENT_MAP: Record<ViewState, TextContent> = {
    'ready-to-upload': { 
        title: 'Upload voice recording', 
        subtitle: 'Drag and drop WAV-file\nto generate transcription or',
        cta: 'Browse files',
    },
    'drag-over': { 
        title: 'Upload voice recording', 
        subtitle: 'Drag and drop WAV-file\nto generate transcription or',
        cta: 'Browse files',
    },
    'uploading-audio': {
        title: 'Uploading...',
        cta: 'Cancel',
    },
    'upload-failed': {
        title: 'Upload failed',
        cta: 'Retry',
    },
    'generating-transcription': {
        title: 'Transcribing...',
        cta: 'Cancel',
    },
    'transcription-failed': {
        title: 'Transcription failed',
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
