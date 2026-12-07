import type { Treatment } from '../types/treatment'

export const treatments: Treatment[] = [
  {
    id: 'acne',
    title: 'Acne Treatment',
    category: 'Acne',
    description:
      'Personalized care to calm breakouts and support clearer, healthier-looking skin.',
    fullDescription:
      'A dermatologist-guided plan tailored to your acne type, skin sensitivity, and goals. Your visit may include an assessment and a discussion of suitable at-home and in-clinic care.',
    iconName: 'Droplets',
    duration: '30–45 minutes',
    startingPricePkr: 2500,
    benefits: ['Personalized skin assessment', 'Clear at-home care guidance', 'Progress-focused follow-up'],
    sessionInfo: 'The number of visits varies by concern and response to care.',
    visibleOnWebsite: true,
  },
  {
    id: 'glow',
    title: 'Skin Whitening & Glow',
    category: 'Skin Care',
    description:
      'Gentle, dermatologist-guided care to help restore a brighter, more even-looking complexion.',
    fullDescription:
      'A skin consultation and care plan focused on healthy radiance and a more even-looking tone. The dermatologist will recommend options suited to your skin and sensitivities.',
    iconName: 'Sparkles',
    duration: '45 minutes',
    startingPricePkr: 3500,
    benefits: ['Skin-type guided options', 'Support for a more even appearance', 'Personalized aftercare advice'],
    sessionInfo: 'Your clinician will recommend a schedule after assessing your skin.',
    visibleOnWebsite: true,
  },
  {
    id: 'hair-fall',
    title: 'Hair Fall Treatment',
    category: 'Hair',
    description:
      'Expert assessment and tailored treatment plans to support scalp and hair health.',
    fullDescription:
      'A careful review of your scalp and hair concerns to help identify possible contributing factors and discuss appropriate next steps with a dermatologist.',
    iconName: 'Scissors',
    duration: '30–45 minutes',
    startingPricePkr: 3000,
    benefits: ['Scalp and hair assessment', 'Individual care recommendations', 'Practical follow-up plan'],
    sessionInfo: 'Follow-up timing depends on your assessment and chosen care plan.',
    visibleOnWebsite: true,
  },
  {
    id: 'laser-hair-removal',
    title: 'Laser Hair Removal',
    category: 'Laser',
    description:
      'Modern laser care designed around your skin type, comfort, and treatment goals.',
    fullDescription:
      'A consultation-led laser service using a treatment plan selected for your skin and hair. The care team will explain preparation, comfort, and aftercare before starting.',
    iconName: 'Zap',
    duration: '30–60 minutes',
    startingPricePkr: 5000,
    benefits: ['Personalized suitability check', 'Treatment settings selected with care', 'Clear preparation and aftercare'],
    sessionInfo: 'Multiple visits are usually planned several weeks apart.',
    visibleOnWebsite: true,
  },
  {
    id: 'anti-aging',
    title: 'Anti-Aging & Botox',
    category: 'Anti-Aging',
    description:
      'Thoughtful options to soften the appearance of lines while keeping results natural.',
    fullDescription:
      'A consultation to discuss your goals and explore appropriate cosmetic options. Treatment recommendations are made after a clinician reviews your health and suitability.',
    iconName: 'Clock',
    duration: '30–45 minutes',
    startingPricePkr: 8000,
    benefits: ['Goals-led consultation', 'Clinician-guided recommendations', 'Natural-looking approach'],
    sessionInfo: 'The consultation includes a discussion of expected results and review timing.',
    visibleOnWebsite: true,
  },
  {
    id: 'pigmentation',
    title: 'Pigmentation & Scars',
    category: 'Skin Care',
    description:
      'Specialist-led plans that address uneven tone, marks, and the look of scarring.',
    fullDescription:
      'A personalized assessment for pigmentation, marks, or the appearance of scars. Your dermatologist will explain suitable options and a realistic care timeline.',
    iconName: 'Sun',
    duration: '30–45 minutes',
    startingPricePkr: 4000,
    benefits: ['Concern-specific assessment', 'Options matched to your skin', 'Realistic progress guidance'],
    sessionInfo: 'The recommended number of visits depends on the type and depth of concern.',
    visibleOnWebsite: true,
  },
  {
    id: 'acne-scarring',
    title: 'Acne Scar Consultation',
    category: 'Acne',
    description:
      'Explore dermatologist-guided options for the appearance and texture of acne scars.',
    fullDescription:
      'A focused consultation to understand your scar type, skin history, and goals before discussing suitable treatment options and their expected course.',
    iconName: 'Droplets',
    duration: '30 minutes',
    startingPricePkr: 3000,
    benefits: ['Scar type assessment', 'Treatment options explained', 'Personalized care priorities'],
    sessionInfo: 'A series of sessions may be discussed depending on the selected approach.',
    visibleOnWebsite: true,
  },
  {
    id: 'prp-hair',
    title: 'Hair & Scalp PRP',
    category: 'Hair',
    description:
      'A clinician-led consultation to discuss PRP suitability for your hair and scalp goals.',
    fullDescription:
      'Start with an assessment of your scalp and hair history. If appropriate, your dermatologist will explain the PRP process, expected visits, and aftercare.',
    iconName: 'Scissors',
    duration: '45–60 minutes',
    startingPricePkr: 9000,
    benefits: ['Suitability review first', 'Clinician-supervised care', 'Clear session and aftercare plan'],
    sessionInfo: 'A course of visits may be recommended after your initial assessment.',
    visibleOnWebsite: true,
  },
  {
    id: 'laser-pigmentation',
    title: 'Laser Pigmentation Care',
    category: 'Laser',
    description:
      'Discuss targeted laser options for selected pigmentation concerns with a specialist.',
    fullDescription:
      'A consultation-led service for suitable pigmentation concerns. Your clinician will review your skin, discuss possible benefits and risks, and recommend next steps.',
    iconName: 'Zap',
    duration: '30–45 minutes',
    startingPricePkr: 6500,
    benefits: ['Skin suitability assessment', 'Treatment area tailored to your needs', 'Aftercare instructions'],
    sessionInfo: 'The number and spacing of visits depend on the assessment and response.',
    visibleOnWebsite: true,
  },
  {
    id: 'hydrating-facial',
    title: 'Hydrating Skin Facial',
    category: 'Skin Care',
    description:
      'A gentle skin refresh focused on comfort, hydration, and a healthy-looking glow.',
    fullDescription:
      'A skin-care session selected for your complexion and comfort. Your clinician will review sensitivities and recommend suitable products and aftercare.',
    iconName: 'Sparkles',
    duration: '45–60 minutes',
    startingPricePkr: 4500,
    benefits: ['Skin needs reviewed beforehand', 'Gentle, comfort-focused care', 'Simple aftercare guidance'],
    sessionInfo: 'Sessions can be planned around your skin-care goals and clinician advice.',
    visibleOnWebsite: true,
  },
]
