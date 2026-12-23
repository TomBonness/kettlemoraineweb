import { Arrow } from '../components/Arrow'
import { CopyCommand } from '../components/CopyCommand'
import { ProductHero } from '../components/ProductHero'
import { ProjectIllustration } from '../components/ProjectIllustration'
import { SiteShell } from '../components/SiteShell'
import { github, routes } from '../content/catalog'
import styles from './Research.module.css'

const source = `${github}/qwengine`
const navigation = [
  { label: 'Projects', href: '/#products' },
  { label: 'The test', href: '#prompts' },
  { label: 'Benchmarks', href: '#benchmarks' },
  { label: 'Setup', href: '#setup' },
]

function LinkedList({ doubly = false }: { doubly?: boolean }) {
  return (
    <svg className={styles.list} viewBox="0 0 340 74" fill="none" aria-hidden="true">
      {['a', 'b', 'c'].map((node, index) => (
        <g key={node} transform={`translate(${index * 140 + 1} 6)`}>
          <path d="M0 0H52L58 6V58H6L0 52Z" fill="currentColor" />
          <path d="M0 0H52V52H0Z" fill="var(--canvas)" stroke="currentColor" strokeWidth="1.5" />
          <text x="26" y="36" textAnchor="middle" fill="currentColor">{node}</text>
          {index < 2 && (
            <g stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
              <path d={doubly ? 'M70 18H128M119 12L128 18L119 24' : 'M70 27H128M119 21L128 27L119 33'} />
              {doubly && <path d="M128 38H70M79 32L70 38L79 44" />}
            </g>
          )}
        </g>
      ))}
    </svg>
  )
}

const turns = [
  { name: 'First answer', uncached: 1100, cached: 1618 },
  { name: 'Follow-up', uncached: 720, cached: 1592 },
]
const peak = Math.max(...turns.map((turn) => turn.cached))

function DecodeSpeeds() {
  return (
    <figure className={styles.speeds}>
      <figcaption>Decode speed on one RTX 5090</figcaption>
      <div className={styles.legend} aria-hidden="true">
        <span>Without suffix cache</span><span>With suffix cache</span>
      </div>
      {turns.map(({ name, uncached, cached }) => (
        <div className={styles.turn} key={name}>
          <h3>{name}</h3>
          <div className={styles.bar}>
            <span style={{ width: `${100 * uncached / peak}%` }} aria-hidden="true" />
            <span className={styles.srOnly}>Without suffix cache: </span>{uncached.toLocaleString('en-US')}
          </div>
          <div className={styles.bar}>
            <span style={{ width: `${100 * cached / peak}%` }} aria-hidden="true" />
            <span className={styles.srOnly}>With suffix cache: </span>{cached.toLocaleString('en-US')}
          </div>
        </div>
      ))}
      <p className={styles.caption}>
        Tokens per second on repeated runs of this conversation. DFlash2 and greedy decoding
        in both runs. Results vary by prompt.
      </p>
    </figure>
  )
}

export function QwenginePage() {
  return (
    <SiteShell currentPath={routes.qwengine} navigation={navigation} cta={{ label: 'GitHub', href: source }}>
      <ProductHero
        title="qwengine"
        titleId="qwengine-title"
        statement={<>The cost of a <em>follow-up.</em></>}
        lead="We built a C++ and CUDA engine to run Qwen4-35B-A3B on one GPU. On an RTX 5090, it answered our first coding prompt at 1,100 tokens a second. Then we asked for one small change."
        primary={{ label: 'Get started', href: '#setup' }}
        secondary={{ label: 'View source', href: source }}
        baseline={['RTX 3090, 4090, 5090 and DGX Spark', 'OpenAI and Anthropic APIs', 'Apache 2.0']}
      >
        <ProjectIllustration id="gpu-assembly" />
      </ProductHero>

      <section className={`section ${styles.section}`} id="prompts" aria-label="The two benchmark prompts">
        <div className={`sectionInner ${styles.prompts}`}>
          <div>
            <LinkedList />
            <blockquote>
              “Write a C function that reverses a <em>singly linked list.</em> Include an explanation and tests.”
            </blockquote>
          </div>
          <div>
            <LinkedList doubly />
            <blockquote>
              “Now adapt it for a <em>doubly linked list</em> and explain the pointer updates.”
            </blockquote>
          </div>
        </div>
      </section>

      <section className={`section ${styles.section}`} id="benchmarks" aria-labelledby="benchmarks-title">
        <div className={`sectionInner ${styles.row}`}>
          <div>
            <h2 id="benchmarks-title">We let it look back.</h2>
            <p>
              Speed fell to 720 tokens a second. A smaller model, DFlash2, was already
              drafting several tokens at a time for Qwen to check in one pass.
            </p>
            <p>
              An edit often repeats code from the first answer. When the last four or eight
              tokens match an earlier reply, qwengine’s suffix cache can suggest what came
              next. Qwen still checks every token.
            </p>
            <p>With the cache on, the follow-up reached 1,592 tokens a second.</p>
            <a href={`${source}#benchmarks`}>Full benchmarks <Arrow /></a>
          </div>
          <DecodeSpeeds />
        </div>
      </section>

      <section className={`section ${styles.section}`} id="setup" aria-labelledby="setup-title">
        <div className={`sectionInner ${styles.row}`}>
          <div>
            <h2 id="setup-title">Run it locally.</h2>
            <p>On Linux, start with a supported NVIDIA GPU, at least 24 GB of VRAM, and 32 GB of system memory.</p>
            <a href={`${source}#supported-gpus`}>Hardware requirements <Arrow /></a>
          </div>
          <div>
            <CopyCommand command="curl -fsSL https://raw.githubusercontent.com/satellitedown/qwengine/main/get.sh | bash" />
            <p>
              Choose 1 to build the engine and download the model, then 5 to add the command line
              tool. Run <code>qwengine start</code> and point your editor or coding agent at
              {' '}<code>http://127.0.0.1:8004/v1</code>. Your prompts stay on your machine.
            </p>
            <a href={`${source}/blob/main/get.sh`}>Read the installer <Arrow /></a>
          </div>
        </div>
      </section>
    </SiteShell>
  )
}
