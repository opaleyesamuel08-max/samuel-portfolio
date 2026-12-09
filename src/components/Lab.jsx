import { useState } from 'react'
import { DemoForm } from './DemoForm'
import { SectionTitle } from './Work'

const palettes = {
  Cobalt: { ink: '#243BC4', paper: '#E2E7FF' },
  Sage: { ink: '#355331', paper: '#DDEACD' },
  Marigold: { ink: '#624409', paper: '#F4C75B' },
  Peach: { ink: '#743D29', paper: '#F6BA9E' },
}
const devices = { Desktop: 670, Tablet: 475, Mobile: 280 }
const formatPrice = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 })

function PaletteSelect({ value, onChange }) {
  return <label className="control">Accent colour
    <select value={value} onChange={(event) => onChange(event.target.value)}>
      {Object.keys(palettes).map((color) => <option key={color}>{color}</option>)}
    </select>
  </label>
}

function ProductPlayground() {
  const [device, setDevice] = useState('Desktop')
  const [quantity, setQuantity] = useState(1)
  const [wishlisted, setWishlisted] = useState(false)
  const [palette, setPalette] = useState('Cobalt')
  const { ink, paper } = palettes[palette]

  return (
    <div className="lab-body">
      <div className="lab-controls">
        <div className="segmented" role="group" aria-label="Component preview size">
          {Object.keys(devices).map((name) => <button type="button" key={name} aria-pressed={device === name} onClick={() => setDevice(name)}>{name}</button>)}
        </div>
        <PaletteSelect value={palette} onChange={setPalette} />
      </div>
      <p className="lab-note">Preview widths are component simulations without physical device testing.</p>
      <div className="product-stage">
        <div className="product-container" style={{ maxWidth: devices[device], '--product-ink': ink, '--product-paper': paper }}>
          <article className="sample-product">
            <div className="produce">
              <svg viewBox="0 0 200 150" aria-hidden="true">
                <circle cx="100" cy="75" r="60" fill="none" stroke="currentColor" strokeDasharray="3 5" />
                <path d="M56 88c-5-18 11-39 30-35 9-20 40-15 43 6 23-1 31 26 16 42-12 16-72 21-89-13Z" fill="#F6BA9E" stroke="currentColor" strokeWidth="3" />
                <path d="M99 69c-3-19 7-32 29-35-1 14-8 25-21 28 15-5 25 2 28 11-16 4-28 1-36-4-6 11-16 13-26 10 6-12 14-16 26-10Z" fill="#DDEACD" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
            <div className="sample-copy">
              <button type="button" className="wish" aria-label="Wishlist garden tomatoes" aria-pressed={wishlisted} onClick={() => setWishlisted(!wishlisted)}>{wishlisted ? '♥' : '♡'}</button>
              <p className="eyebrow">Fresh produce</p>
              <h4>Garden tomatoes</h4>
              <p>{formatPrice.format(1800)} / basket</p>
              <div className="sale">
                <div className="stepper" role="group" aria-label="Product quantity">
                  <button type="button" aria-label="Decrease quantity" disabled={quantity === 1} onClick={() => setQuantity(quantity - 1)}>−</button>
                  <span>{quantity}</span>
                  <button type="button" aria-label="Increase quantity" disabled={quantity === 99} onClick={() => setQuantity(quantity + 1)}>+</button>
                </div>
                <output aria-label="Total price" aria-live="polite">{formatPrice.format(quantity * 1800)}</output>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  )
}

function DesignPlayground() {
  const [radius, setRadius] = useState(16)
  const [gap, setGap] = useState(12)
  const [palette, setPalette] = useState('Sage')
  const [layout, setLayout] = useState('grid')
  const [copyStatus, setCopyStatus] = useState('')
  const { ink, paper } = palettes[palette]
  const css = ['.preview {', '  display: grid;', '  grid-template-columns: ' + (layout === 'grid' ? 'repeat(3, 1fr)' : '1fr') + ';', '  gap: ' + gap + 'px;', '}', '.preview > div {', '  border-radius: ' + radius + 'px;', '  background: ' + paper + ';', '  color: ' + ink + ';', '}'].join('\n')

  async function copy() {
    try {
      await navigator.clipboard.writeText(css)
      setCopyStatus('CSS copied.')
    } catch {
      setCopyStatus('Clipboard unavailable. Select the CSS to copy it.')
    }
  }

  return (
    <div className="lab-body" onChange={() => setCopyStatus('')}>
      <div className="design-controls">
        <label className="control">Border radius <span>{radius}px</span><input type="range" min="0" max="40" value={radius} onChange={(event) => setRadius(event.target.value)} /></label>
        <label className="control">Spacing <span>{gap}px</span><input type="range" min="0" max="32" value={gap} onChange={(event) => setGap(event.target.value)} /></label>
        <PaletteSelect value={palette} onChange={setPalette} />
        <label className="control">Layout<select value={layout} onChange={(event) => setLayout(event.target.value)}><option value="grid">Grid</option><option value="stack">Stack</option></select></label>
      </div>
      <div className="design-preview" aria-label="CSS layout preview" style={{ gap: gap + 'px', gridTemplateColumns: layout === 'grid' ? 'repeat(3, 1fr)' : '1fr' }}>
        {['●', '◆', '■'].map((shape) => <div key={shape} aria-hidden="true" style={{ borderRadius: radius + 'px', background: paper, color: ink }}>{shape}</div>)}
      </div>
      <pre><code>{css}</code></pre>
      <button type="button" className="button outline" onClick={copy}>Copy CSS</button>
      <div role="status" className="copy-status">{copyStatus}</div>
    </div>
  )
}

const demos = [
  ['Responsive card', 'Responsive component playground', ProductPlayground],
  ['Form validation', 'Interactive form demonstration', DemoForm],
  ['CSS playground', 'CSS design playground', DesignPlayground],
]

export function Lab() {
  const [active, setActive] = useState(0)

  function moveTab(event, index) {
    const moves = { ArrowRight: (index + 1) % demos.length, ArrowLeft: (index + demos.length - 1) % demos.length, Home: 0, End: demos.length - 1 }
    const next = moves[event.key]
    if (next === undefined) return
    event.preventDefault()
    setActive(next)
    document.getElementById('lab-tab-' + next).focus()
  }

  return (
    <section id="lab" tabIndex={-1} className="section lab-section">
      <div className="wrap">
        <SectionTitle number="04" label="Interactive experiments" title="Samuel’s Frontend Lab.">Resize a product card, try a form, or adjust a layout and copy its CSS.</SectionTitle>
        <div className="lab-shell">
          <div className="lab-tabs" role="tablist" aria-label="Frontend experiments">
            {demos.map(([label], index) => <button key={label} id={'lab-tab-' + index} role="tab" type="button" aria-selected={index === active} aria-controls={'lab-panel-' + index} tabIndex={index === active ? 0 : -1} onKeyDown={(event) => moveTab(event, index)} onClick={() => setActive(index)}>{label}</button>)}
          </div>
          {demos.map(([label, title, Demo], index) => (
            <div key={label} id={'lab-panel-' + index} role="tabpanel" aria-labelledby={'lab-tab-' + index} hidden={index !== active} className="lab-panel">
              <h3>{title}</h3>
              <Demo />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
