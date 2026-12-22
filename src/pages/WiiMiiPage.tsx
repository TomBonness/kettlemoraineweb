import { useState } from 'react'
import { Arrow } from '../components/Arrow'
import { ProductHero } from '../components/ProductHero'
import { ProjectIllustration } from '../components/ProjectIllustration'
import { SiteShell } from '../components/SiteShell'
import { github, routes } from '../content/catalog'
import styles from './Research.module.css'

const source = `${github}/byte-hnet`
const navigation = [
  { label: 'Projects', href: '/#products' },
  { label: 'Bytes', href: '#bytes' },
  { label: 'Training', href: '#training' },
]

const encoder = new TextEncoder()

function ByteReader() {
  const [text, setText] = useState('print("Café")')
  const bytes = encoder.encode(text)
  return (
    <div className={styles.bytes}>
      <label htmlFor="sample">Try your own text</label>
      <input
        id="sample"
        value={text}
        maxLength={80}
        onChange={(event) => setText(event.currentTarget.value)}
      />
      <output htmlFor="sample">
        {bytes.length} {bytes.length === 1 ? 'byte' : 'bytes'} in UTF-8
        <code>{Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join(' ')}</code>
      </output>
    </div>
  )
}

export function WiiMiiPage() {
  return (
    <SiteShell currentPath={routes.wiimii} navigation={navigation} cta={{ label: 'GitHub', href: source }}>
      <ProductHero
        title="H-Net 565M"
        titleId="wiimii-title"
        statement={<>Code, <em>byte by byte.</em></>}
        lead="We pretrained this coding model from scratch on 55 GB of code and text. Instead of using a fixed tokenizer, H-Net learns where to split the bytes."
        primary={{ label: 'See the bytes', href: '#bytes' }}
        secondary={{ label: 'View source', href: source }}
        baseline={['565 million parameters', 'Two-stage H-Net', 'PyTorch and Triton']}
      >
        <ProjectIllustration id="wiimii" />
      </ProductHero>

      <section className={`section ${styles.section}`} id="bytes" aria-labelledby="bytes-title">
        <div className={`sectionInner ${styles.row}`}>
          <div>
            <h2 id="bytes-title">What the model sees.</h2>
            <p>
              Each pair of hexadecimal digits is one byte. Change “é” to “e” in the code
              and watch two bytes become one.
            </p>
          </div>
          <ByteReader />
        </div>
      </section>

      <section className={`section ${styles.section}`} id="training" aria-labelledby="training-title">
        <div className={`sectionInner ${styles.row}`}>
          <div>
            <h2 id="training-title">Pretraining.</h2>
            <p>
              For some examples, we cut out a piece of code. H-Net learned to fill the gap
              using the code on either side.
            </p>
            <a href={`${source}/blob/main/configs/hnet_2stage_565m_coder.json`}>
              Model configuration <Arrow />
            </a>
          </div>
          <table className={styles.table} aria-label="H-Net 565M pretraining results">
            <tbody>
              <tr><th scope="row">Data processed</th><td>55.05 GB</td></tr>
              <tr><th scope="row">Training steps</th><td>115,233</td></tr>
              <tr><th scope="row">Training time</th><td>24 h 28 min</td></tr>
              <tr><th scope="row">Validation loss</th><td>0.5445 bits per byte</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </SiteShell>
  )
}
