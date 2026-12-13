import 'styled-components';

declare module 'styled-components' {
  export interface DefaultTheme {
    bg: string;
    text: string;
    muted: string;
    accent: string;
    card: string;
    line: string;
  }
}
