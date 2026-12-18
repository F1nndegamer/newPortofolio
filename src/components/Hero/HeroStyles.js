import styled from "styled-components";

export const LeftSection = styled.div`
  width: 100%;
  @media ${(props) => props.theme.breakpoints.sm} {
    width: 80%;
    display: flex;
    flex-direction: column;

    margin: 0 auto;
  }
  @media ${(props) => props.theme.breakpoints.md} {
    width: 100%;
    display: flex;
    flex-direction: column;

    margin: 0 auto;
  }
`;

export const QuoteBanner = styled.div`
  margin-top: 24px;
  padding: 28px 28px 26px;
  border-radius: 20px;
  background: rgba(26, 11, 46, 0.78);
  border: 2px solid transparent;
  background-image: linear-gradient(rgba(26, 11, 46, 0.85), rgba(26, 11, 46, 0.85)), linear-gradient(90deg, #ff0018, #ff8c00, #ffe600, #00c853, #00b0ff, #3d5afe, #b800ff);
  background-origin: border-box;
  background-clip: padding-box, border-box;
  box-shadow: 0 12px 34px rgba(255, 105, 180, 0.3);
  backdrop-filter: blur(10px);

  @media ${(props) => props.theme.breakpoints.sm} {
    padding: 32px 32px 30px;
  }
`;

export const QuoteLabel = styled.p`
  margin: 0 0 10px;
  font-size: 1rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #ff8fd0;
`;

export const QuoteText = styled.p`
  margin: 0;
  font-size: clamp(1.4rem, 2.6vw, 1.95rem);
  line-height: 1.42;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: clamp(1.5rem, 2vw, 2rem);
  }
`;

export const QuoteMeta = styled.p`
  margin: 14px 0 0;
  font-size: 1.15rem;
  font-weight: 600;
  font-style: italic;
  color: rgba(226, 232, 240, 0.72);
`;
