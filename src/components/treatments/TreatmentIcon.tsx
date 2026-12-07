import {
  Clock,
  Droplets,
  Scissors,
  Sparkles,
  Sun,
  Zap,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { TreatmentIconName } from '../../types/treatment'

interface TreatmentIconProps {
  name: TreatmentIconName
  size?: number
  className?: string
}

const icons: Record<TreatmentIconName, LucideIcon> = {
  Droplets,
  Sparkles,
  Scissors,
  Zap,
  Clock,
  Sun,
}

function TreatmentIcon({ name, size = 22, className }: TreatmentIconProps) {
  const Icon = icons[name]
  return <Icon aria-hidden="true" size={size} className={className} />
}

export default TreatmentIcon
