export type UploadModifier = 'selfie' | 'instagram' | 'pinterest';

export interface UploadSource {
  id: UploadModifier;
  modifier: UploadModifier;
  icon: string;
  title: string;
  sub: string;
  badge: string;
  inputId: string;
  accept: string;
  capture?: 'user' | 'environment';
}

export const UPLOAD_SOURCES: UploadSource[] = [
  {
    id: 'selfie',
    modifier: 'selfie',
    icon: '🤳',
    title: 'Selfie',
    sub: 'Body type · Face · Skin tone',
    badge: 'AI reads you',
    inputId: 'selfie-upload',
    accept: 'image/*',
    capture: 'user',
  },
  {
    id: 'instagram',
    modifier: 'instagram',
    icon: '📸',
    title: 'Instagram',
    sub: 'Upload a screenshot or grid',
    badge: 'AI extracts style',
    inputId: 'instagram-upload',
    accept: 'image/*',
  },
  {
    id: 'pinterest',
    modifier: 'pinterest',
    icon: '📌',
    title: 'Pinterest',
    sub: 'Moodboard or pins',
    badge: 'AI reads palette',
    inputId: 'pinterest-upload',
    accept: 'image/*',
  },
];
