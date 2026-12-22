import { useRef, useState, type ReactNode } from 'react'
import { github, productCatalog, routes } from '../content/catalog'
import { Arrow } from './Arrow'

type NavigationLink = {
  label: string
  href: string
}

type SiteShellProps = {
  children: ReactNode
  currentPath: string
  navigation?: readonly NavigationLink[]
  cta?: NavigationLink
}

const projects = productCatalog.map(({ name, path }) => ({ label: name, href: path }))
const siteNavigation = [...projects, { label: 'About', href: '/#about' }]

export function SiteShell({ children, currentPath, navigation = siteNavigation, cta }: SiteShellProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  return (
    <>
      <a className="skipLink" href="#main-content">Skip to content</a>
      <header className="siteNav">
        <nav
          className="navInner"
          aria-label="Primary navigation"
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false)
          }}
          onKeyDown={(event) => {
            if (menuOpen && event.key === 'Escape') {
              setMenuOpen(false)
              menuButton.current?.focus()
            }
          }}
        >
          <a
            className="wordmark"
            href={routes.home}
            aria-label="Kettle Moraine Research Labs — home"
            aria-current={currentPath === routes.home ? 'page' : undefined}
          >
            <img src="/brand/kettle-moraine-wordmark.png" width="1419" height="374" alt="" />
          </a>
          <button
            type="button"
            className="menuButton"
            ref={menuButton}
            aria-expanded={menuOpen}
            aria-controls="site-links"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            Menu <span aria-hidden="true" />
          </button>
          <div className="navLinks" id="site-links" onClick={() => setMenuOpen(false)}>
            {navigation.map(({ href, label }) => (
              <a key={href} href={href} aria-current={href === currentPath ? 'page' : undefined}>
                {label}
              </a>
            ))}
            {cta ? (
              <a className="button buttonPrimary" href={cta.href}>
                {cta.label}{cta.href.startsWith('https:') && <Arrow />}
              </a>
            ) : (
              <a className="githubLink" href={github}>GitHub <Arrow /></a>
            )}
          </div>
        </nav>
      </header>

      <main id="main-content">{children}</main>

      <footer className="siteFooter">
        <div className="footerInner">
          <a className="footerBrand" href={routes.home}>
            <img src="/brand/kettle-moraine-mark.png" width="36" height="36" alt="" loading="lazy" />
            © {new Date().getFullYear()} Kettle Moraine Research Labs
          </a>
          <nav aria-label="Projects">
            {projects.map(({ href, label }) => (
              <a key={href} href={href} aria-current={href === currentPath ? 'page' : undefined}>
                {label}
              </a>
            ))}
          </nav>
          <a href="#main-content" aria-label="Back to top">
            <span>Back to top</span> <Arrow direction="up" />
          </a>
        </div>
      </footer>
    </>
  )
}
