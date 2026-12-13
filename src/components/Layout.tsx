import Link from 'next/link';
import { useRouter } from 'next/router';
import type { ReactNode } from 'react';
import styled from 'styled-components';
import type { BlockMember } from '../lib/blockMembers';
import { BlockMembers } from './BlockMembers';

const Shell = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 22px;
  background: rgba(5, 5, 5, 0.92);
  border-bottom: 1px solid ${({ theme }) => theme.line};
  backdrop-filter: blur(12px);
`;

const Brand = styled(Link)`
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: ${({ theme }) => theme.text};
  min-width: 0;

  img {
    width: 42px;
    height: 42px;
    object-fit: contain;
  }

  span {
    font-family: 'Oswald', sans-serif;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    font-size: 0.95rem;
  }
`;

const Nav = styled.nav`
  display: flex;
  gap: 18px;
  flex-shrink: 0;
`;

const NavLink = styled(Link)<{ $active: boolean }>`
  color: ${({ $active, theme }) => ($active ? theme.text : theme.muted)};
  text-decoration: none;
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  border-bottom: 2px solid ${({ $active, theme }) => ($active ? theme.accent : 'transparent')};
  padding-bottom: 2px;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.accent};
    outline-offset: 4px;
  }
`;

const Main = styled.main`
  flex: 1;
  width: min(1100px, calc(100% - 32px));
  margin: 0 auto;
  padding: 28px 0 48px;
`;

const Footer = styled.footer`
  width: min(1100px, calc(100% - 32px));
  margin: 0 auto 28px;
`;

const Fine = styled.p`
  margin: 0;
  text-align: center;
  color: ${({ theme }) => theme.muted};
  font-size: 0.85rem;
  line-height: 1.5;
`;

const links = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop' },
  { href: '/visit', label: 'Visit' },
];

export function Layout({ members, children }: { members: BlockMember[]; children: ReactNode }) {
  const { pathname } = useRouter();

  return (
    <Shell>
      <Header>
        <Brand href="/">
          <img src="/logo-white.png" alt="" />
          <span>What Up Doe Certified</span>
        </Brand>
        <Nav aria-label="Primary">
          {links.map((link) => (
            <NavLink key={link.href} href={link.href} $active={pathname === link.href}>
              {link.label}
            </NavLink>
          ))}
        </Nav>
      </Header>
      <Main>{children}</Main>
      <Footer>
        <BlockMembers members={members} />
        <Fine>What Up Doe Certified. Photos, prices, and the logo are from the shop’s public store.</Fine>
      </Footer>
    </Shell>
  );
}
