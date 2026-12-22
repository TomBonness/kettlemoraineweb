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
  const [text, setText] = useState('Café')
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
        title="WiiMii"
        titleId="wiimii-title"
        statement={<>Language, <em>byte by byte.</em></>}
        lead="Most language models start with a fixed list of words and word fragments. We trained WiiMii from scratch to read raw bytes and learn where to split the text."
        primary={{ label: 'See the bytes', href: '#bytes' }}
        secondary={{ label: 'View source', href: source }}
        baseline={['Two-stage H-Net', '256 possible byte values', 'PyTorch and Triton']}
      >
        <ProjectIllustration id="wiimii" />
      </ProductHero>

      <section className={`section ${styles.section}`} id="bytes" aria-labelledby="bytes-title">
        <div className={`sectionInner ${styles.row}`}>
          <div>
            <h2 id="bytes-title">Before the first layer.</h2>
            <p>
              Each pair of digits is one byte, written in hexadecimal. An “e” takes one byte.
              An “é” takes two. WiiMii gets the whole sequence without a separate tokenizer.
            </p>
          </div>
          <ByteReader />
        </div>
      </section>

      <section className={`section ${styles.section}`} id="training" aria-labelledby="training-title">
        <div className={`sectionInner ${styles.row}`}>
          <div>
            <h2 id="training-title">The first run.</h2>
            <p>
              Our first model had 89 million parameters. We trained it on one RTX 5090, then
              fine-tuned it on conversations.
            </p>
            <a href={`${source}/blob/main/experiment_report.html`}>Experiment log <Arrow /></a>
          </div>
          <table className={styles.table} aria-label="First WiiMii training run">
            <thead>
              <tr><th scope="col">Stage</th><th scope="col">Data</th><th scope="col">Time</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">Pretraining</th><td>1.98 GB of text</td><td>88 min</td></tr>
              <tr><th scope="row">Fine-tuning</th><td>72,579 conversations</td><td>14 min</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </SiteShell>
  )
}
