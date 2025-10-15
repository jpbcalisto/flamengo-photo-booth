
export interface Theme {
  id: string;
  name: string;
  description: string;
  prompt: string;
}

export enum Step {
  Upload = 'UPLOAD',
  ThemeSelect = 'THEME_SELECT',
  Generating = 'GENERATING',
  Result = 'RESULT',
}

export type AppStep = Step;
