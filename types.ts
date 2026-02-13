
export enum AircraftType {
  ULTRA_LONG_RANGE = 'Ultra Long Range',
  HEAVY_JET = 'Heavy Jet',
  REGIONAL_AIRLINER = 'Regional Airliner Conversions',
  SUPER_MIDSIZE = 'Super Midsize'
}

export interface DesignState {
  modelName: string;
  type: AircraftType;
  exteriorTheme: string;
  interiorStyle: string;
  brandIdentity: string;
  amenities: string[];
  range: number;
  capacity: number;
}

export interface GenerationResult {
  imageUrl: string;
  exteriorImageUrl: string;
  logoUrl: string;
  description: string;
  specs: {
    maxSpeed: string;
    range: string;
    engines: string;
    avionics: string;
  };
}

export type ViewMode = 'config' | 'preview' | 'gallery';
