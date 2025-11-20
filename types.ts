
export interface Profession {
  id: string;
  title: string;
  description: string;
  icon: string;
  promptSuffix: string;
  color: string;
}

export interface GeneratedImage {
  originalImage: string; // Base64
  generatedImage: string; // Base64
  professionId: string;
  timestamp: number;
}

export enum AppState {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  SELECTING = 'SELECTING',
  GENERATING = 'GENERATING',
  RESULT = 'RESULT',
  ERROR = 'ERROR',
}

export type AspectRatio = '1:1' | '3:4' | '4:3' | '16:9' | '9:16';
export type ShotType = 'Half Body' | 'Full Body';
export type Resolution = 'HD' | '4K' | '8K';
export type Quality = 'Standard' | 'High' | 'Ultra';

export interface Profile {
  id: string;
  name: string;
  settings: {
    aspectRatio: AspectRatio;
    shotType: ShotType;
    resolution: Resolution;
    quality: Quality;
  };
}
