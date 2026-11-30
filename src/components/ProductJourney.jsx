import { lazy, Suspense } from 'react'
import Img from './Img.jsx'
import DesignJourney, { ImageTabs, Hotspots, FlowSteps, FloorPlan, IMG } from './DesignJourney.jsx'

const Bottle3D = lazy(() => import('./Bottle3D.jsx'))

const productStages = [
  {
    id: 'sketch', name: 'Sketch', title: 'Think on paper',
    text: 'Construction sketches fix the proportions and the push-button mechanism. Hand studies test the grip and the press.',
    points: ['Perspective, section and exploded views', 'One-hand grip and press studies', '3 cap ideas explored, 1 chosen'],
    render: () => <ImageTabs items={[
      { src: 'sk-pd-construct', label: 'Construction', caption: 'Section A-A shows the spring and metering pump inside the flush cap.' },
      { src: 'sk-pd-ergo', label: 'Ergonomics', caption: 'Thumb on the button, one press, one dose. The flat button won.' },
    ]} />,
  },
  {
    id: 'why', name: 'Rationale', title: 'Less, but every part works',
    text: 'A minimal shape only works if every detail earns its place: dosing, protection, shelf presence and refills.',
    render: () => <Hotspots src="pd-hero" ratio="1168 / 880" bg="linear-gradient(90deg, #d4bda3, #b39b80)" alt="Concept serum bottle with flat push-button cap" points={[
      { x: 50, y: 15, title: 'Flat push button', text: 'One press meters one dose. No squeezing, no guessing, no waste.', metric: ['1 press', '= 1 correct dose'] },
      { x: 50, y: 26, title: 'Flush cap sleeve', text: 'The cap is exactly the bottle’s width, so the silhouette stays one clean column and it travels without catching.' },
      { x: 47, y: 52, title: 'Frosted glass', text: 'Softens light and hides drips, so the bottle looks clean on the shelf after weeks of use.' },
      { x: 56, y: 72, title: 'Vertical wordmark', text: 'One small line of type. Calm on a bathroom shelf, still recognisable in a photo.', metric: ['1 line', 'of type on the bottle'] },
      { x: 50, y: 82, title: 'Heavy clear base', text: 'Thick glass lowers the centre of gravity so it doesn’t tip, and adds a premium weight in the hand.' },
    ]} />,
  },
  {
    id: 'flow', name: 'User flow', title: 'Designed around the routine',
    text: 'We map every moment a customer touches the product, from the shelf to the refill, and design each one.',
    render: () => <FlowSteps steps={[
      { title: 'Spot it', time: '3 sec', src: 'pd-hero', does: 'Scans a crowded shelf or a grid of product thumbnails.', design: 'A single clean column with lots of empty space stands out among busy, colourful competitors.', metric: ['3 sec', 'to be noticed'] },
      { title: 'Unbox', time: '20 sec', src: 'pd-unbox', does: 'Slides the sleeve open at home, often on camera.', design: 'A plain sleeve and a moulded pulp tray: a quiet reveal, plastic-free and easy to recycle.' },
      { title: 'Dose', time: 'Daily', src: 'pd-use', pos: '50% 40%', does: 'Presses the button and puts the serum on the fingertips.', design: 'The metering pump gives the same amount every time, so the bottle lasts as long as promised.', metric: ['0 mess', 'in daily use'] },
      { title: 'Refill', time: 'Week 8', src: 'pd-refill', does: 'Runs out and tops up from a pouch.', design: 'The cap unscrews and the bottle is kept. A refill pouch uses far less material than a new bottle.' },
    ]} />,
  },
  {
    id: 'render', name: '3D', title: 'Approve it in 3D',
    text: 'Spin it, switch finishes and press the button for a dose. Clients sign off here, before any moulds or print.',
    render: () => (
      <Suspense fallback={<div className="bottle3d__stage stand3d__loading">Loading 3D bottle…</div>}>
        <Bottle3D />
      </Suspense>
    ),
  },
  {
    id: 'real', name: 'Real', title: 'On the shelf',
    text: 'Samples, print checks and production until it ships. Shown here: real packaging we designed for Lucky Bay.',
    render: () => (
      <div className="journey__real">
        {['lb-p18', 'lb-packaging', 'lb-serum', 'lb-p16'].map((n, i) => (
          <div key={n} className={`journey__shot ${i === 0 ? 'is-wide' : ''}`} style={{ '--i': i }}><Img src={IMG(n)} alt="Lucky Bay packaging by Denvibes" /></div>
        ))}
      </div>
    ),
  },
]

const interiorStages = [
  {
    id: 'sketch', name: 'Sketch', title: 'Draw the experience first',
    text: 'Perspective sketches agree the feeling of the space, then detail sheets size every piece of furniture.',
    points: ['Perspective at eye level (1.6 m)', 'Material and light intent', 'Furniture and joinery details'],
    render: () => <ImageTabs items={[
      { src: 'sk-in-persp', label: 'Perspective', caption: 'One-point perspective at eye level: what a visitor sees on arrival.' },
      { src: 'sk-in-wash', label: 'Materials', caption: 'Oak, travertine and planting: warm, calm and easy to maintain.' },
      { src: 'sk-in-details', label: 'Details', caption: 'Desk section with LED cove and a 740 mm accessible counter.' },
    ]} />,
  },
  {
    id: 'why', name: 'Rationale', title: 'A plan that works without signs',
    text: 'The layout answers usability questions first: where do I go, where do I wait, and how do staff get in without a queue?',
    render: () => <FloorPlan mode="rationale" />,
  },
  {
    id: 'flow', name: 'User flow', title: 'Three people, three routes',
    text: 'Visitors, staff and couriers each get their own clear route through the lobby. Their paths never clash.',
    render: () => <FloorPlan mode="flow" />,
  },
  {
    id: 'exp', name: 'Experience', title: 'How it feels to arrive',
    text: 'Photo-real renders let you stand in the space before it’s built and approve materials, light and mood.',
    render: () => <ImageTabs items={[
      { src: 'lobby-arrival', label: 'First 10 seconds', caption: 'A straight sightline to a lit desk. Warm 3000K light says “welcome”.' },
      { src: 'lobby-main', label: 'The welcome', caption: 'Double height, daylight and a living tree make the brand feel open and confident.' },
      { src: 'lobby-lounge', label: 'Waiting', caption: 'Soft seating and quiet acoustics, with a clear view of the route to the lifts.' },
    ]} />,
  },
]

export default function ProductJourney({ title }) {
  return <DesignJourney stages={productStages} title={title} note="Concept for a fictional brand (“botanica”) created by Denvibes to show our process. The final stage is real client work." />
}
export function InteriorJourney({ title }) {
  return <DesignJourney stages={interiorStages} title={title} note="Concept office lobby created by Denvibes to show our process: sketches, plan and renders." />
}
