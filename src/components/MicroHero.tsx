import { useRef, useState } from 'react'
import { marketingRenders } from '../content/openMicro'
import { prefersReducedMotion, useStageMotion } from '../lib/motion'
import styles from './MicroHero.module.css'

export function MicroHero() {
  const stage = useRef<HTMLDivElement>(null)
  const [reduced] = useState(prefersReducedMotion)
  useStageMotion(stage, !reduced)

  return (
    <div className={`${styles.stage} ${reduced ? styles.still : ''}`} ref={stage}>
      <figure className={styles.render}>
        <img
          {...marketingRenders.transparent}
          sizes="(max-width: 900px) 106vw, 660px"
          fetchPriority="high"
          decoding="async"
        />
      </figure>
    </div>
  )
}
