


# Setup instructions
This is a Vite + React build with NO dependencies. 

Run with
`npm install && npm run dev`




## Potentially non-obvious features
- Very simple keyboard navigation with focus highlighting in the primary colour
- Accessibility support: aria labels, including aria values on the radial bar. aria-hidden for decorative icons
- Prefers-reduced-motion support (animations become instant as we need them to render forward)
- I've added a stateReducer and event system to manage all the various transitions


## Assumptions
- This component accepts a **single file** as granola could generate a single recording for the ease of the user. Tradeoffs: 
**Upside** The happy path completes quickly with less inputs and more intuitively. It's assumed to be the far more common practice
**Downside** If the recording is over several files, the user will need to redo the flow, but it's still possible to do

## Other discussion notes
- The font in Figma appeared to be the system-ui font which is what was implemented
 