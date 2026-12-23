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
  { label: 'Results', href: '#results' },
]

const encoder = new TextEncoder()
const bits = [128, 64, 32, 16, 8, 4, 2, 1]

function ByteReader() {
  const [text, setText] = useState('fib(10)')
  const bytes = encoder.encode(text)
  return (
    <div className={styles.bytes}>
      <div className={styles.inputLabel}>
        <label htmlFor="sample">Edit the code</label>
        <output htmlFor="sample">{bytes.length} {bytes.length === 1 ? 'byte' : 'bytes'} in UTF-8</output>
      </div>
      <input
        id="sample"
        value={text}
        maxLength={80}
        spellCheck={false}
        autoCapitalize="off"
        onChange={(event) => setText(event.currentTarget.value)}
      />
      <div className={styles.tape} aria-label="Hexadecimal bytes" role="group">
        {Array.from(bytes, (byte, index) => (
          <code key={index}>
            <span className={styles.bits} aria-hidden="true">
              {bits.map((bit) => (
                <span key={bit} className={byte & bit ? styles.punched : undefined} />
              ))}
            </span>
            {byte.toString(16).padStart(2, '0')}
          </code>
        ))}
      </div>
      <p className={styles.caption}>Each column is one byte. Blue marks a 1. The number below is hexadecimal.</p>
    </div>
  )
}

function FibonacciExample() {
  const [tuned, setTuned] = useState(true)
  return (
    <figure className={styles.loop}>
      <div className={styles.choices} role="group" aria-label="Compare checkpoints">
        <button type="button" aria-pressed={!tuned} onClick={() => setTuned(false)}>Pretrained</button>
        <button type="button" aria-pressed={tuned} onClick={() => setTuned(true)}>Fine-tuned</button>
      </div>
      <pre><code>{'def fib(n):\n    a, b = 0, 1\n    for _ in range(n):\n'}<mark>{tuned ? '        a, b = b, a + b' : '    ↵↵↵'}</mark>{'\n    return a'}</code></pre>
      <figcaption aria-live="polite">
        {tuned ? 'The loop advances. fib(10) returns 55.' : 'Four spaces and three newlines. Python still needs a loop body.'}
      </figcaption>
    </figure>
  )
}

export function WiiMiiPage() {
  return (
    <SiteShell currentPath={routes.wiimii} navigation={navigation} cta={{ label: 'GitHub', href: source }}>
      <ProductHero
        title="H-Net 565M"
        titleId="wiimii-title"
        statement={<>The line it <em>left blank.</em></>}
        lead="We pretrained a coding model from scratch on 55 GB of code and text. Then we asked it to finish a Fibonacci function. It gave us four spaces and three newlines."
        primary={{ label: 'Read the story', href: '#bytes' }}
        secondary={{ label: 'View source', href: source }}
        baseline={['565 million parameters', 'Two-stage H-Net', 'PyTorch and Triton']}
      >
        <ProjectIllustration id="fibonacci" />
      </ProductHero>

      <section className={`section ${styles.section}`} id="bytes" aria-labelledby="bytes-title">
        <div className={`sectionInner ${styles.row}`}>
          <div>
            <h2 id="bytes-title">Where do you split a line of code?</h2>
            <p>
              Usually, a tokenizer decides. It cuts the text into pieces before the model sees it.
            </p>
            <p>
              We gave H-Net the raw bytes instead. It learns which bytes belong together,
              then which groups belong together. The transformer works on that shorter sequence.
            </p>
          </div>
          <ByteReader />
        </div>
      </section>

      <section className={`section ${styles.section}`} id="training" aria-labelledby="training-title">
        <div className={`sectionInner ${styles.row}`}>
          <div>
            <h2 id="training-title">We hid the middle.</h2>
            <p>
              For part of pretraining, we cut a piece out of a file and asked H-Net to put it
              back. Sometimes we took out a whole block of code. Sometimes we cut right through
              a variable name.
            </p>
            <a href={`${source}/blob/main/configs/hnet_2stage_565m_coder.json`}>
              Model configuration <Arrow />
            </a>
          </div>
          <dl className={styles.run} aria-label="Pretraining results">
            <div><dt>Data processed</dt><dd>55.05 GB</dd></div>
            <div><dt>Training time</dt><dd>24 h 28 min</dd></div>
            <div><dt>Training steps</dt><dd>115,233</dd></div>
            <div><dt>Validation loss</dt><dd>0.5445 <span>bits per byte</span></dd></div>
          </dl>
        </div>
      </section>

      <section className={`section ${styles.results}`} id="results" aria-labelledby="results-title">
        <div className={`sectionInner ${styles.row}`}>
          <div>
            <h2 id="results-title">Back to Fibonacci.</h2>
            <p>
              We gave H-Net twelve gaps to fill in Python and JavaScript. After pretraining,
              it got three right. The Fibonacci loop was still empty.
            </p>
            <p>
              We fine-tuned it on code, then taught it to prefer answers that passed tests
              over ones that failed. A later checkpoint filled eight of the same twelve gaps,
              including the missing line in this loop.
            </p>
            <p className={styles.caption}>Recorded completions shown in a simplified function.</p>
          </div>
          <FibonacciExample />
        </div>
        <p className={`sectionInner ${styles.coda}`}>
          One of the four it still missed? We asked it to swap the keys and values in a
          dictionary. It gave us the original dictionary back.
        </p>
      </section>
    </SiteShell>
  )
}
