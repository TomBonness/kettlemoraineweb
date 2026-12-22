import { mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { productCatalog } from '../src/content/catalog.ts'
import { routeMetadata } from '../src/lib/pageMetadata.ts'

const root = fileURLToPath(new URL('../', import.meta.url))
const asset = (name) => path.join(root, name)
process.env.FONTCONFIG_FILE = asset('artwork/fonts/fonts.conf')
process.env.PANGOCAIRO_BACKEND = 'fc'
const { default: sharp } = await import('sharp')
const width = 1200
const height = 630
const background = '#fafaf7'

async function textLayer(text, left, top, size, serif = true) {
  const family = serif ? 'Source Serif 4 Medium' : 'Inter'
  const filename = serif ? 'SourceSerif4.ttf' : 'Inter.ttf'
  const { data, info } = await sharp({
    text: {
      text: `<span foreground="#101929">${text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')}</span>`,
      font: `${family} ${size}`,
      fontfile: asset(`artwork/fonts/${filename}`),
      rgba: true,
      dpi: 72,
    },
  }).png().toBuffer({ resolveWithObject: true })
  if (left + info.width > width || top + info.height > height) {
    throw new Error(`Share-card text exceeds the canvas: ${text}`)
  }
  return { input: data, left, top }
}

const wordmark = await sharp(asset('public/brand/kettle-moraine-wordmark.png'))
  .resize(260).png().toBuffer()

async function saveCard(route, layers) {
  const output = asset(`public${routeMetadata[route].image}`)
  await sharp({ create: { width, height, channels: 3, background } })
    .composite([...layers, { input: wordmark, left: 56, top: 38 }])
    .removeAlpha()
    .png({ compressionLevel: 9 })
    .toFile(output)
  console.log(`${path.relative(root, output)} — ${width} × ${height}`)
}

await mkdir(asset('public/social'), { recursive: true })
const landscape = await sharp(asset('public/illustrations/observatory.webp'))
  .resize(1800, 558)
  .extract({ left: 362, top: 0, width, height: 558 })
  .png().toBuffer()
await saveCard('home', [
  { input: landscape, left: 0, top: 72, blend: 'multiply' },
  await textLayer('More from', 60, 192, 85),
  await textLayer('your machine.', 60, 284, 85),
])

for (const product of productCatalog) {
  const drawing = await sharp(asset(`public/illustrations/${product.id}.webp`))
    .resize(546).png().toBuffer()
  const lines = product.summary.split(' ').reduce((lines, word) => {
    if (lines.at(-1).length + word.length > 34) lines.push(word)
    else lines[lines.length - 1] = `${lines.at(-1)} ${word}`.trim()
    return lines
  }, [''])
  await saveCard(product.id, [
    { input: drawing, top: 147, left: 612, blend: 'multiply' },
    await textLayer(product.name, 58, 224, 84),
    await textLayer(lines.join('\n'), 62, 361, 26, false),
  ])
}
