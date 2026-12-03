// @vitest-environment jsdom
import { render, screen } from '@testing-library/vue'
import { setupFieldPlugin } from '@storyblok/field-plugin/test'
import { expect, test } from 'vitest'
import App from './App.vue'

test('renders the plugin', async () => {
  const { cleanUp } = setupFieldPlugin()
  render(App)
  expect(await screen.findByText('Select asset')).toBeTruthy()
  cleanUp()
})
