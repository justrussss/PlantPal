import { Outlet } from 'react-router-dom'
import Header from './components/Header.jsx'
import NotificationManager from './components/NotificationManager.jsx'

function App() {
  return (
    <div className="app">
      <Header />
      <NotificationManager />
      <main className="container">
        <Outlet />
      </main>
    </div>
  )
}

export default App
