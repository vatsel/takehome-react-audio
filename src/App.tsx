import { useState } from 'react';
import AudioUploadCard  from './components/AudioUploadCard'
import type { View } from './models';

type TestEntry = View & { label?: string };

const TEST_ALL_VIEWS = [
    { state: 'ready-to-upload' },
    {state: 'drag-over' },
    {state: 'uploading-audio', timerProgress: 0, fileSize: 6.5, fileScale: 'Mb'},
    {state: 'upload-failed', failureReason: 'connection-error', label: 'upload-bad-connection'},
    {state: 'upload-failed', failureReason: 'server-error',    label: 'upload-server-error'},
    {state: 'generating-transcription', timerProgress: 0},
    {state: 'transcription-failed', failureReason: 'server-error'},
    {state:'success' },
] satisfies readonly TestEntry[];


function App() {

  // Used for the review control panel, would be removed in prod
  const [componentViewStatus, setComponentViewStatus] = useState<View>(
    {state: 'ready-to-upload'}
  );

  const handleOutOfBoundsDrop = (e: React.DragEvent) => {
    e.preventDefault();
    // e.stopPropagation();
  }

  const handleOutOfBoundsDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    // e.stopPropagation();
  }

  const handleOutOfBoundsDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    // e.stopPropagation();
  }
  const handleOutOfBoundsOver = (e: React.DragEvent) => {
    e.preventDefault();
    // e.stopPropagation();
  }
  return (
    <>
      <div 
        className='p-5 flex flex-col items-center gap-4'
        onDrop={handleOutOfBoundsDrop}
        onDragEnter={handleOutOfBoundsDragEnter}
        // onDragLeave={handleOutOfBoundsDragLeave}
        onDragOver={handleOutOfBoundsOver}
      >
        {/* Control panel for ease of testing & review */}
        {/* <span className='text-secondary-strong'>Enable: [light mode / dark mode] </span> */}
        <div className="p-5 text-sm flex flex-wrap gap-x-3 tracking-tight justify-center items-center:w
        ">
          <span className="font-semibold text-secondary-strong  ">[testing] set state: </span> 
          {TEST_ALL_VIEWS.map(view => {
            const entryKey = view.label ?? view.state;
            const isChecked = componentViewStatus.state === view.state &&
                (!('failureReason' in view) ||
                 ('failureReason' in componentViewStatus &&
                  componentViewStatus.failureReason === view.failureReason));
            return (
              <span className="flex items-center gap-0.5" key={`status-select-${entryKey}`}>
                <input
                  tabIndex={-1} // as these are not part of the assignment
                  checked={isChecked}
                  onChange={() => setComponentViewStatus(view)}
                  type="radio"
                />
                <label className='text-secondary-strong'>{entryKey}</label>
              </span>
            );
          })}
        </div>

        {/* KEY is set directly here so that the control panel will force an unmount of the component
        for the benefit of the reviewer */}
        <AudioUploadCard
          key={'failureReason' in componentViewStatus 
            ? `${componentViewStatus.state}-${componentViewStatus.failureReason}` 
            : componentViewStatus.state
          }
          testInitialStatus={componentViewStatus}
        />
      </div>
    </>
  )
}

export default App
