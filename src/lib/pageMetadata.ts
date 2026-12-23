import { routes, type ProductId } from '../content/catalog.ts'

const productionOrigin = 'https://kmrl.org'

/**
 * Link previews (Messages, Slack, Discord, X…) cache the card image by its URL. Bump this whenever
 * the cards in public/social are re-rendered so shared links pick up the new image.
 */
const socialImageVersion = 5

const companyCard = {
  image: '/social/company.png',
  imageAlt: 'More from your machine. A radio telescope above a wooded valley.',
}

export type RouteMetadata = {
  path: string
  title: string
  description: string
  image: string
  imageAlt: string
}

export const routeMetadata: Record<ProductId | 'home' | 'pending' | 'not-found', RouteMetadata> = {
  home: {
    path: routes.home,
    title: 'Kettle Moraine Research Labs — More from your machine.',
    description: 'We build hardware, software, and language models for the computer on your desk.',
    ...companyCard,
  },
  'open-micro': {
    path: routes.openMicro,
    title: 'Open Micro — Kettle Moraine Research Labs',
    description:
      'Give everyday actions a physical control. Open Micro is an open-source desktop controller in development, with twelve keys, an encoder, and touch.',
    image: '/social/open-micro.png',
    imageAlt: 'Open Micro — an open-source desktop controller with twelve keys, an encoder, and touch.',
  },
  qwengine: {
    path: routes.qwengine,
    title: 'qwengine — Kettle Moraine Research Labs',
    description:
      'Run Qwen4-35B-A3B locally on one NVIDIA GPU. See how qwengine fits the model in 24 GB of VRAM, speeds up follow-up edits and connects to your editor.',
    image: '/social/qwengine.png',
    imageAlt: 'qwengine — run Qwen4 on a single NVIDIA GPU.',
  },
  wiimii: {
    path: routes.wiimii,
    title: 'H-Net 565M — Kettle Moraine Research Labs',
    description:
      'We pretrained H-Net 565M on 55 GB of code and text. Then we asked it to fill in one line of Python. Here’s what it took to get that line right.',
    image: '/social/wiimii.png',
    imageAlt: 'H-Net 565M — a coding model pretrained from scratch on 55 GB of code and text.',
  },
  cinmux: {
    path: routes.cinmux,
    title: 'Cinmux — Kettle Moraine Research Labs',
    description:
      'Persistent terminal workspaces for Linux and macOS. Real terminals in folders, every agent’s status at a glance, and sessions that keep running — at your desk or over SSH.',
    image: '/social/cinmux.png',
    imageAlt: 'Cinmux — keep your terminals and agents running after you close the window.',
  },
  pending: {
    path: routes.pending,
    title: 'Public access pending — Kettle Moraine Research Labs',
    description: 'This isn’t public yet.',
    ...companyCard,
  },
  'not-found': {
    path: routes.home,
    title: 'Page not found — Kettle Moraine Research Labs',
    description: 'That address doesn’t lead to a page on this site.',
    ...companyCard,
  },
}

type MetaTag = { attribute: 'name' | 'property'; key: string; content: string }

export function getPageMetadata({ path, title, description, image, imageAlt }: RouteMetadata) {
  const canonicalUrl = new URL(path, productionOrigin).toString()
  const imageUrl = new URL(`${image}?v=${socialImageVersion}`, productionOrigin).toString()
  const tags: MetaTag[] = [
    { attribute: 'name', key: 'description', content: description },
    { attribute: 'property', key: 'og:type', content: 'website' },
    { attribute: 'property', key: 'og:site_name', content: 'Kettle Moraine Research Labs' },
    { attribute: 'property', key: 'og:url', content: canonicalUrl },
    { attribute: 'property', key: 'og:title', content: title },
    { attribute: 'property', key: 'og:description', content: description },
    { attribute: 'property', key: 'og:image', content: imageUrl },
    { attribute: 'property', key: 'og:image:type', content: 'image/png' },
    { attribute: 'property', key: 'og:image:width', content: '1200' },
    { attribute: 'property', key: 'og:image:height', content: '630' },
    { attribute: 'property', key: 'og:image:alt', content: imageAlt },
    { attribute: 'name', key: 'twitter:card', content: 'summary_large_image' },
    { attribute: 'name', key: 'twitter:title', content: title },
    { attribute: 'name', key: 'twitter:description', content: description },
    { attribute: 'name', key: 'twitter:image', content: imageUrl },
    { attribute: 'name', key: 'twitter:image:alt', content: imageAlt },
  ]

  return { title, canonicalUrl, tags }
}
