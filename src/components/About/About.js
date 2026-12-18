import React from "react";
import {
  Section,
  SectionDivider,
  SectionText,
  SectionTitle,
} from "../../styles/GlobalComponents";
import {
  AboutContainer,
  AboutText,
  AboutImage,
  ImageContainer,
} from "./AboutStyles";

const About = () => (
  <Section id="about">
    <SectionTitle main>About Me</SectionTitle>
    <AboutContainer>
      <AboutText>
        <SectionText>
          My name is Awen Nijpels, also known as F1nn or F1nndegamer. I am a
          Unity game developer who creates games, game jam projects, and
          prototypes using C# and Unity.
        </SectionText>
        <SectionText>
          I started making games after a friend told me: “Hey, you’re smart,
          make a game!” After some time, I decided to fully focus on game
          development, and in July 2022 I released my first project. Since then,
          building games has become my favorite way to tell stories, solve
          problems, and experiment with mechanics through jams and quick
          prototypes.
        </SectionText>
        <SectionText>
          When I’m not coding, you’ll probably find me bouldering, practicing
          aerial silks, or making little side projects like electronics and 3D
          printing. I’m always up for learning new things and collaborating with
          others!
        </SectionText>
        <SectionText>
          I'm proudly queer and non-binary, specifically aporagender/Maverique
          (third gender), and I use they/them pronouns. 🏳️‍🌈💜
        </SectionText>
        <SectionText>
          Musically, I recently got a piano and have playing a bit. I’ve been
          playing ukulele for about a year and also play a bit of guitar. I
          don't yet, but I would love to make some music for a game.
        </SectionText>
      </AboutText>
      <ImageContainer>
        <AboutImage>
          <img
            src="/Boulder.jpg"
            alt="About me"
            loading="lazy"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
          />
        </AboutImage>
      </ImageContainer>
    </AboutContainer>
  </Section>
);

export default About;
