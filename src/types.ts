export type AttendanceStatus = 'yes' | 'no' | 'maybe';

export interface RsvpRecord {
  id: string;
  name: string;
  attendance: AttendanceStatus;
  wishes: string;
  boxColor: 'pink' | 'rose' | 'peach' | 'lavender' | 'gold';
  ribbonColor: string;
  isCustomNew?: boolean;
  createdAt: string;
}

export interface FilmPhoto {
  id: string;
  imageUrl: string;
  caption: string;
  frameNumber: string;
  tag: string;
}

export interface PartyInfo {
  graduateName: string;
  nickname: string;
  schoolName: string;
  major: string;
  classYear: string;
  partyTitle: string;
  quote: string;
  dateStr: string; // e.g. "Chủ Nhật, 28/06/2026"
  timeStr: string; // e.g. "12:00 - 17:00"
  ceremonyTimeStr?: string; // e.g. "15:10 - 16:40: Trao bằng tốt nghiệp"
  targetDateIso: string; // For countdown
  venueName: string;
  venueAddress: string;
  mapsUrl: string;
  contactPhone: string;
  dressCode: string;
  avatarUrl?: string;
  avatarCutoutUrl?: string;
}

export type GiftBoxVisibilityMode = 'hidden' | 'visible' | 'scheduled';

export interface GiftBoxSettings {
  mode: GiftBoxVisibilityMode;
  revealAt: string;
}

export type SectionId = 'hero' | 'film' | 'calendar' | 'venue' | 'note' | 'rsvp';
