import { useEffect } from 'react'
import { routeMetadata } from './lib/pageMetadata'
import { applyRouteMetadata } from './lib/metadata'
import { resolveRoute } from './lib/routes'
import { CinmuxPage } from './pages/CinmuxPage'
import { CompanyHomePage } from './pages/CompanyHomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { OpenMicroPage } from './pages/OpenMicroPage'
import { PendingPage } from './pages/PendingPage'
import { QwenginePage } from './pages/QwenginePage'
import { WiiMiiPage } from './pages/WiiMiiPage'

function App() {
  const route = resolveRoute(window.location.pathname)

  useEffect(() => {
    const metadata = routeMetadata[route]
    applyRouteMetadata(
      route === 'not-found' ? { ...metadata, path: window.location.pathname } : metadata,
    )

    // On cross-page links the browser can look for the fragment before React mounts it.
    const fragment = window.location.hash.slice(1)
    if (fragment) document.getElementById(fragment)?.scrollIntoView({ behavior: 'instant' })
  }, [route])

  switch (route) {
    case 'home':
      return <CompanyHomePage />
    case 'open-micro':
      return <OpenMicroPage />
    case 'qwengine':
      return <QwenginePage />
    case 'wiimii':
      return <WiiMiiPage />
    case 'cinmux':
      return <CinmuxPage />
    case 'pending':
      return <PendingPage />
    default:
      return <NotFoundPage />
  }
}

export default App
