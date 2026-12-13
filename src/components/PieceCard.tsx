import styled from 'styled-components';
import type { Piece } from '../data/catalog';

const Card = styled.article`
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.line};
  min-width: 0;
`;

const Photo = styled.a`
  display: block;
  background: #d5d5d5;
  aspect-ratio: 1 / 1.05;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.accent};
    outline-offset: -2px;
  }
`;

const Meta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px 14px 16px;
  flex: 1;
`;

const Title = styled.h3`
  margin: 0;
  font-family: 'Oswald', sans-serif;
  font-weight: 500;
  font-size: 1.15rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  line-height: 1.2;
`;

const Note = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.muted};
  font-size: 0.95rem;
  line-height: 1.45;
`;

const Row = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-top: auto;
  padding-top: 8px;
`;

const Price = styled.p`
  margin: 0;
  font-family: 'Oswald', sans-serif;
  font-size: 1.2rem;
  letter-spacing: 0.04em;
`;

const Shop = styled.a`
  color: ${({ theme }) => theme.accent};
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.accent};
    outline-offset: 3px;
  }
`;

export function PieceCard({ piece }: { piece: Piece }) {
  const note =
    piece.note && piece.note.toLowerCase() !== piece.title.toLowerCase() ? piece.note : '';

  return (
    <Card>
      <Photo href={piece.shopUrl} target="_blank" rel="noopener noreferrer">
        <img src={piece.image} alt={piece.title} />
      </Photo>
      <Meta>
        <Title>{piece.title}</Title>
        {note ? <Note>{note}</Note> : null}
        <Row>
          <Price>${piece.price}</Price>
          <Shop href={piece.shopUrl} target="_blank" rel="noopener noreferrer">
            View on the shop
          </Shop>
        </Row>
      </Meta>
    </Card>
  );
}
