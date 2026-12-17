// @vitest-environment jsdom
import { it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { StrictMode } from 'react'
import Dashboard from '../pages/Dashboard.jsx'
import { PlantProvider } from '../state/PlantContext.jsx'

const store = new Map()
vi.stubGlobal('localStorage', {
  getItem: (k) => (store.has(k) ? store.get(k) : null),
  setItem: (k, v) => store.set(k, String(v)),
  removeItem: (k) => store.delete(k),
  clear: () => store.clear(),
})

it('one click on "Try with sample plants" adds each sample once, even in StrictMode', async () => {
  const user = userEvent.setup()
  render(
    <StrictMode>
      <MemoryRouter>
        <PlantProvider><Dashboard /></PlantProvider>
      </MemoryRouter>
    </StrictMode>,
  )
  await user.click(await screen.findByRole('button', { name: 'Try with sample plants' }))
  expect(screen.getAllByRole('heading', { level: 3, name: 'Monty' })).toHaveLength(1)
})
