export type Language = 'en' | 'hi' | 'ur';

export interface LocalizedContent {
  word?: string; // For Section 1
  title?: string; // For Section 2
  sentence?: string;
  text?: string;
  tts: string;
  transliteration?: string;
  alternatives?: string[];
}

export interface ContentItem {
  id: string;
  category: string;
  index: number;
  image: string; // URL or Emoji
  en: LocalizedContent;
  hi: LocalizedContent;
  ur: LocalizedContent;
}

export interface Category {
  id: string;
  title: Record<Language, string>;
  icon: string;
  sectionId: string;
  bgGradient: string;
}

export interface Section {
  id: string;
  title: Record<Language, string>;
  subtitle: string;
  image: string;
}

export interface AppSettings {
  language: Language;
  parentMode: boolean; // Toggle state
  userMode: 'kids' | 'parents'; // Explicit mode
  kidName: string; // Personalized name
  voiceSpeed: number; // 0.5 to 1.5
  favorites: string[]; // List of IDs
  completed: string[]; // List of IDs
}

export interface UiText {
  [key: string]: string;
}