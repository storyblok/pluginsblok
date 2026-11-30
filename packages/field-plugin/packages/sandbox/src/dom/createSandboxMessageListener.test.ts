import { describe, expect, it, vi } from 'vitest'
import { createSandboxMessageListener } from './createSandboxMessageListener'

const origin = 'http://localhost:8080'
const uid = 'abc'

const setup = () => {
  const window = new EventTarget() as unknown as Window
  const handlers = {
    setHeight: vi.fn(),
    setContent: vi.fn(),
    setPreviewDimension: vi.fn(),
    setModalOpen: vi.fn(),
    setPluginReady: vi.fn(),
    requestContext: vi.fn(),
    requestUserContext: vi.fn(),
    selectAsset: vi.fn(),
    promptAI: vi.fn(),
  }
  const cleanup = createSandboxMessageListener(handlers, {
    window,
    iframeOrigin: origin,
    uid,
  })
  const post = (data: unknown, from = origin) =>
    window.dispatchEvent(new MessageEvent('message', { data, origin: from }))
  return { handlers, cleanup, post }
}

const heightChange = {
  action: 'plugin-changed',
  event: 'heightChange',
  uid,
  height: 100,
}

describe('createSandboxMessageListener', () => {
  it('calls the handler that matches the message', () => {
    const { handlers, post } = setup()
    post(heightChange)
    expect(handlers.setHeight).toHaveBeenCalledWith(heightChange)
    expect(handlers.setContent).not.toHaveBeenCalled()
  })

  it('ignores messages from another origin', () => {
    const { handlers, post } = setup()
    post(heightChange, 'https://evil.example')
    expect(handlers.setHeight).not.toHaveBeenCalled()
  })

  it('ignores messages with another uid', () => {
    const { handlers, post } = setup()
    post({ ...heightChange, uid: 'other' })
    expect(handlers.setHeight).not.toHaveBeenCalled()
  })

  it('ignores messages that are not for the container', () => {
    const { handlers, post } = setup()
    post({ foo: 'bar' })
    expect(Object.values(handlers).some((fn) => fn.mock.calls.length)).toBe(
      false,
    )
  })

  it('warns about unknown events', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const { post } = setup()
    post({ action: 'plugin-changed', event: 'unknown', uid })
    expect(warn).toHaveBeenCalled()
    warn.mockRestore()
  })

  it('stops listening after cleanup', () => {
    const { handlers, cleanup, post } = setup()
    cleanup()
    post(heightChange)
    expect(handlers.setHeight).not.toHaveBeenCalled()
  })
})
