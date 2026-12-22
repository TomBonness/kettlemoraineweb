import type { ReactNode } from 'react'
import { Arrow } from './Arrow'
import styles from './ProductHero.module.css'

type HeroLink = { label: string; href: string }

type ProductHeroProps = {
  title: string
  titleId: string
  statement: ReactNode
  lead: string
  primary: HeroLink
  secondary: HeroLink
  baseline: readonly string[]
  children: ReactNode
}

export function ProductHero({
  title,
  titleId,
  statement,
  lead,
  primary,
  secondary,
  baseline,
  children,
}: ProductHeroProps) {
  return (
    <section className={styles.hero} aria-labelledby={titleId}>
      <div className={styles.opening}>
        <div>
          <h1 id={titleId}>{title}</h1>
          <p className={styles.statement}>{statement}</p>
          <p className={styles.lead}>{lead}</p>
          <div className={styles.actions}>
            <a className="button buttonPrimary" href={primary.href}>
              {primary.label} <Arrow direction={primary.href.startsWith('#') ? 'down' : 'out'} />
            </a>
            <a className={styles.secondary} href={secondary.href}>
              {secondary.label} <Arrow direction={secondary.href.startsWith('#') ? 'down' : 'out'} />
            </a>
          </div>
        </div>
        <div className={styles.media}>{children}</div>
      </div>
      <div className={styles.baseline}>
        {baseline.map((item) => <span key={item}>{item}</span>)}
      </div>
    </section>
  )
}
