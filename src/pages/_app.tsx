import type { AppContext, AppInitialProps, AppProps } from 'next/app';
import App from 'next/app';
import Head from 'next/head';
import { ThemeProvider, createGlobalStyle } from 'styled-components';
import { Layout } from '../components/Layout';
import { loadBlockMembers, type BlockMember } from '../lib/blockMembers';
import { theme } from '../styles/theme';

const GlobalStyle = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; }
  html, body, #__next { margin: 0; padding: 0; min-height: 100%; }
  body {
    background: ${({ theme }) => theme.bg};
    color: ${({ theme }) => theme.text};
    font-family: 'Source Sans 3', sans-serif;
  }
  img { max-width: 100%; }
`;

const DESCRIPTION =
  'What Up Doe Certified, a clothing shop at the Russell Industrial Center in Detroit. Hoodies and T-shirts from the shop’s public catalog.';

type Props = { members: BlockMember[] };

export default function MyApp({ Component, pageProps, members }: AppProps & Props) {
  return (
    <ThemeProvider theme={theme}>
      <Head>
        <title>What Up Doe Certified</title>
        <meta name="description" content={DESCRIPTION} />
        <meta property="og:title" content="What Up Doe Certified" />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:image" content="/logo-color.png" />
        <meta name="theme-color" content="#050505" />
        <link rel="icon" href="/favicon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600&family=Source+Sans+3:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>
      <GlobalStyle />
      <Layout members={members}>
        <Component {...pageProps} />
      </Layout>
    </ThemeProvider>
  );
}

MyApp.getInitialProps = async (appContext: AppContext): Promise<AppInitialProps & Props> => {
  const appProps = await App.getInitialProps(appContext);
  const members = await loadBlockMembers();
  return { ...appProps, members };
};
