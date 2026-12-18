import styled from "styled-components";

export const Img = styled.div`
  border-radius: 9px 9px 0 0;
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  min-height: 180px;
  overflow: hidden;
`;

export const GridContainer = styled.section`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: min(100%, 980px);
  margin: 0 auto;
  padding: 3rem 1rem;
  place-items: center;
  column-gap: 2rem;
  row-gap: 3rem;
  @media ${(props) => props.theme.breakpoints.sm} {
    grid-template-columns: repeat(1, minmax(0, 1fr));
    display: flex;
    flex-direction: column;
    padding: 2rem 1rem;
    padding-bottom: 0;
  }
`;
export const BlogCard = styled.div`
  border-radius: 10px;
  box-shadow: 3px 3px 26px rgba(255, 105, 180, 0.45);
  text-align: center;
  width: 100%;
  max-width: 400px;
  min-width: 0;
  position: relative;
  box-sizing: border-box;
  border: 3px solid transparent;
  background:
    linear-gradient(#1c0f30, #1c0f30) padding-box,
    linear-gradient(135deg, #ff0018, #ff8c00, #ffe600, #00c853, #00b0ff, #3d5afe, #b800ff) border-box;
  ${props => props.currentProject && `
    border: 3px solid transparent;
  `}
`;

export const CurrentProjectBadge = styled.div`
  position: absolute;
  top: -10px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(90deg, #ff5fa2, #ff9a3c, #ffe94d, #5dff9a, #4dd2ff, #9b7bff);
  color: #000000;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  z-index: 10;
`;

export const TitleContent = styled.div`
  text-align: center;
  z-index: 20;
  width: 100%;
  padding-top: ${(props) => props.topPadding || "20px"};
`;

export const HeaderThree = styled.h3`
  font-weight: 500;
  letter-spacing: 2px;
  color: #ff9ad5;
  padding: 0.5rem 0;
  font-size: ${(props) => (props.title ? "3rem" : "2rem")};
`;

export const Hr = styled.hr`
  width: 50px;
  height: 3px;
  margin: 20px auto;
  border: 0;
  background: linear-gradient(90deg, #ff0018, #ff8c00, #ffe600, #00c853, #00b0ff, #3d5afe, #b800ff);
`;

export const Intro = styled.div`
  width: 170px;
  margin: 0 auto;
  color: #dce3e7;
  font-family: "Droid Serif", serif;
  font-size: 13px;
  font-style: italic;
  line-height: 18px;
`;

export const CardInfo = styled.p`
  width: 100%;
  padding: 0 50px;
  color: #f3e8ff;
  line-height: 24px;
  text-align: center;
  @media ${(props) => props.theme.breakpoints.sm} {
    padding: 0.3rem;
  }
`;

export const UtilityList = styled.ul`
  list-style-type: none;
  padding: 0;
  display: flex;
  justify-content: space-around;
  margin: 2.5rem 0;
`;

export const ExternalLinks = styled.a`
  color: #ffffff;
  font-size: 1.6rem;
  padding: 1rem 1.5rem;
  background: linear-gradient(90deg, #b800ff, #3d5afe, #00b0ff);
  border-radius: 15px;
  transition: 0.5s;
  &:hover {
    background: linear-gradient(90deg, #ff0018, #ff8c00, #ffe600, #00c853, #00b0ff, #b800ff);
    transform: scale(1.06);
  }
`;

export const TagList = styled.ul`
  display: flex;
  justify-content: space-around;
  padding: 2rem;
`;
export const Tag = styled.li`
  color: #000000;
  font-size: 1.5rem;
`;

export const ViewMoreWrapper = styled.div`
  display: flex;
  justify-content: center;
  padding: 0 1rem 2.2rem;
`;

export const ViewMoreButton = styled.button`
  border: 0;
  background: transparent;
  color: #ff8fd0;
  font-size: 1.45rem;
  font-weight: 500;
  padding: 0.35rem 0.5rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  transition: color 0.25s ease, transform 0.25s ease;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.32rem;
 
  
  &:hover {
    color: #ffe94d;
    transform: translateY(-1px);
  }

  &:focus-visible {
    outline: 1px solid #dadada;
    outline-offset: 3px;
    border-radius: 4px;
  }
   @media ${(props) => props.theme.breakpoints.sm} {
    transform: translateY(15px);
    &:hover {
    transform: translateY(15px);
  }
}
`;
