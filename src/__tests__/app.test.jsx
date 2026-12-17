// @vitest-environment jsdom
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen, cleanup, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import App from '../App.jsx'
import Dashboard from '../pages/Dashboard.jsx'
import PlantDetails from '../pages/PlantDetails.jsx'
import Profile from '../pages/Profile.jsx'
import { PlantProvider } from '../state/PlantContext.jsx'

// Node's own experimental localStorage shadows jsdom's, so use a plain in-memory one.
const store = new Map()
vi.stubGlobal('localStorage', {
  getItem: (k) => (store.has(k) ? store.get(k) : null),
  setItem: (k, v) => store.set(k, String(v)),
  removeItem: (k) => store.delete(k),
  clear: () => store.clear(),
})

function mount(path = '/dashboard') {
  const router = createMemoryRouter(
    [{
      element: <App />,
      children: [
        { path: '/dashboard', element: <Dashboard /> },
        { path: '/plants/:id', element: <PlantDetails /> },
        { path: '/profile', element: <Profile /> },
      ],
    }],
    { initialEntries: [path] },
  )
  return render(<PlantProvider><RouterProvider router={router} /></PlantProvider>)
}

describe('PlantPal app', () => {
  beforeEach(() => {
    cleanup()
    localStorage.clear()
  })

  it('opens straight on the dashboard with no login', async () => {
    mount()
    expect(await screen.findByText('Care tasks')).toBeTruthy()
    expect(screen.queryByText(/log in|sign up|password/i)).toBeNull()
  })

  it('loads sample plants, shows overdue tasks, and Done clears one', async () => {
    const user = userEvent.setup()
    mount()
    await user.click(await screen.findByRole('button', { name: 'Try with sample plants' }))
    const overdueTab = screen.getByRole('tab', { name: /Overdue/ })
    const before = Number(overdueTab.textContent.match(/\d+/)[0])
    expect(before).toBeGreaterThan(0)
    await user.click(screen.getAllByRole('button', { name: 'Done' })[0])
    await waitFor(() =>
      expect(Number(screen.getByRole('tab', { name: /Overdue/ }).textContent.match(/\d+/)[0])).toBe(before - 1),
    )
  })

  it('keeps plants after a reload', async () => {
    const user = userEvent.setup()
    mount()
    await user.click(await screen.findByRole('button', { name: 'Try with sample plants' }))
    cleanup()
    mount()
    expect((await screen.findAllByText('Monty')).length).toBeGreaterThan(0)
  })

  it('adds a plant with validation and can edit and undo logs', async () => {
    const user = userEvent.setup()
    mount()
    await user.click(await screen.findByRole('button', { name: '+ New plant' }))
    await user.click(screen.getByRole('button', { name: 'Add Plant' }))
    expect(await screen.findByText('Give your plant a name')).toBeTruthy()
    await user.type(screen.getByLabelText('Name'), 'Fern')
    await user.click(screen.getByRole('button', { name: 'Add Plant' }))
    await user.click(await screen.findByRole('link', { name: /Details/ }))
    await user.click(screen.getAllByRole('button', { name: 'Done' })[0])
    expect(await screen.findByRole('button', { name: 'Delete this log entry' })).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'Undo last' }))
    expect(await screen.findByText('No logs yet.')).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'Edit' }))
    await user.clear(screen.getByLabelText('Name'))
    await user.type(screen.getByLabelText('Name'), 'Big Fern')
    await user.click(screen.getByRole('button', { name: 'Save changes' }))
    expect(await screen.findByText('Big Fern')).toBeTruthy()
  })

  it('saves a display name and can erase all plants from the profile', async () => {
    const user = userEvent.setup()
    mount()
    await user.click(await screen.findByRole('button', { name: 'Try with sample plants' }))
    await user.click(screen.getByRole('link', { name: 'Profile' }))
    await user.clear(await screen.findByLabelText('Display name'))
    await user.type(screen.getByLabelText('Display name'), 'Russ')
    await user.click(screen.getByRole('button', { name: 'Save name' }))
    expect(await screen.findByText('Saved')).toBeTruthy()
    expect(JSON.parse(localStorage.getItem('plantpal.profile')).name).toBe('Russ')
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    await user.click(screen.getByRole('button', { name: 'Erase all plants' }))
    await waitFor(() => expect(JSON.parse(localStorage.getItem('plantpal.state')).plants).toHaveLength(0))
  })
})
