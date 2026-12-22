const angles = { out: -45, down: 90, up: -90 }

export function Arrow({ direction = 'out' }: { direction?: keyof typeof angles }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M2 10h15m-6-6 6 6-6 6"
        transform={`rotate(${angles[direction]} 10 10)`}
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
