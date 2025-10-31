export interface InstitutionResponse {
  id: number;
  code: string;
  name: string;
  abbreviation: string;
  country: string;
  active: boolean;
  timeZone: string;
  colorPrimary: string;
  colorSecondary: string;
  communicationSettings?: {
    emailNotifications: boolean;
    schedulesAndRooms: boolean;
    internalMessages: boolean;
  };
  logoUrl?: string;
}

export interface InstitutionRequest {
  name: string;
  abbreviation: string;
  country: string;
  colorPrimary: string;
  colorSecondary: string;
  active: boolean;
  timeZone: string;
  communicationSettings?: {
    emailNotifications: boolean;
    schedulesAndRooms: boolean;
    internalMessages: boolean;
  };
}
