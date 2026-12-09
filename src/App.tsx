import { useState } from 'react'
import { Button, type ButtonProps } from './components/Button'
import './App.css'

const variants = ['primary', 'secondary', 'ghost', 'danger'] as const
const sizes = ['small', 'medium', 'large'] as const

function App() {
  const [variant, setVariant] = useState<ButtonProps['variant']>('primary')
  const [size, setSize] = useState<ButtonProps['size']>('medium')
  const [loading, setLoading] = useState(false)
  const [disabled, setDisabled] = useState(false)
  const [message, setMessage] = useState('Click the button to try it.')
  const code = `<Button variant="${variant}" size="${size}"${loading ? ' loading' : ''}${disabled ? ' disabled' : ''}>\n  Continue\n</Button>`

  return (
    <div className="docs">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="brand" href="#main"><span className="brand-mark" aria-hidden="true" />Story playground</a>
        <span className="header-note">Component documentation</span>
      </header>
      <div className="layout">
        <aside className="sidebar">
          <p className="nav-label">Components</p>
          <a className="nav-current" href="#main" aria-current="page">Button <span aria-hidden="true">↗</span></a>
          <nav aria-label="On this page">
            <a href="#playground">Playground</a>
            <a href="#usage">Usage</a>
            <a href="#variants">Variants</a>
            <a href="#sizes">Sizes & states</a>
            <a href="#api">API reference</a>
            <a href="#accessibility">Accessibility</a>
          </nav>
          <p className="sidebar-note">Small components.<br />Thoughtful foundations.</p>
        </aside>
        <main id="main">
          <div className="page-heading"><h1>Button</h1><span className="badge">React + TypeScript</span></div>
          <p className="intro">A clear next step. A flexible, accessible button for the actions that move your interface forward.</p>
          <section id="playground" aria-labelledby="playground-title">
            <div className="section-heading"><h2 id="playground-title">Playground</h2><span>Make it yours</span></div>
            <div className="playground">
              <div className="preview"><Button variant={variant} size={size} loading={loading} disabled={disabled} onClick={() => setMessage('Button clicked. You’re ready to go.')}>Continue <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg></Button><p role="status">{message}</p></div>
              <div className="controls">
                <label>Variant<select value={variant} onChange={event => setVariant(event.target.value as ButtonProps['variant'])}>{variants.map(value => <option key={value}>{value}</option>)}</select></label>
                <label>Size<select value={size} onChange={event => setSize(event.target.value as ButtonProps['size'])}>{sizes.map(value => <option key={value}>{value}</option>)}</select></label>
                <label className="check"><input type="checkbox" checked={loading} onChange={event => setLoading(event.target.checked)} />Loading</label>
                <label className="check"><input type="checkbox" checked={disabled} onChange={event => setDisabled(event.target.checked)} />Disabled</label>
              </div>
            </div>
            <pre aria-label="Playground code"><code>{code}</code></pre>
            <p className="hint">The preview includes an optional decorative arrow. Pass an SVG as a child to add your own.</p>
          </section>
          <section id="usage"><h2>Usage</h2><p>Import the component and give it a clear action label.</p><pre><code>{`import { Button } from './components/Button'\n\n<Button onClick={handleSave}>Save changes</Button>`}</code></pre></section>
          <section id="variants"><h2>One action. The right emphasis.</h2><p>Choose the variant that matches the action’s priority.</p><div className="variant-list">{variants.map(value => <div className="variant-row" key={value}><div><h3>{value}</h3><p>{{ primary: 'The main action. Use sparingly to guide attention.', secondary: 'An alternative action that still needs a visible boundary.', ghost: 'A quieter action, without the visual weight.', danger: 'A destructive action. Be explicit about what happens.' }[value]}</p></div><Button variant={value}>{value === 'danger' ? 'Delete item' : value === 'secondary' ? 'Cancel' : value === 'ghost' ? 'Learn more' : 'Save changes'}</Button></div>)}</div></section>
          <section id="sizes"><h2>Fit the moment</h2><p>Three sizes, with the same considered spacing and proportions.</p><div className="example-strip">{sizes.map(value => <div key={value}><Button size={value}>Continue</Button><span>{value} · {{ small: '32', medium: '40', large: '48' }[value]}px</span></div>)}</div><h3 className="states-heading">Keep the state clear</h3><div className="state-strip"><Button disabled>Unavailable</Button><Button loading>Saving changes</Button></div><p className="hint">Loading prevents repeat clicks and keeps the label visible. Set a useful label while the action is pending.</p></section>
          <section id="api"><h2>API reference</h2><p>All native button attributes, event handlers, and refs are supported.</p><div className="table-scroll"><table><thead><tr><th>Prop</th><th>Type</th><th>Default</th></tr></thead><tbody><tr><td>variant</td><td>primary | secondary | ghost | danger</td><td>primary</td></tr><tr><td>size</td><td>small | medium | large</td><td>medium</td></tr><tr><td>loading</td><td>boolean</td><td>false</td></tr><tr><td>disabled</td><td>boolean</td><td>false</td></tr><tr><td>type</td><td>button | submit | reset</td><td>button</td></tr><tr><td>children</td><td>ReactNode</td><td>—</td></tr></tbody></table></div></section>
          <section id="accessibility"><h2>Accessible by default</h2><ul className="guidance"><li>Native button semantics support Enter and Space, with a visible keyboard focus ring.</li><li>Loading sets <code>aria-busy</code> and disables interaction. Announce completion in your application with a live status message.</li><li>Give icon-only buttons an <code>aria-label</code>. Mark decorative icons <code>aria-hidden</code>.</li><li>Use a link for navigation. Use <code>type="submit"</code> when submitting a form.</li></ul></section>
          <footer>Built to be used, adapted, and made your own.</footer>
        </main>
      </div>
    </div>
  )
}
export default App
