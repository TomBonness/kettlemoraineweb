import { SiteShell } from '../components/SiteShell'
import { routes } from '../content/catalog'
import styles from './Message.module.css'

export function NotFoundPage() {
  return (
    <SiteShell currentPath="">
      <section className={styles.page} aria-labelledby="not-found-title">
        <h1 id="not-found-title">Page not found.</h1>
        <p>That address doesn’t lead to a page on this site.</p>
        <a className="button buttonPrimary" href={routes.home}>Back to home</a>
      </section>
    </SiteShell>
  )
}
