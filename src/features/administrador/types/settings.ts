export interface InstitutionSetting {
  id?: number;
  institutionCode: string;
  module: string;
  key: string;
  value: string | boolean | number | null;
  description?: string;
}

export interface ModuleSetting {
  module: string;
  settings: InstitutionSetting[];
}
