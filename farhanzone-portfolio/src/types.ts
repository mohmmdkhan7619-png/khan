export interface Project {
  id: string;
  title: string;
  category: 'web-design' | 'ecommerce' | 'seo-marketing' | 'graphic-design';
  description: string;
  image: string;
  demoUrl: string;
  githubUrl?: string;
  tags: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  text: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  badge: string;
}
