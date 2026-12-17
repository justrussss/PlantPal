import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/theme.css'
import App from './App.jsx'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import Dashboard from './pages/Dashboard.jsx'
import PlantDetails from './pages/PlantDetails.jsx'
import Profile from './pages/Profile.jsx'
import NotFound from './pages/NotFound.jsx'
import { PlantProvider } from './state/PlantContext.jsx'

const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/dashboard" replace /> },
  {
    element: <App />,
    children: [
      { path: '/dashboard', element: <Dashboard /> },
      { path: '/plants/:id', element: <PlantDetails /> },
      { path: '/profile', element: <Profile /> },
    ],
  },
  { path: '*', element: <NotFound /> },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PlantProvider>
      <RouterProvider router={router} />
    </PlantProvider>
  </StrictMode>,
)
