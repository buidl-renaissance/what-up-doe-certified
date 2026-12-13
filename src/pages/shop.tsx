import styled from 'styled-components';
import { PieceCard } from '../components/PieceCard';
import { PIECES, type Piece } from '../data/catalog';

const Title = styled.h1`
  margin: 0;
  font-family: 'Oswald', sans-serif;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  font-size: clamp(2rem, 5vw, 3rem);
`;

const Lede = styled.p`
  max-width: 40rem;
  color: ${({ theme }) => theme.muted};
  line-height: 1.55;
`;

const Group = styled.section`
  margin-top: 28px;
`;

const GroupTitle = styled.h2`
  margin: 0 0 14px;
  font-family: 'Oswald', sans-serif;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  font-size: 1.4rem;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 16px;
`;

const GROUPS: Piece['collection'][] = ['Hoodies', 'T-Shirts', 'More'];

export default function ShopPage() {
  return (
    <>
      <Title>Shop</Title>
      <Lede>
        These are pieces published on whatupdoecertified.com, with the shop’s photos, titles, and listed prices. Sizes
        and checkout stay on that store.
      </Lede>
      {GROUPS.map((collection) => {
        const pieces = PIECES.filter((piece) => piece.collection === collection);
        if (pieces.length === 0) return null;
        return (
          <Group key={collection}>
            <GroupTitle>{collection}</GroupTitle>
            <Grid>
              {pieces.map((piece) => (
                <PieceCard key={piece.handle} piece={piece} />
              ))}
            </Grid>
          </Group>
        );
      })}
    </>
  );
}
