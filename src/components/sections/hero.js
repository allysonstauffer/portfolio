import React, { useState, useEffect } from 'react';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import styled from 'styled-components';
import { navDelay, loaderDelay } from '@utils';
import { usePrefersReducedMotion } from '@hooks';
import portrait from '../../images/ally-stauffer.png';

const StyledHeroSection = styled.section`
  ${({ theme }) => theme.mixins.flexCenter};
  position: relative;
  flex-direction: column;
  align-items: flex-start;
  min-height: 100vh;
  height: 100vh;
  padding: var(--nav-height) 280px 0 0;
  background-color: var(--navy);

  @media (max-height: 700px) and (min-width: 700px), (max-width: 360px) {
    height: auto;
    padding-top: var(--nav-height);
  }

  .profile-image {
    position: absolute;
    top: 50%;
    right: 0;
    width: 230px;
    height: 230px;
    border: 3px solid var(--green);
    border-radius: 50%;
    object-fit: cover;
    transform: translateY(-50%);
  }

  @media (max-width: 1200px) {
    height: auto;
    padding: var(--nav-height) 0 0;

    .profile-image {
      position: static;
      align-self: center;
      width: 180px;
      height: 180px;
      margin-bottom: 28px;
      transform: none;
    }
  }

  h1 {
    margin: 0 0 20px 4px;
    color: var(--lightest-slate);
    font-family: var(--font-sans);
    font-size: clamp(32px, 4vw, 48px);
    font-weight: 600;
    letter-spacing: -0.03em;

    @media (max-width: 480px) {
      margin: 0 0 16px 2px;
    }
  }

  p {
    margin: 20px 0 0;
    max-width: 540px;
    color: var(--light-slate);
  }

  .hero-greeting {
    margin: 0 0 8px 4px;
    color: var(--green);
    font-family: var(--font-mono);
    font-size: var(--fz-sm);
  }

  .email-link {
    ${({ theme }) => theme.mixins.bigButton};
    margin-top: 50px;
  }

  .big-heading {
    font-size: clamp(32px, 6.4vw, 64px);
  }

  .hero-skills {
    display: flex;
    flex-wrap: wrap;
    padding: 0;
    margin: 24px 0 0;
    list-style: none;
    color: var(--light-slate);
    font-family: var(--font-mono);
    font-size: var(--fz-xs);

    li {
      display: inline;

      &:not(:last-child)::after {
        content: '·';
        margin: 0 8px;
        color: var(--green);
      }
    }
  }
`;

const Hero = () => {
  const [isMounted, setIsMounted] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const timeout = setTimeout(() => setIsMounted(true), navDelay);
    return () => clearTimeout(timeout);
  }, []);

  const one = (
    <>
      <p className="hero-greeting">Hi, I’m</p>
      <h1>Ally Stauffer.</h1>
    </>
  );
  const two = (
    <h2 className="big-heading">Building intelligent software for complex, real-world systems.</h2>
  );
  const four = (
    <>
      <p>
        I’m a Computer Science student at Cal Poly interested in software engineering, AI
        infrastructure, and autonomous systems. I shipped production software for drone operations
        at Kestrix in London and currently develop infrastructure analytics for Cal Poly’s $3M
        NVIDIA AI Factory. My latest research explores autonomous robotics and real-time computer
        vision.
      </p>
    </>
  );
  const skills = (
    <ul className="hero-skills" aria-label="Areas of focus">
      {[
        'Python',
        'SQL',
        'TypeScript',
        'NVIDIA Run:ai',
        'REST APIs',
        'Pytest',
        'PostgreSQL',
        'BigQuery',
      ].map(skill => (
        <li key={skill}>{skill}</li>
      ))}
    </ul>
  );
  const five = (
    <a className="email-link" href="/resume.pdf" target="_blank" rel="noreferrer">
      View my résumé
    </a>
  );

  const items = [one, two, four, skills, five];

  return (
    <StyledHeroSection>
      <img className="profile-image" src={portrait} alt="Ally Stauffer" />
      {prefersReducedMotion ? (
        <>
          {items.map((item, i) => (
            <div key={i}>{item}</div>
          ))}
        </>
      ) : (
        <TransitionGroup component={null}>
          {isMounted &&
            items.map((item, i) => (
              <CSSTransition key={i} classNames="fadeup" timeout={loaderDelay}>
                <div style={{ transitionDelay: `${i + 1}00ms` }}>{item}</div>
              </CSSTransition>
            ))}
        </TransitionGroup>
      )}
    </StyledHeroSection>
  );
};

export default Hero;
