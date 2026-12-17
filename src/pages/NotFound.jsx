import { Link } from 'react-router-dom'
import Mascot from '../components/Mascot.jsx'

export default function NotFound() {
  return (
    <div className="container" style={{ textAlign: 'center', padding: '4rem 1rem', display: 'grid', justifyItems: 'center', gap: '.5rem' }}>
      <Mascot mood="thirsty" face size={170} title="A thirsty plant" />
      <h2 className="title-xl">Page not found</h2>
      <p className="text-muted">This page wilted away. Let’s get you back to your plants.</p>
      <Link to="/dashboard" className="btn btn-primary">Go to dashboard</Link>
    </div>
  )
}
