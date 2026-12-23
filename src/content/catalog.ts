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
    summary: 'Run Qwen4 on one NVIDIA GPU and connect it to the editor or coding agent you already use.',
    path: routes.qwengine,
  },
  {
    id: 'wiimii',
    name: 'H-Net 565M',
    summary: 'Our coding model reads raw bytes. We pretrained it from scratch on 55 GB of code and text.',
    path: routes.wiimii,
  },
  {
    id: 'open-micro',
    name: 'Open Micro',
    summary: 'A programmable desktop controller with twelve keys, a dial you can press, and a touch surface.',
    path: routes.openMicro,
  },
  {
    id: 'cinmux',
    name: 'Cinmux',
    summary: 'Group terminals by project and see which agent needs you. Close the window and your sessions keep running.',
    path: routes.cinmux,
  },
] as const

export type ProductId = (typeof productCatalog)[number]['id']
