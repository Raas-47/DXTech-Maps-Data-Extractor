
export type SearchMode = 'maps' | 'thinking';

export interface BusinessInfo {
  name: string;
  phone: string;
}

export interface UserLocation {
  latitude: number;
  longitude: number;
}

export interface GroundingSource {
  uri: string;
  title: string;
}
