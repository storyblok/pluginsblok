// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { setupFieldPlugin } from '@storyblok/field-plugin/test'
import { expect, test, vi } from 'vitest'
import App from './App'

test('renders the plugin', async () => {
  const { cleanUp } = setupFieldPlugin()
  // The plugin loads the folders from the Storyblok API
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({ json: async () => ({ links: {} }) }),
  )
  render(<App />)
  expect(await screen.findByPlaceholderText('Select Folders')).toBeTruthy()
  cleanUp()
})
