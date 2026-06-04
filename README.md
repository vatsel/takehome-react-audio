## Live Build
https://takehome-react-audio.netlify.app


## Setup instructions
This is a Vite + React build with no dependencies. 

Install and run with
`npm install && npm run dev`


## Potentially non-obvious features
- Simple keyboard navigation with focus highlighting in the primary colour
- Accessibility support: aria labels, including aria values on the radial bar. aria-hidden for decorative icons
- Prefers-reduced-motion support (animations become instant as we need them to render forward)
- I've added a stateReducer and event system to manage all the various transitions (hopefully that's not overkill, as it helped not waste time on state debugging)


## Assumptions
This component accepts a **single file** as granola could generate a single recording for the ease of the user. The tradeoffs: 
*Upside* The happy path completes quickly with less inputs and more intuitively. It's assumed to be the far more common practice
*Downside* If the recording is over several files, the user will need to redo the flow, but it's still possible to do


## Other notes
- The font in Figma appeared to be the system-ui font which is what was implemented
- Tested on Chrome 148.0.7778.216, Firefox 151.0.2, Safari 26.4 (21624.1.16.11.4)