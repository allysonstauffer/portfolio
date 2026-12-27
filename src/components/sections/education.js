import React from 'react';
import styled from 'styled-components';

const StyledEducationSection = styled.section`
  max-width: 900px;

  .education-entry + .education-entry {
    margin-top: 42px;
  }

  .education-entry h3 {
    margin-bottom: 4px;
    color: var(--lightest-slate);
    font-size: var(--fz-xxl);
  }

  .education-entry h4 {
    margin: 24px 0 10px;
    color: var(--light-slate);
    font-size: var(--fz-lg);
  }

  .education-meta {
    margin: 0;
    color: var(--green);
    font-family: var(--font-mono);
    font-size: var(--fz-sm);
  }

  .education-meta + p {
    margin-top: 8px;
  }

  .coursework {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px 32px;

    @media (max-width: 600px) {
      grid-template-columns: 1fr;
      gap: 0;
    }
  }

  ul {
    ${({ theme }) => theme.mixins.fancyList};
    margin-top: 8px;
  }
`;

const Education = () => (
  <StyledEducationSection id="education">
    <h2 className="numbered-heading">Education</h2>

    <div className="education-entry">
      <h3>California Polytechnic State University, San Luis Obispo</h3>
      <p className="education-meta">Bachelor of Science in Computer Science · GPA: 3.7</p>
      <p>Expected graduation: May 2028</p>

      <h4>Relevant coursework</h4>
      <div className="coursework">
        <div>
          <strong>Software &amp; Systems</strong>
          <ul>
            <li>Software Engineering (CSC 3100)</li>
            <li>Data Structures (CSC 202)</li>
            <li>Object-Oriented Programming &amp; Design (CSC 203)</li>
            <li>Systems Programming (CSC 357)</li>
          </ul>
        </div>
        <div>
          <strong>Data, Security &amp; Databases</strong>
          <ul>
            <li>Computer Security (CSC 3201)</li>
            <li>Data Science (DATA 3301)</li>
            <li>Database Management Systems (CSC 3665)</li>
            <li>Enterprise Analytics (IME 212)</li>
          </ul>
        </div>
        <div>
          <strong>Algorithms &amp; Mathematics</strong>
          <ul>
            <li>Discrete Structures (CSC 248)</li>
            <li>Design &amp; Analysis of Algorithms (CSC 349)</li>
            <li>Linear Analysis (MATH 244)</li>
            <li>Statistical Methods for Engineers (STAT 312)</li>
          </ul>
        </div>
      </div>

      <h4>Activities</h4>
      <ul>
        <li>Computing &amp; Technology: CS+AI; Women Involved in Software &amp; Hardware</li>
        <li>
          Campus &amp; Community: Systems Optimization Club; Country Line Dancing Club; Cal Poly
          Choirs; CRU Cal Poly
        </li>
      </ul>
    </div>

    <div className="education-entry">
      <h3>University of California, Davis · COSMOS Cluster 1</h3>
      <p className="education-meta">
        Quantum Mechanics &amp; Applications to Nanotechnology · Summer 2023
      </p>
      <p>
        Selected for an intensive computational physics and nanotechnology program, applying C
        programming to quantum simulations and gaining hands-on experience with experimental
        electronics and scanning tunneling microscopy.
      </p>
      <h4>Coursework</h4>
      <ul>
        <li>Computations of Quantum Phenomena</li>
        <li>Quantum Physics Experiments &amp; Applications to Nanotechnology</li>
      </ul>
    </div>
  </StyledEducationSection>
);

export default Education;
