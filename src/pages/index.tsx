import Link from 'next/link';
import styled from 'styled-components';
import { PieceCard } from '../components/PieceCard';
import { featuredPieces } from '../data/catalog';

const Hero = styled.section`
  display: grid;
  justify-items: center;
  text-align: center;
  padding: 18px 0 36px;
`;

const Logo = styled.img`
  width: min(280px, 70vw);
  height: auto;
`;

const Kicker = styled.p`
  margin: 8px 0 0;
  color: ${({ theme }) => theme.accent};
  letter-spacing: 0.2em;
  text-transform: uppercase;
  font-size: 0.75rem;
  font-weight: 700;
`;

const Headline = styled.h1`
  margin: 14px 0 0;
  max-width: 18ch;
  font-family: 'Oswald', sans-serif;
  font-weight: 500;
  font-size: clamp(2.2rem, 6vw, 4rem);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  line-height: 0.95;
`;

const Lede = styled.p`
  margin: 16px 0 0;
  max-width: 38rem;
  color: ${({ theme }) => theme.muted};
  font-size: 1.1rem;
  line-height: 1.55;
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 22px;
`;

const Action = styled(Link)`
  display: inline-block;
  padding: 12px 18px;
  background: ${({ theme }) => theme.text};
  color: #111;
  text-decoration: none;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  font-size: 0.8rem;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.accent};
    outline-offset: 3px;
  }
`;

const Ghost = styled.a`
  display: inline-block;
  padding: 12px 18px;
  border: 1px solid ${({ theme }) => theme.line};
  color: ${({ theme }) => theme.text};
  text-decoration: none;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  font-size: 0.8rem;

  &:hover {
    border-color: ${({ theme }) => theme.accent};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.accent};
    outline-offset: 3px;
  }
`;

const Section = styled.section`
  margin-top: 28px;
`;

const SectionTitle = styled.h2`
  margin: 0 0 14px;
  font-family: 'Oswald', sans-serif;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  font-size: 1.6rem;
`;

const Quote = styled.blockquote`
  margin: 0;
  padding: 18px 20px;
  border-left: 3px solid ${({ theme }) => theme.accent};
  background: ${({ theme }) => theme.card};

  p {
    margin: 0;
    font-size: 1.2rem;
    line-height: 1.45;
  }

  footer {
    margin-top: 10px;
    color: ${({ theme }) => theme.muted};
    font-size: 0.9rem;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 16px;
`;

const More = styled.p`
  margin: 16px 0 0;
`;

const MoreLink = styled(Link)`
  color: ${({ theme }) => theme.accent};
  font-weight: 700;
`;

export default function HomePage() {
  const featured = featuredPieces();

  return (
    <>
      <Hero>
        <Logo src="/logo-white.png" alt="What Up Doe Certified" />
        <Kicker>Russell Industrial Center · Building 1, unit 1-115</Kicker>
        <Headline>What Up Doe Certified</Headline>
        <Lede>
          A clothing shop in Detroit. The public catalog is hoodies and T-shirts, with the Certified mark and the
          English D on pieces the shop already lists.
        </Lede>
        <Actions>
          <Action href="/shop">See the pieces</Action>
          <Action href="/visit">Visit</Action>
          <Ghost href="https://whatupdoecertified.com/" target="_blank" rel="noopener noreferrer">
            Current store
          </Ghost>
        </Actions>
      </Hero>

      <Section>
        <SectionTitle>From the Certified shirts</SectionTitle>
        <Quote>
          <p>Signature logo for certified Whatupdoe. When you see the English D you know they&apos;re connected with Detroit.</p>
          <footer>Product text on Certified (Blue) and Certified (Orange), whatupdoecertified.com.</footer>
        </Quote>
      </Section>

      <Section>
        <SectionTitle>From the catalog</SectionTitle>
        <Grid>
          {featured.map((piece) => (
            <PieceCard key={piece.handle} piece={piece} />
          ))}
        </Grid>
        <More>
          <MoreLink href="/shop">All pieces on this site</MoreLink>
        </More>
      </Section>
    </>
  );
}
