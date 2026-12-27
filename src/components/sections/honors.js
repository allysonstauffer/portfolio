import React from 'react';
import styled from 'styled-components';

const StyledHonorsSection = styled.section`
  max-width: 900px;

  .honors-list {
    ${({ theme }) => theme.mixins.fancyList};
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px 40px;
    margin-top: 24px;
    padding-left: 18px;

    @media (max-width: 600px) {
      grid-template-columns: 1fr;
      gap: 16px;
    }
  }

  strong {
    display: block;
    color: var(--lightest-slate);
    font-weight: 500;
  }

  span {
    display: block;
    margin-top: 3px;
    color: var(--light-slate);
    font-size: var(--fz-md);
  }
`;

const honors = [
  {
    title: 'Dean’s List — 5× Recipient',
    detail: 'Cal Poly College of Engineering · Academic achievement across five academic terms.',
  },
  {
    title: 'Social Science Department Medallion',
    detail:
      'College Park High School · 2024 · Sole recipient from a graduating class of 450+ students for excellence in history and social sciences.',
  },
  {
    title: 'Academic Recognition',
    detail: 'College Park High School · Graduated in the top 3% of the class with a 4.49 GPA.',
  },
  {
    title: 'California State Seal of Biliteracy — French',
    detail: 'Recognized for French proficiency after five years of language study.',
  },
  {
    title: 'Choir Medallion',
    detail:
      'Sole recipient among 24 senior choir students for excellence in singing and music theory.',
  },
  {
    title: 'AP Scholar — 2023',
    detail: 'Recognized by the College Board for performance on Advanced Placement examinations.',
  },
  {
    title: 'Girls Who Code — Early Computing Programs, 2022–2023',
    detail:
      'Completed Summer Immersion and Self-Paced programs in programming, cybersecurity, cryptography, and data science, building projects with HTML, CSS, JavaScript, and Python.',
  },
  {
    title: 'Chamber Singers MVP Award — 2024',
    detail:
      'Sole MVP recipient among 30+ students in the high school honors ensemble during senior year; also served as soprano section leader.',
  },
  {
    title: 'Choir President — College Park High School',
    detail:
      'Led weekly officer meetings, coordinated events, delegated responsibilities, and assisted with rehearsals and warm-ups.',
  },
  {
    title: 'Director’s Award — 2024',
    detail: 'Recognized for four years of dedication to choral music.',
  },
  {
    title: 'MDUSD Creative Arts Honor Roll — 2024',
    detail: 'Completed four consecutive years of choir while maintaining a 4.0 GPA in vocal music.',
  },
  {
    title: 'Girl Scout Bronze Award — 2017',
    detail:
      'Completed a collaborative community Take Action project with more than 20 hours of planning and service.',
  },
];

const Honors = () => (
  <StyledHonorsSection id="honors">
    <h2 className="numbered-heading">Honors &amp; Leadership</h2>
    <p>
      Recognition and leadership experiences that shaped how I approach learning, teamwork, and
      communication.
    </p>
    <ul className="honors-list">
      {honors.map(({ title, detail }) => (
        <li key={title}>
          <strong>{title}</strong>
          <span>{detail}</span>
        </li>
      ))}
    </ul>
  </StyledHonorsSection>
);

export default Honors;
