export interface TimelineEvent {
  time: string;
  title: string;
  location: string;
}

export interface SlideVisualAssets {
  image?: string;
  logo?: string;
}

export type SlideType = 'TEMPLATE_A' | 'TEMPLATE_B' | 'TEMPLATE_C';

export interface SlideData {
  id: string;
  type: SlideType;
  category?: string;
  title: string;
  date: string;
  time?: string;
  location?: string;
  speaker?: string;
  description?: string;
  isHero?: boolean;
  isParty?: boolean;
  events?: TimelineEvent[]; // For Template B
  visualAssets?: SlideVisualAssets;
}
