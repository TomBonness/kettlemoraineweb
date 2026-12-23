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
  { label: 'Hardware', href: '#hardware' },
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
        Generated tokens per second, excluding time spent reading the prompt. We repeated
        the same conversation with DFlash2 and greedy decoding in both conditions.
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
        statement={<>A local engine for <em>Qwen4.</em></>}
        lead="We built qwengine to run Qwen4-35B-A3B on a single NVIDIA GPU. Connect your editor or coding agent to the local server and ask it to review a patch, explain a failing test, or read a screenshot. Your code doesn’t need to leave your machine."
        primary={{ label: 'Get started', href: '#setup' }}
        secondary={{ label: 'View source', href: source }}
        baseline={['C++ and CUDA', 'Compatible with OpenAI and Anthropic APIs', 'Apache 2.0']}
      >
        <ProjectIllustration id="gpu-assembly" />
      </ProductHero>

      <section className={`section ${styles.section}`} id="hardware" aria-labelledby="hardware-title">
        <div className={`sectionInner ${styles.row}`}>
          <div>
            <h2 id="hardware-title">How it fits on one card.</h2>
            <p>
              Qwen writes one token at a time. A token can be a word, part of a word,
              or a single semicolon. For each one, Qwen activates about 3 billion of
              its 35 billion parameters.
            </p>
            <p>
              The model chooses which specialized networks, or experts, to use as it
              writes. We keep all those experts on the GPU by storing their weights
              in a compact four-bit format called NVFP4.
            </p>
            <p>
              Qwen also has a lookup table for pairs and triples of tokens. That table alone
              takes up about 19 GiB. On a 24 or 32 GB card, qwengine keeps it in system RAM
              and fetches just the rows it needs.
            </p>
            <a href={`${source}#model-quality-abliterated-v3`}>About the model weights <Arrow /></a>
          </div>
          <div>
            <table className={styles.hardware} aria-label="Default context window by GPU">
              <thead>
                <tr><th scope="col">GPU</th><th scope="col">Memory</th><th scope="col">Default context</th></tr>
              </thead>
              <tbody>
                <tr><th scope="row">RTX 3090</th><td>24 GB</td><td>64K tokens</td></tr>
                <tr><th scope="row">RTX 4090</th><td>24 GB</td><td>64K tokens</td></tr>
                <tr><th scope="row">RTX 5090</th><td>32 GB</td><td>256K tokens</td></tr>
                <tr><th scope="row">DGX Spark</th><td>128 GB shared</td><td>256K tokens</td></tr>
              </tbody>
            </table>
            <p>
              The context window is how much Qwen can see at once, including your files,
              earlier replies and test output. The conversation cache grows as you work,
              so a short question doesn’t reserve the whole window in GPU memory.
            </p>
          </div>
        </div>
      </section>

      <section className={`section ${styles.section}`} id="prompts" aria-labelledby="prompts-title">
        <div className={`sectionInner ${styles.row} ${styles.testIntro}`}>
          <h2 id="prompts-title">The cost of a follow-up.</h2>
          <div>
            <p>
              When you ask a coding agent to fix a bug, Qwen can request a file, propose
              an edit and ask to run a test. The agent handles the tools and sends the
              results back to qwengine. Each exchange gives the model another turn.
            </p>
            <p>
              We wanted to know how fast that next turn could be. So we asked Qwen to
              write a function, kept its answer in the conversation and changed one requirement.
            </p>
          </div>
        </div>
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
              On an RTX 5090, the first answer came back at 1,100 tokens a second.
              The follow-up dropped to 720. A smaller model, DFlash2, was already
              drafting several tokens at a time for Qwen to check in one pass.
            </p>
            <p>
              We added a second source of drafts: Qwen’s own recent replies. When the
              last four or eight tokens match a passage it’s written before, the suffix
              cache proposes what came next. Qwen keeps the part it agrees with and
              corrects the first mismatch.
            </p>
            <p>
              With the cache warm, the follow-up reached 1,592 tokens a second. The more
              code an edit preserves, the more chances the engine has to reuse a draft.
            </p>
            <a href={`${source}#benchmarks`}>Full benchmarks <Arrow /></a>
          </div>
          <DecodeSpeeds />
        </div>
      </section>

      <section className={`section ${styles.section}`} id="setup" aria-labelledby="setup-title">
        <div className={`sectionInner ${styles.row}`}>
          <div>
            <h2 id="setup-title">Run it locally.</h2>
            <p>
              On Linux, you’ll need a supported NVIDIA GPU with at least 24 GB of VRAM,
              driver 580 or newer, and 32 GB of system RAM. Allow about 51 GB of disk
              space for the model, the drafter and the build tools.
            </p>
            <a href={`${source}#supported-gpus`}>Hardware requirements <Arrow /></a>
          </div>
          <div>
            <CopyCommand command="curl -fsSL https://raw.githubusercontent.com/satellitedown/qwengine/main/get.sh | bash" />
            <p>
              Choose 1 to build the engine and download both models, then 5 to install the
              command line tool. Exit the installer and run <code>qwengine start</code>.
            </p>
            <p>
              In your editor, choose an OpenAI-compatible provider. Set the base URL to{' '}
              <code>http://127.0.0.1:8004/v1</code> and the model to <code>qwen4-35b-a3b</code>.
            </p>
            <p>
              Run <code>qwengine status</code> to check the server and GPU memory.
              When you need the card for something else, <code>qwengine stop</code> frees it.
            </p>
            <a href={`${source}/blob/main/get.sh`}>Read the installer <Arrow /></a>
          </div>
        </div>
      </section>
    </SiteShell>
  )
}
