import React from 'react';
import projects from "./projects";

const skills = [
  'JavaScript (ES6+)',
  'React',
  'Node.js',
  'Express',
  'MongoDB',
  'REST APIs',
  'Git & GitHub',
  'HTML & CSS',
  'Tailwind CSS',
  'JWT Auth',
]

export default function App() {
  return (
    <>
      <nav className="nav">
        <div className="nav-inner">
          <a href="#top" className="logo">
            &gt;_ <span>Sana Fatima</span>
          </a>
          <ul className="nav-links">
            <li><a href="#projects">Projects</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <a href="/cv.pdf" download className="btn btn-primary nav-cta">
            Download CV
          </a>
        </div>
      </nav>

      <main id="top" className="container">
        {/* HERO */}
        <section style={{ borderTop: 'none' }} className="hero">
          <div>
            <p className="eyebrow">$ whoami</p>
            <h1 className="hero-title">
              Sana Fatima<br />
              <span className="highlight">MERN Stack Developer.</span>
            </h1>
            <p className="hero-sub">
              I build fast, reliable web applications with MongoDB, Express, React, and Node.js —
              from database schema to pixel-perfect UI.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">View Projects</a>
              <a href="/cv.pdf" download className="btn btn-ghost">Download CV</a>
              <a href="#contact" className="btn btn-ghost">Get in Touch</a>
            </div>
          </div>

          <div className="terminal">
            <div className="terminal-bar">
              <span className="terminal-dot" />
              <span className="terminal-dot" />
              <span className="terminal-dot" />
              <span className="terminal-title">about-me.js</span>
            </div>
            <div className="terminal-body">
              <p className="line"><span className="comment">// currently open to work</span></p>
              <p className="line">
                <span className="key">const</span> developer = {'{'}
              </p>
              <p className="line">&nbsp;&nbsp;name: <span className="str">'Sana Fatima'</span>,</p>
              <p className="line">&nbsp;&nbsp;role: <span className="str">'MERN Stack Developer'</span>,</p>
              <p className="line">&nbsp;&nbsp;stack: [<span className="str">'MongoDB'</span>, <span className="str">'Express'</span>, <span className="str">'React'</span>, <span className="str">'Node'</span>],</p>
              <p className="line">&nbsp;&nbsp;basedIn: <span className="str">'Pakistan'</span>,</p>
              <p className="line">&nbsp;&nbsp;openToWork: <span className="key">true</span>,</p>
              <p className="line">{'}'};</p>
              <p className="line"><span className="cursor" /></p>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects">
          <div className="section-head">
            <p className="eyebrow">$ ls ./projects</p>
            <h2 className="section-title">Things I've built</h2>
          </div>

          <div className="project-grid">
            {projects.map((p) => (
              <article className="project-card" key={p.name}>
                <div className="project-top">
                  <h3 className="project-name">{p.name}</h3>
                  <div className="project-links">
                    <a className="icon-link" href={p.code} target="_blank" rel="noreferrer" aria-label={`${p.name} source code`}>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z" />
                      </svg>
                    </a>
                    <a className="icon-link" href={p.live} target="_blank" rel="noreferrer" aria-label={`${p.name} live demo`}>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
                        <path d="M6 2H2v12h12v-4M9 2h5v5M14 2L7 9" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  </div>
                </div>
                <p className="project-desc">{p.desc}</p>
                <div className="tag-row">
                  {p.tags.map((t) => (
                    <span className="tag" key={t}>{t}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills">
          <div className="section-head">
            <p className="eyebrow">$ cat skills.json</p>
            <h2 className="section-title">Tools & technologies</h2>
          </div>
          <div className="skills-row">
            {skills.map((s) => (
              <span className="skill-pill" key={s}>{s}</span>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact">
          <div className="section-head">
            <p className="eyebrow">$ contact --me</p>
            <h2 className="section-title">Let's work together</h2>
          </div>

          <div className="contact-grid">
            <div>
              <p className="contact-text">
                I'm currently looking for MERN stack developer roles. Feel free to reach out —
                I usually reply within a day.
              </p>
              <a href="/cv.pdf" download className="btn btn-primary">Download CV</a>
            </div>

            <ul className="contact-list">
              <li>
                <a className="contact-item" href="mailto:youremail@example.com">
                  <div>
                    <span className="contact-label">Email</span>
                    <span className="contact-value">fsana061@gmail.com</span>
                  </div>
                </a>
              </li>
              <li>
                <a className="contact-item" href="https://github.com/fsanagithub" target="_blank" rel="noreferrer">
                  <div>
                    <span className="contact-label">GitHub</span>
                    <span className="contact-value">github.com/fsanagithub</span>
                  </div>
                </a>
              </li>
              <li>
                <a className="contact-item" href="https:linkedin.com/in/sanafatimaansari247" target="_blank" rel="noreferrer">
                  <div>
                    <span className="contact-label">LinkedIn</span>
                    <span className="contact-value">linkedin.com/in/sanafatimaansari247</span>
                  </div>
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} Sana Fatima</span>
          <span></span>
        </div>
      </footer>
    </>
  )
}
