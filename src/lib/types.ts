export type Platform = 'instagram' | 'tiktok'
export type Category = 'food & drink' | 'views' | 'hidden gem' | 'event' | 'nightlife' | 'shopping'

export interface Spot {
  id: string
  name: string
  description: string
  lat: number
  lng: number
  platform: Platform
  category: Category
  saves: number
  views: number
  neighborhood: string
  addedAt: Date
  isNew?: boolean
  thumbnailColor: string
}
