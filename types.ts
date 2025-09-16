
export type UserRole = 'guest' | 'buyer' | 'seller';

export interface ArtPostType {
  id: number;
  artist: {
    name: string;
    avatar: string;
  };
  image: string;
  title: string;
  description: string;
  likes: number;
  price: number;
  category: string;
}

export type LanguageCode = 'en' | 'ta' | 'fr' | 'hi' | 'de';

export interface Language {
  code: LanguageCode;
  name: string;
}
