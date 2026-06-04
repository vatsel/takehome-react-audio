import { useState } from 'react';
import AudioUploadCard  from './components/AudioUploadCard'
import type { View } from './models';


const ALL_VIEWS = [
    { state: 'ready-to-upload' },
    {state: 'drag-over' },
    {state: 'uploading-audio', timerProgress: 0, fileSize: 6.5, fileScale: 'Mb'},
    {state: 'upload-failed'},
    {state: 'generating-transcription', timerProgress: 0},
    {state:'transcription-failed'},
    {state:'success' },
    {state:'after-component' },
] satisfies readonly View[];




function App() {

  // testing help only:
  const [componentViewStatus, setComponentViewStatus] = useState<View>(
    {state: 'ready-to-upload'}
  );


  const handleOutOfBoundsDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }

  const handleOutOfBoundsDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }

  const handleOutOfBoundsDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }
  const handleOutOfBoundsOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }
  return (
    <>
      <div 
        className='p-5 flex flex-col items-center gap-4'
        onDrop={handleOutOfBoundsDrop}
        onDragEnter={handleOutOfBoundsDragEnter}
        onDragLeave={handleOutOfBoundsDragLeave}
        onDragOver={handleOutOfBoundsOver}
      >
        {/* Control panel for ease of testing & review */}
        <h1 className='text-secondary-strong/50'>( The rest of the page / ui / nav / etc goes here )</h1>
        <h1 className='text-secondary-strong'>Enable: [light mode / dark mode] </h1>
        <div className="p-5 text-sm flex flex-wrap gap-x-3 tracking-tight">
          <span className="font-semibold text-secondary-strong/80 ">[testing] set state: </span> 
          {ALL_VIEWS.map(view => 
            <span className="flex gap-0.5" key={`status-select-${view.state}`}>
              <input 
                tabIndex={-1} // as this is not part of the assignment
                checked={componentViewStatus.state === view.state}
                onChange={() => setComponentViewStatus(view)}
                
                className="opacity-60"
                type="radio"
              />
              <label className='text-secondary-strong/60'>{view.state}</label>
            </span>
          )} 
        </div>

        {/* manually setting KEY to remount the component */}
        <AudioUploadCard 
          key={componentViewStatus.state} 
          testInitialStatus={componentViewStatus} 
        />
      </div>
    </>
  )
}

export default App
