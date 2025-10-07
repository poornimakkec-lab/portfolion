import Head from 'next/head'
import Link from 'next/link'

export default function Home() {
  return (
    <>
      <Head>
        <title>Poornima | Web Developer</title>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap');

          :root {
              --primary-color: #99a149;
              --secondary-color: #708325;
              --text-color: #3a1e0f;
              --bg-color: linear-gradient(135deg, #27b4a1, #0d5493);
              --card-bg-color: rgba(255, 255, 255, 0.85);
          }

          * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
          }

          body {
              font-family: 'Poppins', sans-serif;
              background: var(--bg-color);
              color: var(--text-color);
              line-height: 1.6;
              scroll-behavior: smooth;
              min-height: 100vh;
          }

          .container {
              max-width: 1100px;
              margin: 0 auto;
              padding: 0 2rem;
          }

          /* Navigation Bar */
          .navbar {
              display: flex;
              justify-content: space-between;
              align-items: center;
              padding: 1rem 2rem;
              position: fixed;
              top: 0;
              width: 100%;
              z-index: 1000;
              background-color: rgba(255, 255, 255, 0.8);
              backdrop-filter: blur(10px);
          }

          .navbar .logo {
              font-size: 1.5rem;
              font-weight: 700;
              color: var(--primary-color);
          }

          .nav-links {
              display: flex;
              list-style: none;
          }

          .nav-links li {
              margin-left: 2rem;
          }

          .nav-links a {
              color: var(--text-color);
              text-decoration: none;
              font-weight: 600;
              transition: color 0.3s ease;
          }

          .nav-links a:hover {
              color: var(--primary-color);
          }

          /* Hero Section */
          .hero-section {
              height: 100vh;
              display: flex;
              justify-content: center;
              align-items: center;
              text-align: center;
              background: inherit;
              padding-top: 4rem;
          }

          .hero-content h1 {
              font-size: 4rem;
              margin-bottom: 0.5rem;
              color: var(--text-color);
          }

          .hero-content p {
              font-size: 1.5rem;
              margin-bottom: 2rem;
              color: var(--text-color);
          }

          .cta-button {
              display: inline-block;
              padding: 0.8rem 2rem;
              background-color: var(--primary-color);
              color: #fff;
              text-decoration: none;
              border-radius: 50px;
              transition: background-color 0.3s ease;
              cursor: pointer;
              font-weight: 600;
          }

          .cta-button:hover {
              background-color: var(--secondary-color);
          }

          /* Section Styling */
          section {
              padding: 5rem 0;
              background-color: transparent;
          }

          .section-title {
              text-align: center;
              font-size: 2.5rem;
              margin-bottom: 3rem;
              color: var(--primary-color);
          }

          /* About Section */
          .about-content {
              max-width: 800px;
              margin: 0 auto;
              text-align: center;
              color: var(--text-color);
          }

          /* Skills Section */
          .skills-grid {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
              gap: 2rem;
          }

          .skill-category {
              background-color: var(--card-bg-color);
              padding: 2rem;
              border-radius: 8px;
              box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          }

          .skill-category h3 {
              color: var(--primary-color);
              margin-bottom: 1rem;
          }

          .skill-category ul {
              list-style: none;
              color: var(--text-color);
          }

          .skill-category li {
              padding: 0.5rem 0;
          }

          /* Projects Section */
          .projects-grid {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
              gap: 2rem;
          }

          .project-card {
              background-color: var(--card-bg-color);
              border-radius: 8px;
              overflow: hidden;
              transition: transform 0.3s ease;
              box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          }

          .project-card:hover {
              transform: translateY(-10px);
          }

          .project-card img {
              width: 100%;
              height: 250px;
              object-fit: cover;
          }

          .project-info {
              padding: 1.5rem;
              color: var(--text-color);
          }

          .project-info h3 {
              color: var(--primary-color);
              margin-bottom: 0.5rem;
          }

          .project-links {
              margin-top: 1rem;
          }

          .project-link {
              color: var(--primary-color);
              text-decoration: none;
              margin-right: 1rem;
              font-weight: 600;
          }

          /* Contact Section */
          .contact-form {
              max-width: 600px;
              margin: 0 auto;
              display: flex;
              flex-direction: column;
              gap: 1rem;
              color: var(--text-color);
          }

          .contact-form input,
          .contact-form textarea {
              padding: 1rem;
              background-color: var(--card-bg-color);
              border: none;
              border-radius: 8px;
              color: var(--text-color);
              font-size: 1rem;
          }

          .contact-form textarea {
              resize: vertical;
          }

          .social-links {
              text-align: center;
              margin-top: 2rem;
          }

          .social-links a {
              color: var(--primary-color);
              font-size: 2rem;
              margin: 0 1rem;
              transition: color 0.3s ease;
          }

          .social-links a:hover {
              color: var(--secondary-color);
          }

          /* Footer */
          .footer {
              text-align: center;
              padding: 2rem;
              background-color: var(--card-bg-color);
              color: var(--text-color);
              box-shadow: 0 -2px 5px rgba(0,0,0,0.1);
          }

          /* Responsive Design */
          @media (max-width: 768px) {
              .navbar {
                  flex-direction: column;
              }

              .nav-links {
                  margin-top: 1rem;
              }

              .nav-links li {
                  margin: 0 0.5rem;
              }

              .hero-content h1 {
                  font-size: 2.5rem;
              }

              .hero-content p {
                  font-size: 1.2rem;
              }
          }
        `}</style>
      </Head>

      <nav className="navbar">
        <div className="logo">my portfolio</div>
        <ul className="nav-links">
          <li><Link href="#about"><a>About</a></Link></li>
          <li><Link href="#skills"><a>Skills</a></Link></li>
          <li><Link href="#projects"><a>Projects</a></Link></li>
          <li><Link href="#contact"><a>Contact</a></Link></li>
        </ul>
      </nav>

      <header id="hero" className="hero-section">
        <div className="hero-content">
          <h1>Hi, I'm Poornima.</h1>
          <p>I build dynamic and user-centric web applications.</p>
          <Link href="#projects"><a className="cta-button">View My Work</a></Link>
        </div>
      </header>

      <section id="about" className="about-section">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-content">
            <p>Hello! I'm a passionate web developer with a knack for creating clean, functional, and efficient code. I enjoy bringing ideas to life on the web, from a single landing page to a full-stack application. I'm a quick learner and thrive in collaborative environments where I can build and learn with a team.</p>
          </div>
        </div>
      </section>

      <section id="skills" className="skills-section">
        <div className="container">
          <h2 className="section-title">Skills</h2>
          <div className="skills-grid">
            <div className="skill-category">
              <h3>Frontend</h3>
              <ul>
                <li>HTML5</li>
                <li>CSS3</li>
                <li>JavaScript </li>
                
                
              </ul>
            </div>
            <div className="skill-category">
              <h3>Backend</h3>
              <ul>
                <li>Node.js</li>
                
                <li>Python</li>
                <li>SQL</li>
              </ul>
            </div>
            <div className="skill-category">
              <h3>Tools</h3>
              <ul>
                <li>Git & GitHub</li>
                <li>VS Code</li>
                
                
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="projects-section">
        <div className="container">
          <h2 className="section-title">Projects</h2>
          <div className="projects-grid">
            <div className="project-card">
              <img src="https://via.placeholder.com/400x250" alt="Project 1 Image" />
              <div className="project-info">
                <h3>E-commerce Store</h3>
                <p>A full-stack e-commerce application featuring user authentication, a shopping cart, and a secure checkout process.</p>
                <div className="project-links">
                  <a href="#" className="project-link">Live Demo</a>
                  <a href="#" className="project-link">GitHub</a>
                </div>
              </div>
            </div>
            <div className="project-card">
              <img src="https://via.placeholder.com/400x250" alt="Project 2 Image" />
              <div className="project-info">
                <h3>Portfolio Template</h3>
                <p>A customizable and responsive portfolio template for developers using modern HTML and CSS practices.</p>
                <div className="project-links">
                  <a href="#" className="project-link">Live Demo</a>
                  <a href="#" className="project-link">GitHub</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <form className="contact-form">
            <input type="text" name="name" placeholder="Your Name" required />
            <input type="email" name="email" placeholder="Your Email" required />
            <textarea name="message" rows="5" placeholder="Your Message" required />
            <button type="submit" className="cta-button">Send Message</button>
          </form>
          <div className="social-links">
            <a href="#" target="_blank" rel="noopener noreferrer"><i className="fab fa-github"></i></a>
            <a href="#" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin"></i></a>
            <a href="#" target="_blank" rel="noopener noreferrer"><i className="fab fa-twitter"></i></a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>&copy; 2025 Poornima. All rights reserved.</p>
      </footer>
    </>
  )
}
