import styled from 'styled-components';

export const SkillsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 40px;
  margin-top: 48px;
  
  @media ${(props) => props.theme.breakpoints.md} {
    gap: 32px;
    margin-top: 32px;
  }
  
  @media ${(props) => props.theme.breakpoints.sm} {
    grid-template-columns: 1fr;
    gap: 24px;
    margin-top: 24px;
  }
`;

export const SkillCategory = styled.div`
  background: linear-gradient(160deg, rgba(255, 0, 120, 0.22), rgba(255, 140, 0, 0.14), rgba(255, 230, 0, 0.12), rgba(0, 200, 83, 0.16), rgba(0, 176, 255, 0.18), rgba(184, 0, 255, 0.22));
  border: 2px solid transparent;
  background-origin: border-box;
  background-clip: padding-box, border-box;
  background-image: linear-gradient(#261238, #261238), linear-gradient(135deg, #ff0018, #ff8c00, #ffe600, #00c853, #00b0ff, #b800ff);
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 8px 28px rgba(184, 0, 255, 0.25);
  
  @media ${(props) => props.theme.breakpoints.md} {
    padding: 24px;
  }
  
  @media ${(props) => props.theme.breakpoints.sm} {
    padding: 20px;
  }
`;

export const SkillCategoryTitle = styled.h3`
  font-weight: 700;
  font-size: 32px;
  line-height: 40px;
  margin-bottom: 16px;
  background: linear-gradient(90deg, #ff8fd0, #ffc56e, #fff27a, #7dffb0, #7fe3ff, #c0a8ff);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  
  @media ${(props) => props.theme.breakpoints.md} {
    font-size: 28px;
    line-height: 36px;
  }
  
  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 24px;
    line-height: 32px;
  }
`;

export const SkillList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-top: 24px;
  
  @media ${(props) => props.theme.breakpoints.sm} {
    gap: 20px;
    margin-top: 20px;
  }
`;

export const SkillItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;
  transition: 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
  }
`;

export const SkillIcon = styled.div`
  color: ${(props) => props.theme.colors.accent1};
  flex-shrink: 0;
  margin-top: 4px;
`;

export const SkillInfo = styled.div`
  flex: 1;
`;

export const SkillTitle = styled.h4`
  font-size: 20px;
  font-weight: 600;
  color: #FFFFFF;
  margin-bottom: 8px;
  
  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 18px;
  }
`;

export const SkillDescription = styled.p`
  font-size: 16px;
  line-height: 24px;
  color: rgba(255, 255, 255, 0.75);
  
  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 14px;
    line-height: 20px;
  }
`;