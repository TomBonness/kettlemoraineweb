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
  { label: 'Benchmarks', href: '#benchmarks' },
  { label: 'Setup', href: '#setup' },
]

export function QwenginePage() {
  return (
    <SiteShell currentPath={routes.qwengine} navigation={navigation} cta={{ label: 'GitHub', href: source }}>
      <ProductHero
        title="qwengine"
        titleId="qwengine-title"
        statement={<>Run Qwen4 <em>on one GPU.</em></>}
        lead="A C++ and CUDA inference engine for Qwen4-35B-A3B. Point your editor or coding agent at the local server and your prompts stay on your machine."
        primary={{ label: 'Get started', href: '#setup' }}
        secondary={{ label: 'View source', href: source }}
        baseline={['RTX 3090, 4090, 5090 and DGX Spark', 'OpenAI and Anthropic APIs', 'Apache 2.0']}
      >
        <ProjectIllustration id="qwengine" />
      </ProductHero>

      <section className={`section ${styles.section}`} id="benchmarks" aria-labelledby="benchmarks-title">
        <div className={`sectionInner ${styles.row}`}>
          <div>
            <h2 id="benchmarks-title">One RTX 5090.</h2>
            <p>
              A smaller model drafts several tokens at once. Qwen checks them in a single pass.
              When a pattern repeats, the engine can reuse a previous draft.
            </p>
            <a href={`${source}#benchmarks`}>Full benchmarks <Arrow /></a>
          </div>
          <div>
            <table className={styles.table} aria-label="Decode speed in tokens per second">
              <thead>
                <tr>
                  <th scope="col">Coding task</th>
                  <th scope="col">Uncached</th>
                  <th scope="col">Suffix cache</th>
                </tr>
              </thead>
              <tbody>
                <tr><th scope="row">First turn</th><td>1,100</td><td>1,618</td></tr>
                <tr><th scope="row">Second turn</th><td>720</td><td>1,592</td></tr>
              </tbody>
            </table>
            <p className={styles.caption}>Tokens per second with DFlash2 and greedy decoding. Results vary by prompt.</p>
          </div>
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
              tool. Run <code>qwengine start</code> to serve requests at <code>http://127.0.0.1:8004/v1</code>.
            </p>
            <a href={`${source}/blob/main/get.sh`}>Read the installer <Arrow /></a>
          </div>
        </div>
      </section>
    </SiteShell>
  )
}
