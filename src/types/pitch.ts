export interface Pitch {
  id: string;
  name: string;
  title: string;
  description: string;
  videoLink: string;
  votes: number;
  createdAt: Date;
  voters: Set<string>;
}

export interface PitchFormData {
  name: string;
  title: string;
  description: string;
  videoLink: string;
}