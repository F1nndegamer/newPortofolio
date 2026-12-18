import styled from 'styled-components';

export const AboutContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-gap: 40px;
  align-items: center;
  
  @media ${(props) => props.theme.breakpoints.md} {
    grid-template-columns: 1fr;
    grid-gap: 32px;
  }
  
  @media ${(props) => props.theme.breakpoints.sm} {
    grid-gap: 24px;
  }
`;

export const AboutText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  
  @media ${(props) => props.theme.breakpoints.md} {
    order: 2;
  }
`;

export const ImageContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  
  @media ${(props) => props.theme.breakpoints.md} {
    order: 2;
  }
`;

export const AboutImage = styled.div`
  position: relative;
  width: 100%;
  max-width: 400px;
  height: 400px;
  border-radius: 12px;
  overflow: hidden;
  border: 4px solid #ff69b4;
  box-shadow: 0 0 0 4px rgba(255, 140, 0, 0.55), 0 0 0 8px rgba(255, 230, 0, 0.45), 0 0 0 12px rgba(0, 200, 83, 0.4), 0 0 0 16px rgba(0, 176, 255, 0.35), 0 0 0 20px rgba(184, 0, 255, 0.3), 3px 3px 36px rgba(255, 105, 180, 0.6);
  
  @media ${(props) => props.theme.breakpoints.sm} {
    max-width: 400px;
    height: 300px;
  }
`;