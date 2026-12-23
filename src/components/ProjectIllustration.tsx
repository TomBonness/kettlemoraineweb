import type { ProductId } from '../content/catalog'

type Illustration = ProductId | 'fibonacci' | 'gpu-assembly'

export function ProjectIllustration({ id, small = false }: { id: Illustration; small?: boolean }) {
  const src = `/illustrations/${id}`
  return (
    <img
      src={`${src}.webp`}
      srcSet={`${src}-560.webp 560w, ${src}.webp 1120w`}
      sizes={small ? '(max-width: 600px) 40vw, (max-width: 960px) 30vw, 250px' : '(max-width: 900px) 90vw, 560px'}
      width="1120"
      height="720"
      alt=""
      loading={small ? 'lazy' : 'eager'}
    />
  )
}
