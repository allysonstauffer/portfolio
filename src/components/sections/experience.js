import React, { useEffect, useRef } from 'react';
import { useStaticQuery, graphql } from 'gatsby';
import styled from 'styled-components';
import { srConfig } from '@config';
import sr from '@utils/sr';
import { usePrefersReducedMotion } from '@hooks';

const StyledExperienceSection = styled.section`
  max-width: 900px;

  .experience-list {
    display: grid;
    gap: 28px;
  }

  article {
    padding: 24px 28px;
    border: 1px solid var(--lightest-navy);
    border-radius: var(--border-radius);
    background-color: var(--light-navy);

    @media (max-width: 480px) {
      padding: 20px;
    }
  }

  h3 {
    margin: 0;
    color: var(--lightest-slate);
    font-size: var(--fz-xxl);
    font-weight: 500;

    a {
      color: var(--green);
    }
  }

  .experience-meta {
    margin: 8px 0 18px;
    color: var(--light-slate);
    font-family: var(--font-mono);
    font-size: var(--fz-xs);
  }

  .experience-skills {
    margin: 18px 0 0;
    color: var(--slate);
    font-family: var(--font-mono);
    font-size: var(--fz-xs);
    line-height: 1.8;

    strong {
      color: var(--light-slate);
      font-weight: 400;
    }
  }

  ul {
    ${({ theme }) => theme.mixins.fancyList};
    margin-top: 0;
  }
`;

const Experience = () => {
  const data = useStaticQuery(graphql`
    query {
      jobs: allMarkdownRemark(
        filter: { fileAbsolutePath: { regex: "/content/jobs/" } }
        sort: { fields: [frontmatter___date], order: DESC }
      ) {
        edges {
          node {
            frontmatter {
              title
              company
              location
              range
              url
              skills
              researchAreas
            }
            html
          }
        }
      }
    }
  `);

  const revealContainer = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    sr.reveal(revealContainer.current, srConfig());
  }, []);

  return (
    <StyledExperienceSection id="jobs" ref={revealContainer}>
      <h2 className="numbered-heading">Experience</h2>
      <div className="experience-list">
        {data.jobs.edges.map(({ node }, index) => {
          const { title, company, location, range, url, skills, researchAreas } = node.frontmatter;
          const metadata = [location, range].filter(Boolean).join(' · ');
          const skillList = skills || researchAreas;

          return (
            <article key={`${company}-${title}-${index}`}>
              <h3>
                {title} ·{' '}
                {url ? (
                  <a href={url} target="_blank" rel="noreferrer">
                    {company}
                  </a>
                ) : (
                  company
                )}
              </h3>
              {metadata && <p className="experience-meta">{metadata}</p>}
              <div dangerouslySetInnerHTML={{ __html: node.html }} />
              {skillList && skillList.length > 0 && (
                <p className="experience-skills">
                  <strong>{researchAreas ? 'Research areas being explored: ' : 'Skills: '}</strong>
                  {skillList.join(' · ')}
                </p>
              )}
            </article>
          );
        })}
      </div>
    </StyledExperienceSection>
  );
};

export default Experience;
