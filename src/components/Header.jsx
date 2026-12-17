import { Link, NavLink } from 'react-router-dom'
import logoUrl from '../assets/leaf-logo.svg'
import { usePlants } from '../state/PlantContext.jsx'
import { BellIcon } from './Icons.jsx'
import { enableNotifications, notificationsSupported } from '../utils/notifications.js'

const linkClass = ({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`

export default function Header() {
  const { overdueCount } = usePlants()

  // The bell also asks for notification permission the first time it is used.
  const onBell = () => {
    if (notificationsSupported() && Notification.permission === 'default') enableNotifications()
  }

  return (
    <header className="header">
      <div className="header-inner">
        <nav className="nav nav--left" aria-label="Main">
          <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
          <NavLink to="/profile" className={linkClass}>Profile</NavLink>
        </nav>

        <Link to="/dashboard" className="brand">
          <img src={logoUrl} alt="" className="brand-logo" />
          <span className="title">PlantPal</span>
        </Link>

        <div className="nav nav--right">
          <Link
            to="/dashboard"
            className="bell"
            onClick={onBell}
            aria-label={overdueCount ? `${overdueCount} overdue tasks` : 'No overdue tasks'}
            title="Reminders"
          >
            <BellIcon />
            {overdueCount > 0 && <span className="bell-badge">{overdueCount}</span>}
          </Link>
        </div>
      </div>
    </header>
  )
}
