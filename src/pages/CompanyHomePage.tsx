import { Arrow } from '../components/Arrow'
import { ProjectIllustration } from '../components/ProjectIllustration'
import { SiteShell } from '../components/SiteShell'
import { productCatalog, routes } from '../content/catalog'
import styles from './CompanyHomePage.module.css'

export function CompanyHomePage() {
  return (
    <SiteShell currentPath={routes.home}>
      <section className={styles.hero} aria-labelledby="company-heading">
        <picture className={styles.landscape}>
          <source media="(max-width: 700px)" srcSet="/illustrations/observatory-small.webp" />
          <img
            src="/illustrations/observatory-2400.webp"
            srcSet="/illustrations/observatory-2400.webp 2400w, /illustrations/observatory.webp 4000w"
            sizes="(max-width: 1600px) 139vw, 2222px"
            fetchPriority="high"
            alt=""
            width="4000"
            height="1240"
          />
        </picture>
        <div className={styles.intro}>
          <h1 id="company-heading">
            More from <br />your machine.
          </h1>
          <p>We build hardware, software, and language models for the computer on your desk.</p>
          <a className="button buttonPrimary" href="#products">
            Explore our work <Arrow direction="down" />
          </a>
        </div>
      </section>

      <section className={styles.projects} id="products" aria-label="Our work">
        {productCatalog.map((project) => (
          <a key={project.id} href={project.path} className={styles.project}>
            <ProjectIllustration id={project.id} small />
            <h2>{project.name} <Arrow /></h2>
            <p>{project.summary}</p>
          </a>
        ))}
      </section>

      <section className={styles.about} id="about" aria-labelledby="about-title">
        <h2 id="about-title">About the lab</h2>
        <p>
          At Kettle Moraine Research Labs, we start with the computer we already have.
          Sometimes that means training a language model on one graphics card. Sometimes it means
          giving a shortcut its own key.
        </p>
      </section>
    </SiteShell>
  )
}
