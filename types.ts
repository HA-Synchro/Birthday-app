
export enum AppSection {
  WELCOME = 'welcome',
  MESSAGE = 'message',
  INTERACTIVE = 'interactive',
  SECRET = 'secret'
}

export interface ScreenshotData {
  id: number;
  url: string;
  caption: string;
}
