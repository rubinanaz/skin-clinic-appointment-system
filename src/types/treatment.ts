export type TreatmentCategory =
  | 'Acne'
  | 'Hair'
  | 'Laser'
  | 'Anti-Aging'
  | 'Skin Care'

export type TreatmentIconName =
  | 'Droplets'
  | 'Sparkles'
  | 'Scissors'
  | 'Zap'
  | 'Clock'
  | 'Sun'

export interface Treatment {
  id: string
  title: string
  category: TreatmentCategory
  description: string
  fullDescription: string
  iconName: TreatmentIconName
  duration: string
  startingPricePkr: number
  benefits: string[]
  sessionInfo: string
  visibleOnWebsite: boolean
}
