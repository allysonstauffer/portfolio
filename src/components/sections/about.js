import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { srConfig } from '@config';
import sr from '@utils/sr';
import { usePrefersReducedMotion } from '@hooks';

const StyledAboutSection = styled.section`
  max-width: 900px;

  .inner {
    display: grid;
    grid-template-columns: 1fr;

    @media (max-width: 768px) {
      display: block;
    }
  }
`;
const StyledText = styled.div`
  ul.skills-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(140px, 200px));
    grid-gap: 0 10px;
    padding: 0;
    margin: 20px 0 0 0;
    overflow: hidden;
    list-style: none;

    li {
      position: relative;
      margin-bottom: 10px;
      padding-left: 20px;
      font-family: var(--font-mono);
      font-size: var(--fz-xs);

      &:before {
        content: '▹';
        position: absolute;
        left: 0;
        color: var(--green);
        font-size: var(--fz-sm);
        line-height: 12px;
      }
    }
  }
`;
const About = () => {
  const revealContainer = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    sr.reveal(revealContainer.current, srConfig());
  }, []);

  return (
    <StyledAboutSection id="about" ref={revealContainer}>
      <h2 className="numbered-heading">About Me</h2>

      <div className="inner">
        <StyledText>
          <div>
            <p>
              Some of my best opportunities have come from putting myself in situations where I had
              a lot to learn.
            </p>

            <p>
              I started undergraduate research by cold-emailing a professor, spent my first summer
              in Europe building production software at a London startup, and have learned just as
              much from the people I’ve worked with as the systems I’ve built. I’ve never been
              particularly interested in waiting until I feel completely ready to try something new.
            </p>

            <p>
              What I’ve enjoyed most about engineering is figuring out how complicated systems can
              solve real problems for the people using them. Whether I’m working with infrastructure
              telemetry, production data pipelines, or AI evaluation, I like understanding both the
              technical details and the decisions those systems are meant to support.
            </p>

            <p>
              Outside of engineering, you’ll probably find me dancing, trying a new recipe (or
              baking something for my friends), at an outdoor concert, or camping somewhere with
              good company. I love meeting new people, exploring new places, and saying yes to
              experiences I might not have planned for.
            </p>

            <p>
              I’m always excited to meet people building interesting things, swap stories, and learn
              something new along the way!
            </p>
          </div>
        </StyledText>
      </div>
    </StyledAboutSection>
  );
};

export default About;
