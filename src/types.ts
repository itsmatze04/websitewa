export type PrivacyLevel = 'gruen' | 'gelb' | 'rot';

export type ToolTag =
  | 'Recherche'
  | 'Schreiben'
  | 'Strukturieren'
  | 'Zitieren'
  | 'Datenanalyse'
  | 'Visualisierung'
  | 'Präsentieren'
  | 'Datenschutzfreundlich'
  | 'Kostenlos nutzbar'
  | 'All-in-One';

export interface Tool {
  id: string;
  name: string;
  provider: string;
  url: string;
  shortDescription: string;
  useCaseWiwi: string;
  strengths: string[];
  limits: string[];
  costModel: string;
  privacy: PrivacyLevel;
  privacyReason: string;
  recommendation: string;
  phases: number[];
  tags: ToolTag[];
  allInOne?: boolean;
}
