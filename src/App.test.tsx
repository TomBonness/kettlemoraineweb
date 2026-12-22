import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

function renderPath(path: string) {
  window.history.replaceState({}, '', path)
  render(<App />)
}

describe('page routing', () => {
  it('links from the homepage to each product', () => {
    renderPath('/')

    const destinations = screen.getAllByRole('link').map((link) => link.getAttribute('href'))
    expect(destinations).toEqual(
      expect.arrayContaining([
        '/products/open-micro',
        '/products/qwengine',
        '/products/wiimii',
        '/products/cinmux',
      ]),
    )
  })

  it.each(['/products/open-micro', '/products/open-micro/'])('renders Open Micro at %s', (path) => {
    renderPath(path)

    expect(screen.getByRole('heading', { level: 1, name: 'Open Micro' })).toBeInTheDocument()
    expect(document.title).toBe('Open Micro — Kettle Moraine Research Labs')
    expect(screen.getByRole('link', { name: 'Get updates' })).toHaveAttribute(
      'href',
      '/products/open-micro#waitlist',
    )
    expect(screen.getByRole('link', { name: 'View Open Micro source' })).toHaveAttribute(
      'href',
      '/pending',
    )
  })

  it.each(['/products/qwengine', '/products/qwengine/'])('renders qwengine at %s', (path) => {
    renderPath(path)

    expect(screen.getByRole('heading', { level: 1, name: 'qwengine' })).toBeInTheDocument()
    expect(document.title).toBe('qwengine — Kettle Moraine Research Labs')
    expect(screen.getByRole('link', { name: 'Get started' })).toHaveAttribute('href', '#setup')
    expect(screen.getByRole('link', { name: 'View source' })).toHaveAttribute(
      'href',
      'https://github.com/satellitedown/qwengine',
    )
  })

  it.each(['/products/wiimii', '/products/wiimii/'])('renders H-Net 565M at %s', (path) => {
    renderPath(path)

    expect(screen.getByRole('heading', { level: 1, name: 'H-Net 565M' })).toBeInTheDocument()
    expect(document.title).toBe('H-Net 565M — Kettle Moraine Research Labs')
    expect(screen.getByRole('link', { name: 'Model configuration' })).toHaveAttribute(
      'href',
      'https://github.com/satellitedown/byte-hnet/blob/main/configs/hnet_2stage_565m_coder.json',
    )
    expect(screen.getByRole('link', { name: 'View source' })).toHaveAttribute(
      'href',
      'https://github.com/satellitedown/byte-hnet',
    )
  })

  it.each(['/products/cinmux', '/products/cinmux/'])('renders Cinmux at %s', (path) => {
    renderPath(path)

    expect(screen.getByRole('heading', { level: 1, name: 'Cinmux' })).toBeInTheDocument()
    expect(document.title).toBe('Cinmux — Kettle Moraine Research Labs')
    expect(screen.getByRole('link', { name: 'Install Cinmux' })).toHaveAttribute('href', '#install')
    expect(screen.getByRole('link', { name: 'View source' })).toHaveAttribute('href', '/pending')
  })

  it.each(['/pending', '/pending/'])('renders the public access pending page at %s', (path) => {
    renderPath(path)

    expect(
      screen.getByRole('heading', { level: 1, name: 'Public access pending.' }),
    ).toBeInTheDocument()
    expect(document.title).toBe('Public access pending — Kettle Moraine Research Labs')
    expect(screen.getByRole('link', { name: 'Go back' })).toHaveAttribute('href', '/')
  })

  it.each(['/not-a-product', '/products/lavtype', '/products/cinference-engine'])(
    'offers a way home for unknown or retired paths at %s',
    (path) => {
      renderPath(path)

      expect(screen.getByRole('heading', { level: 1, name: 'Page not found.' })).toBeInTheDocument()
      expect(document.title).toBe('Page not found — Kettle Moraine Research Labs')
      expect(screen.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/')
    },
  )
})
