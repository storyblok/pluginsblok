// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { setupFieldPlugin } from '@storyblok/field-plugin/test'
import { expect, test } from 'vitest'
import App from './App'

test('renders the plugin', async () => {
  const { cleanUp } = setupFieldPlugin()
  render(<App />)
  expect(await screen.findByText(/Set the HOST_URL option/)).toBeTruthy()
  cleanUp()
})
