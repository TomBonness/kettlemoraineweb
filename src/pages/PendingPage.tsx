import type { MouseEvent } from 'react'
import { SiteShell } from '../components/SiteShell'
import { routes } from '../content/catalog'
import styles from './Message.module.css'

/** Back to the page that linked here; straight to home for visitors who arrived from elsewhere. */
function goBack(event: MouseEvent<HTMLAnchorElement>) {
  if (document.referrer.startsWith(`${window.location.origin}/`) && window.history.length > 1) {
    event.preventDefault()
    window.history.back()
  }
}

/** Where links to source and downloads lead while they aren't public. */
export function PendingPage() {
  return (
    <SiteShell currentPath={routes.pending}>
      <section className={styles.page} aria-labelledby="pending-title">
        <h1 id="pending-title">Public access pending.</h1>
        <p>This isn’t public yet.</p>
        <a className="button buttonPrimary" href={routes.home} onClick={goBack}>
          <span aria-hidden="true">←</span> Go back
        </a>
      </section>
    </SiteShell>
  )
}
