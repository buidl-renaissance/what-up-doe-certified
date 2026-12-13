import styled from 'styled-components';

const Title = styled.h1`
  margin: 0;
  font-family: 'Oswald', sans-serif;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  font-size: clamp(2rem, 5vw, 3rem);
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
  margin-top: 22px;
`;

const Card = styled.section`
  padding: 18px;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.line};

  h2 {
    margin: 0 0 10px;
    font-family: 'Oswald', sans-serif;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    font-size: 1.15rem;
  }

  p {
    margin: 0 0 10px;
    line-height: 1.5;
    color: ${({ theme }) => theme.muted};
  }

  p:last-child {
    margin-bottom: 0;
  }

  a {
    color: ${({ theme }) => theme.accent};
  }
`;

const Address = styled.p`
  color: ${({ theme }) => theme.text} !important;
  font-size: 1.05rem;
`;

export default function VisitPage() {
  return (
    <>
      <Title>Visit</Title>
      <Grid>
        <Card>
          <h2>Where</h2>
          <Address>
            What Up Doe Certified
            <br />
            Russell Industrial Center
            <br />
            Building 1, unit 1-115
            <br />
            1600 Clay Suite 115
            <br />
            Detroit, Michigan 48221
          </Address>
          <p>
            That street address and suite are on the shop’s{' '}
            <a href="https://whatupdoecertified.com/pages/contact-us">contact page</a>. The{' '}
            <a href="https://www.russellindustrialcenter.com/directory">Russell directory</a> lists the same suite as
            unit 1-115. The building’s own site lists 1600 Clay Street, Detroit, MI 48211.
          </p>
        </Card>
        <Card>
          <h2>Email</h2>
          <p>
            <a href="mailto:whatupdoecertified@gmail.com">whatupdoecertified@gmail.com</a>
          </p>
          <p>The contact, shipping, and returns pages on the current store all use this address.</p>
        </Card>
        <Card>
          <h2>The current store</h2>
          <p>
            Buying stays on <a href="https://whatupdoecertified.com/">whatupdoecertified.com</a>. The shipping page says
            orders are processed within 24 hours and names about three working days in transit. The returns page says
            there is a 30-day return window.
          </p>
          <p>
            <a href="https://whatupdoecertified.com/pages/shipping-delivery">Shipping</a>
            {' · '}
            <a href="https://whatupdoecertified.com/pages/returns">Returns</a>
          </p>
        </Card>
        <Card>
          <h2>A published mention</h2>
          <p>
            FOX 2 Detroit posted a segment on June 2, 2026, titled “Detroit clothing company combines love of our sports
            teams with some authentic Motor City style,” and linked the shop.
          </p>
          <p>
            <a href="https://www.fox2detroit.com/video/fmc-1imow6ll4xm616x8">FOX 2 Detroit</a>
          </p>
        </Card>
      </Grid>
    </>
  );
}
