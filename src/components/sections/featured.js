import React, { useEffect, useRef } from 'react';
import { useStaticQuery, graphql } from 'gatsby';
import styled from 'styled-components';
import sr from '@utils/sr';
import { srConfig } from '@config';
import { Icon } from '@components/icons';
import { usePrefersReducedMotion } from '@hooks';

const StyledProjectsList = styled.ul`
  ${({ theme }) => theme.mixins.resetList};
`;

const StyledProject = styled.li`
  &:not(:last-child) {
    padding-bottom: 48px;
    margin-bottom: 48px;
    border-bottom: 1px solid var(--lightest-navy);
  }

  .project-overline {
    margin: 0 0 8px;
    color: var(--green);
    font-family: var(--font-mono);
    font-size: var(--fz-xs);
  }

  .project-title {
    margin: 0 0 8px;
    color: var(--lightest-slate);
    font-size: clamp(24px, 3vw, 30px);
  }

  .project-meta {
    margin: 0 0 14px;
    color: var(--slate);
    font-family: var(--font-mono);
    font-size: var(--fz-xs);
  }

  .project-summary {
    max-width: 900px;
    margin: 0 0 14px;
    color: var(--light-slate);
  }

  .project-contributions ul {
    ${({ theme }) => theme.mixins.fancyList};
    margin: 0 0 16px;

    li {
      margin-bottom: 8px;
    }
  }

  .project-tech-label {
    margin: 16px 0 4px;
    color: var(--slate);
    font-family: var(--font-mono);
    font-size: var(--fz-xxs);
  }

  .project-tech-list {
    margin: 0;
    color: var(--light-slate);
    font-family: var(--font-mono);
    font-size: var(--fz-xs);
    line-height: 1.8;
  }

  .project-links {
    display: flex;
    gap: 8px;
    margin-top: 12px;

    a {
      display: inline-flex;
      align-items: center;
      color: var(--light-slate);

      svg {
        width: 20px;
        height: 20px;
      }
    }
  }

  @media (max-width: 768px) {
    &:not(:last-child) {
      padding-bottom: 36px;
      margin-bottom: 36px;
    }
  }
`;

const Featured = () => {
  const data = useStaticQuery(graphql`
    {
      featured: allMarkdownRemark(
        filter: {
          fileAbsolutePath: { regex: "/content/featured/" }
          frontmatter: { showOnHome: { eq: true } }
        }
        sort: { fields: [frontmatter___displayOrder], order: ASC }
      ) {
        edges {
          node {
            frontmatter {
              title
              category
              organization
              role
              range
              status
              summary
              techLabel
              tech
              github
              external
            }
            html
          }
        }
      }
    }
  `);

  const featuredProjects = data.featured.edges.filter(({ node }) => node);
  const revealTitle = useRef(null);
  const revealProjects = useRef([]);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    sr.reveal(revealTitle.current, srConfig());
    revealProjects.current.forEach((ref, i) => sr.reveal(ref, srConfig(i * 100)));
  }, []);

  return (
    <section id="featured">
      <h2 className="numbered-heading" ref={revealTitle}>
        Featured Work
      </h2>
      <p>Selected engineering and research projects.</p>

      <StyledProjectsList>
        {featuredProjects.map(({ node }, i) => {
          const { frontmatter, html } = node;
          const {
            category,
            title,
            organization,
            role,
            range,
            status,
            summary,
            techLabel,
            tech,
            github,
            external,
          } = frontmatter;
          const metadata = [organization, role, range, status].filter(Boolean).join(' · ');

          return (
            <StyledProject key={title} ref={el => (revealProjects.current[i] = el)}>
              <p className="project-overline">{category}</p>
              <h3 className="project-title">{title}</h3>
              {metadata && <p className="project-meta">{metadata}</p>}
              <p className="project-summary">{summary}</p>
              <div className="project-contributions" dangerouslySetInnerHTML={{ __html: html }} />

              {tech && tech.length > 0 && (
                <>
                  <p className="project-tech-label">
                    {techLabel || 'Technologies and technical skills'}
                  </p>
                  <p className="project-tech-list">{tech.join(' · ')}</p>
                </>
              )}

              {(github || external) && (
                <div className="project-links">
                  {github && (
                    <a
                      href={github}
                      aria-label={`${title} GitHub`}
                      target="_blank"
                      rel="noreferrer">
                      <Icon name="GitHub" />
                    </a>
                  )}
                  {external && (
                    <a
                      href={external}
                      aria-label={`${title} external link`}
                      target="_blank"
                      rel="noreferrer">
                      <Icon name="External" />
                    </a>
                  )}
                </div>
              )}
            </StyledProject>
          );
        })}
      </StyledProjectsList>
    </section>
  );
};

export default Featured;
