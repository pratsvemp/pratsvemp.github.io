import { Link } from 'react-router-dom';

const About = () => (
  <div className="page-content">
    <div className="page-wrap">
      <div className="about-layout">

        {/* ── Left: Bio text ── */}
        <div>
          <h1>Pratyush Vempati</h1>

          <p>
            I am a third-year undergraduate student at the{' '}
            <a href="https://www.iiit.ac.in/" target="_blank" rel="noopener noreferrer">
              International Institute of Information Technology, Hyderabad
            </a>
            . I am extremely fortunate to be advised for my Honours by{' '}
            <a href="https://suryajith.github.io/" target="_blank" rel="noopener noreferrer">
              Prof. Suryajith Chillara
            </a>
            . I am currently part of the{' '}
            <a href="https://cstar.iiit.ac.in/" target="_blank" rel="noopener noreferrer">
              Center for Security, Theory, Algorithms and Research (CSTAR)
            </a>
            .
          </p>

          <p>
            I am broadly interested in algebraic complexity - specifically, I currently work on proving lower bounds against various algebraic computational models. Within complexity, I am also interested in boolean circuit complexity and pseudorandomness. See my{' '}
            <Link to="/research">research page</Link> for more information about current research. I am also fascinated by various graph theoretical and combinatorial problems - specifically, graph reconstruction and infinite graph theory hold the most interest. If you are interested in similar topics and want to talk, feel free to contact me!
          </p>

          <p>
            In my school years, I <a href="https://ltrc.iiit.ac.in/plo/previous.html" target="_blank" rel="noopener noreferrer"> represented India twice </a> at the <a href="https://ioling.org/" target="_blank" rel="noopener noreferrer"> International Linguistics Olympiad </a> in 2023 and 2024, and won two Bronze medals at the <a href=" https://aplo.asia/results/aplo-2024-results/" target="_blank" rel="noopener noreferrer"> Asia Pacific Linguistics Olympiad </a> in 2023 and 2024.
          </p>
          <hr className="divider" />

          {/* <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            <a href="https://github.com/pratsvemp" target="_blank" rel="noopener noreferrer">GitHub</a>
            {' · '}
            <a href="[cv-link]">CV</a>
          </p> */}
        </div>

        {/* ── Right: Photo ── */}
        <div className="about-photo">
          <img src="/profile.jpg" alt="Pratyush Vempati" />
          <figcaption style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '8px' }}>
            Obligatory outdoorsy picture.
          </figcaption>
        </div>

      </div>
    </div>
  </div>
);

export default About;
