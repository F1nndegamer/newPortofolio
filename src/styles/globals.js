import { createGlobalStyle } from 'styled-components';
import { normalize } from 'styled-normalize';

const GlobalStyles = createGlobalStyle`
  ${normalize};

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  html {
    font-size: 62.5%;
    scroll-behavior: smooth;
    scrollbar-width: none;
    -ms-overflow-style: none;

  }
  body {
    font-family: ${props => props.theme.fonts.main};
    font-size: 1.6rem;
    overflow-x: hidden;
    scrollbar-width: none;
    -ms-overflow-style: none;
    background:
      radial-gradient(circle at 12% 8%, rgba(255, 0, 24, 0.28), transparent 38%),
      radial-gradient(circle at 88% 12%, rgba(255, 140, 0, 0.24), transparent 38%),
      radial-gradient(circle at 80% 55%, rgba(255, 230, 0, 0.16), transparent 36%),
      radial-gradient(circle at 20% 62%, rgba(0, 200, 83, 0.22), transparent 38%),
      radial-gradient(circle at 88% 88%, rgba(0, 176, 255, 0.24), transparent 38%),
      radial-gradient(circle at 22% 95%, rgba(184, 0, 255, 0.26), transparent 40%),
      ${props => props.theme.colors.background1};
    color: ${props => props.theme.colors.primary1};
    cursor: default;

  }
  body::before {
    content: "";
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 8px;
    z-index: 9999;
    background: linear-gradient(90deg, #ff0018, #ff8c00, #ffe600, #00c853, #00b0ff, #3d5afe, #b800ff, #ff0018);
    background-size: 200% 100%;
    animation: pride-scroll 6s linear infinite;
    pointer-events: none;
  }
  @keyframes pride-scroll {
    0% { background-position: 0% 50%; }
    100% { background-position: 200% 50%; }
  }
  @keyframes pride-title {
    0% { background-position: 0% 50%; }
    100% { background-position: 300% 50%; }
  }
  ::selection {
    background: #ff69b4;
    color: #1a0b2e;
  }
  body::-webkit-scrollbar {
    width: 0;
    height: 0;
    display: none;
  }
  h1,h2,h3,h4,h5,h6,button {
    font-family: ${props => props.theme.fonts.title};
  }
  a {
    text-decoration: none;
  }
  li{
    list-style: none;
  }

`;

export default GlobalStyles;