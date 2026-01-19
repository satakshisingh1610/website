/**
 * Database types for content management
 */

export interface WebsiteContent {
  id: string;
  section: string;
  content: Record<string, any>;
  updated_at: string;
}

export interface HeaderContent {
  logo_url: string;
  text?: string;
}

export interface HeroContent {
  badge_text: string;
  title: string;
  subtitle: string;
  cta_button_text: string;
  hero_image_url?: string;
}

export interface CardContent {
  id: string;
  title: string;
  description: string;
  icon?: string;
  image_url?: string;
}

export interface FooterContent {
  logo_url: string;
  description: string;
  copyright_text: string;
  links: {
    platform: string[];
    resources: string[];
    quick_links: string[];
    lets_talk: string[];
  };
}
