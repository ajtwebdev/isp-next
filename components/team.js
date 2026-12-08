import Image from "next/image";
import React from "react";
import styled from "styled-components";
import { Container, Section } from "./layoutComponents";

import { AnchorInline, ButtonInline } from "./buttons";

const TeamWrapper = styled.div`
  background: url("https://staging.innerspiritphoto.com/wp-content/uploads/2023/08/small-sprite.jpg"),
    rgba(255, 255, 255, 0.7);
  background-blend-mode: overlay;
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
`;

/**
 * One frame for every member: 16:9, accent border, soft shadow, no clip-path.
 * The 16:9 promo images (name lettering baked in) fill it exactly, so nothing
 * is cropped. Portrait photos are cover-cropped; set `focus` per member to
 * keep the face or subject in frame.
 */
export const Frame = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: ${({ $ratio }) => $ratio || "16 / 9"};
  /* Portrait/square frames are capped so their height (~420px) stays close
     to the 16:9 rows, and centred in the image column. */
  max-width: ${({ $maxWidth }) => $maxWidth || "none"};
  justify-self: center;
  overflow: hidden;
  border: 2px solid var(--clr-accent);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);

  img {
    /* 16:9 artwork: contain, so baked-in lettering is never trimmed. */
    object-fit: ${({ $ratio }) => ($ratio ? "cover" : "contain")};
    object-position: ${({ $focus }) => $focus || "center"};
  }
`;

/* Image and text alternate sides by index; stacks below 62em. */
const MemberGrid = styled.div`
  display: grid;
  grid-template-columns: ${({ $reverse }) =>
    $reverse ? "minmax(0, 1fr) minmax(0, 540px)" : "minmax(0, 540px) minmax(0, 1fr)"};
  gap: 3rem;
  align-items: center;
  width: 100%;

  .image-col {
    order: ${({ $reverse }) => ($reverse ? 2 : 1)};
  }

  .text-col {
    order: ${({ $reverse }) => ($reverse ? 1 : 2)};
  }

  @media screen and (max-width: 62em) {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.5rem;

    .image-col,
    .text-col {
      order: initial;
    }
  }
`;

/* Section content is capped well inside the 95rem page Container so it does
   not stretch across ultra-wide viewports. */
const TeamList = styled.div`
  max-width: 1150px;
  margin: 0 auto;
  /* Clear space between the section heading and the first card. */
  padding-top: 48px;
  display: grid;
  /* One rhythm for slanted and wide cards alike. */
  gap: 90px;

  @media screen and (max-width: 48em) {
    gap: 64px;
  }
`;

const Text = styled.div`
  text-align: left;
  /* Same measure on every card, so no paragraph runs to the container edge. */
  width: 100%;
  max-width: 58ch;
  justify-self: center;

  h3,
  h4,
  p {
    margin: 0;
  }

  > div {
    display: grid;
    gap: 8px;
    margin-bottom: 12px;
  }

  h4 {
    color: var(--txt-dark-secondary);
  }

  p {
    line-height: 1.7;
  }

  @media screen and (max-width: 48em) {
    padding: 0 0.5rem;
  }
`;

const TeamMember = (props) => {
  // Even index: image left. Odd index: image right.
  const reverse = props.index % 2 === 1;

  return (
    <MemberGrid $reverse={reverse}>
      <Frame
        className="image-col"
        $focus={props.focus}
        $ratio={props.ratio}
        $maxWidth={props.frameMaxWidth}
      >
        <Image
          src={props.img}
          alt={props.alt}
          fill
          sizes="(max-width: 62em) 100vw, 540px"
        />
      </Frame>
      <Text className="text-col">
        <div>
          <h3 className="headline accent">{props.name}</h3>
          <h4 className="subhead caps bold">{props.role}</h4>
        </div>
        <p>{props.description}</p>
      </Text>
    </MemberGrid>
  );
};

export default function Team() {
  return (
    <TeamWrapper>
      <Section>
        <Container className="spacing-md">
          <h2 className="headline center">
            meet the <span className="italics accent">inner spirit team</span>
          </h2>
          <TeamList>
            <TeamMember
              index={0}
              img="/team/new-jan-headshot.webp"
              alt="Jan Howells-Laurie, smiling softly with tousled blonde hair, framed by large textured grey lettering reading JAN."
              name="Jan Howells-Laurie"
              role="Partner & Office admin"
              description="Jan is the behind-the-scenes person who helped build Inner Spirit. She has done makeup, hairstyling, and retouching in the past. Now, she may be the first friendly face who greets you when you arrive."
            />
            <TeamMember
              index={1}
              img="/team/new-fran.webp"
              alt="Fran, expert photo retouched of inner spirit photography"
              name="Fran Williams"
              role="Expert retoucher, printer, and operations manager"
              description="Fran gives your images breathtaking polish. She retouches, enhances, and custom prints every image. She has been Mark's right hand for 22 years now, with 36 years in the industry. Few can come close to her skills and care."
            />
            <TeamMember
              index={2}
              img="/team/new-makeup-hair.webp"
              alt="Makeup and hair styling at Inner Spirit Photography: a blonde woman with glamorous waves has her hair brushed, blush and eyeshadow applied and lipstick touched up by several hands, in front of large red lettering reading Makeup & Hair."
              name="Adrienne Furrie"
              role="Makeup Artists and Hair Styling"
              description="You will love our warm-up act, the makeup and hairstylists team. They'll ask about your look, then apply the perfect makeup and hairstyle to match it. You will enjoy the relaxing experience as they do breathtaking makeup that will thrill you yet still looks like you. It is always the start of an exciting adventure."
            />
            <TeamMember
              index={3}
              img="/team/melody-headshot.jpg"
              ratio="3 / 4"
              frameMaxWidth="315px"
              focus="center 40%"
              alt="Body paint artist of inner spirit photo"
              name="Melody Kielek"
              role="Body paint artist"
              description="Melody is one of the best body painters in Alberta. She has been commissioned all over the world. Besides her awesome creative paint skills, she is warm and engaging. She will keep you amused and relaxed as she transforms your body into art.
"
            />
            <TeamMember
              index={4}
              img="/team/new-bonnie-headshot.webp"
              alt="Registered Psychologist with inner spirit photo"
              name="Bonnie Sullivan, Ph.D"
              role="Registered Psychologist"
              description="Bonnie gives you tools and experience depth in the Beyond Empowerment sessions, Bonnie is a Registered Psychologist, her Ph.D. is from Palo Alto U. California. She is the core supporting and enhancing Inner Spirit client's emotional & mental health growth. Inner Spirit Photography is the only studio with a Psychologist on board.
"
            />
          </TeamList>
        </Container>
      </Section>
    </TeamWrapper>
  );
}
