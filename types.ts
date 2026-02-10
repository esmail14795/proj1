
export type AppTab = 'logo-designer' | 'video-lab' | 'image-suite';

export interface LogoConfig {
  companyName: string;
  description: string;
  style: string;
  industry: string;
}

export interface VideoConfig {
  prompt: string;
  aspectRatio: '16:9' | '9:16';
  resolution: '720p' | '1080p';
}

export interface ImageConfig {
  prompt: string;
  size: '1K' | '2K' | '4K';
  aspectRatio: '1:1' | '16:9' | '9:16' | '3:4' | '4:3';
}

export interface Asset {
  id: string;
  url: string;
  type: 'image' | 'video';
  prompt: string;
  createdAt: number;
}
