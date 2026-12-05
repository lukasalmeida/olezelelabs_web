type IconProps = {
  name: string
  className?: string
  filled?: boolean
}

export function Icon({ name, className, filled = false }: IconProps) {
  return (
    <span
      className={className ? `material-symbols-outlined ${className}` : 'material-symbols-outlined'}
      aria-hidden="true"
      style={filled ? { fontVariationSettings: "'FILL' 1" } : undefined}
    >
      {name}
    </span>
  )
}
