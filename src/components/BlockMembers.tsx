import styled from 'styled-components';
import type { BlockMember } from '../lib/blockMembers';

const Block = styled.section`
  width: min(960px, 100%);
  margin: 0 auto;
  padding: 8px 0 28px;
  border-top: 1px solid ${({ theme }) => theme.line};
`;

const Title = styled.h2`
  margin: 28px 0 0;
  font-family: 'Oswald', sans-serif;
  font-weight: 500;
  font-size: clamp(1.35rem, 3vw, 1.7rem);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-align: center;
`;

const Kicker = styled.p`
  margin: 8px 0 0;
  color: ${({ theme }) => theme.accent};
  letter-spacing: 0.18em;
  text-transform: uppercase;
  font-size: 0.72rem;
  font-weight: 700;
  text-align: center;
`;

const Row = styled.nav`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 22px 28px;
  margin-top: 18px;
`;

const Tile = styled.a`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 112px;
  text-decoration: none;
  color: ${({ theme }) => theme.text};

  &:hover span:first-of-type {
    transform: translateY(-2px);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.accent};
    outline-offset: 4px;
    border-radius: 16px;
  }
`;

const Icon = styled.span`
  display: block;
  width: 66px;
  height: 66px;
  margin-bottom: 8px;
  border-radius: 14px;
  border: 1px solid ${({ theme }) => theme.accent};
  overflow: hidden;
  background: #1a1a1a;
  transition: transform 0.15s ease;

  img {
    display: block;
    width: 66px;
    height: 66px;
    object-fit: cover;
  }
`;

const Name = styled.span`
  font-size: 12px;
  font-weight: 600;
  line-height: 1.3;
  text-align: center;
`;

const Empty = styled.p`
  margin: 16px 0 0;
  text-align: center;
  color: ${({ theme }) => theme.muted};
  font-size: 0.95rem;
`;

export function BlockMembers({ members }: { members: BlockMember[] }) {
  return (
    <Block>
      <Title>Russell Industrial Center</Title>
      <Kicker>Block Members</Kicker>
      {members.length === 0 ? (
        <Empty>The member list from the Russell Industrial Center block did not load.</Empty>
      ) : (
        <Row aria-label="Block Members">
          {members.map((member) => (
            <Tile key={member.slug} href={member.websiteUrl}>
              <Icon aria-hidden="true">
                <img src={member.logoUrl} alt="" />
              </Icon>
              <Name>{member.name}</Name>
            </Tile>
          ))}
        </Row>
      )}
    </Block>
  );
}
