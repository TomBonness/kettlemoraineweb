export const routes = {
  home: '/',
  qwengine: '/products/qwengine',
  wiimii: '/products/wiimii',
  openMicro: '/products/open-micro',
  cinmux: '/products/cinmux',
  pending: '/pending',
} as const

export const github = 'https://github.com/satellitedown'

export const productCatalog = [
  {
    id: 'qwengine',
    name: 'qwengine',
    summary: 'A local inference engine for Qwen4 on one NVIDIA GPU.',
    path: routes.qwengine,
  },
  {
    id: 'wiimii',
    name: 'H-Net 565M',
    summary: 'A coding model pretrained from scratch on 55 GB of code and text.',
    path: routes.wiimii,
  },
  {
    id: 'open-micro',
    name: 'Open Micro',
    summary: 'A desktop controller with twelve keys, a dial, and a touch surface.',
    path: routes.openMicro,
  },
  {
    id: 'cinmux',
    name: 'Cinmux',
    summary: 'Close the window. Your terminals and agents keep running.',
    path: routes.cinmux,
  },
] as const

export type ProductId = (typeof productCatalog)[number]['id']
