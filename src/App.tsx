import { useRef } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  Mail,
  MapPin,
} from 'lucide-react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from 'motion/react'
import './App.css'

const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Case study', href: '#case-study' },
  { label: 'Education', href: '#education' },
  { label: 'Approach', href: '#product-thinking' },
  { label: 'Contact', href: '#contact' },
]

const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
}

function App() {
  const heroRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 90])

  return (
    <motion.main
      className="portfolio"
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
    >
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Thrailokya Siri, home">
          TS<span>.</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          {navigation.map((item, index) => (
            <a href={item.href} key={item.label}>
              <span className="nav-index">0{index + 1}</span>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-note" href="#contact">
          Open to conversations <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" id="home" ref={heroRef}>
        <div className="hero-grain" aria-hidden="true" />
        <div className="hero-topline">
          <span>Independent mind. Intentional products.</span>
          <span>17° 26' N &nbsp; 78° 26' E</span>
        </div>

        <motion.div
          className="hero-portrait"
          style={{ y: reduceMotion ? 0 : portraitY }}
          aria-hidden="true"
        >
          <img
            src="/images/Img_4147.jpg"
            alt=""
            fetchPriority="high"
          />
          <div className="portrait-wash" />
          <span className="portrait-caption">A point of view, in progress.</span>
        </motion.div>

        <div className="hero-copy">
          <motion.p
            className="eyebrow hero-eyebrow"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Product management &nbsp; / &nbsp; 2026
          </motion.p>
          <div className="hero-title" aria-label="Thrailokya Siri">
            <motion.span
              className="hero-title-line"
              initial={reduceMotion ? false : { opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.9, ease: 'easeOut' }}
            >
              THRAILOKYA
            </motion.span>
            <motion.span
              className="hero-title-line hero-title-second"
              initial={reduceMotion ? false : { opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.9, ease: 'easeOut' }}
            >
              SIRI<span className="title-period">.</span>
            </motion.span>
          </div>
          <motion.div
            className="hero-bottom"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.72, duration: 0.7 }}
          >
            <p className="hero-disciplines">
              Product thinking <span>/</span> Technology <span>/</span> Human
              problems
            </p>
            <p className="hero-intro">
              I explore the intersection of human problems, technology and
              thoughtful product decisions.
            </p>
          </motion.div>
        </div>

        <motion.aside
          className="identity-card"
          aria-label="About Thrailokya Siri"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
        >
          <div className="identity-card-top">
            <Asterisk size={18} strokeWidth={1.3} aria-hidden="true" />
            <span>Personal folio &nbsp; / &nbsp; 01—26</span>
          </div>
          <p className="identity-name">Thrailokya Siri</p>
          <p className="identity-role">Aspiring Product Manager</p>
          <div className="identity-location">
            <MapPin size={13} strokeWidth={1.5} aria-hidden="true" />
            Hyderabad, India
          </div>
        </motion.aside>

        <a className="hero-scroll" href="#work">
          <span>Scroll to explore</span>
          <ArrowDown size={15} strokeWidth={1.5} aria-hidden="true" />
        </a>
        <span className="hero-side-note" aria-hidden="true">
          Curiosity, with direction.
        </span>
      </section>

      <section className="work-section section-pad" id="work">
        <motion.div
          className="section-heading"
          variants={rise}
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div>
            <p className="eyebrow section-kicker">Featured product &nbsp; / &nbsp; 01</p>
            <h2>
              Better streets
              <br />
              <span>start with a signal.</span>
            </h2>
          </div>
          <p className="section-aside">
            A civic reporting concept exploring a clearer path from noticing a
            local issue to following its progress.
          </p>
        </motion.div>

        <motion.article
          className="project-preview"
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={rise}
        >
          <div className="project-art">
            <img
              src="https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1800&q=85"
              alt="Aerial view across a dense city neighborhood"
              loading="lazy"
            />
            <div className="project-art-overlay" />
            <div className="project-art-label">
              <span className="live-dot" />
              Product concept &nbsp;·&nbsp; Civic technology
            </div>
            <div className="report-card" aria-hidden="true">
              <div className="report-card-top">
                <span>COMMUNITY REPORT</span>
                <span className="report-status">CONCEPT</span>
              </div>
              <div className="report-map">
                <div className="map-street map-street-one" />
                <div className="map-street map-street-two" />
                <div className="map-street map-street-three" />
                <div className="map-pin">
                  <MapPin size={19} fill="currentColor" />
                </div>
              </div>
              <p className="report-title">Make a local issue visible.</p>
              <div className="report-card-footer">
                <span>Location-aware reporting</span>
                <ArrowUpRight size={14} />
              </div>
            </div>
            <span className="project-art-index">01 &nbsp; / &nbsp; 01</span>
          </div>
          <div className="project-caption">
            <div className="project-caption-main">
              <p className="eyebrow">Featured case study &nbsp; · &nbsp; Civic technology</p>
              <h3>Public Issue Reporting App</h3>
              <p className="project-description">
                A concept for reporting garbage, water leaks, potholes and
                broken streetlights—and making each report easier to follow.
              </p>
            </div>
            <a className="project-link" href="#case-study">
              View Case Study <ArrowUpRight size={17} strokeWidth={1.6} />
            </a>
          </div>
        </motion.article>
      </section>

      <section className="case-study-section" id="case-study" aria-labelledby="case-study-title">
        <div className="case-study-mark" aria-hidden="true">
          <span>01</span>
        </div>
        <motion.div
          className="case-study-content"
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={rise}
        >
          <p className="eyebrow">Featured case study &nbsp; / &nbsp; Product thinking</p>
          <h2 id="case-study-title">
            Public Issue
            <br />
            <em>Reporting App.</em>
          </h2>
          <p className="case-study-description">
            Citizens can find it difficult to report everyday civic issues and
            know what happens next. This concept brings reporting and progress
            tracking into one clearer experience.
          </p>
          <div className="case-study-details">
            <div className="case-study-detail">
              <p className="case-study-detail-label">The problem</p>
              <p>Garbage accumulation, water leakage, potholes and broken streetlights can be hard to report and track through resolution.</p>
            </div>
            <div className="case-study-detail">
              <p className="case-study-detail-label">Existing product features</p>
              <ul>
                <li>Citizen and admin login</li>
                <li>Photo-based issue reports with location and category</li>
                <li>Complaint status tracking</li>
                <li>Admin dashboard and notifications</li>
              </ul>
            </div>
            <div className="case-study-detail case-study-detail-proposed">
              <p className="case-study-detail-label">Proposed improvements <span>Exploration, not implemented</span></p>
              <ul>
                <li>AI-assisted complaint prioritisation</li>
                <li>Smarter complaint categorisation</li>
                <li>A dedicated field-worker interface</li>
                <li>Multilingual support</li>
              </ul>
            </div>
          </div>
          <a className="text-link case-study-cta" href="#product-thinking">
            Explore my product thinking
            <ArrowRight size={16} strokeWidth={1.5} />
          </a>
        </motion.div>
        <span className="case-study-index" aria-hidden="true">
          PUBLIC ISSUE REPORTING APP &nbsp; / &nbsp; 01
        </span>
      </section>

      <section className="about-section section-pad" id="about">
        <motion.div
          className="about-visual"
          initial={reduceMotion ? false : { opacity: 0, x: -36 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        >
          <div className="about-image">
            <img
              src="/images/Img_4147.jpg"
              alt="Thrailokya Siri"
              loading="lazy"
            />
          </div>
          <div className="about-stamp">
            <Asterisk size={24} strokeWidth={1} aria-hidden="true" />
            <span>Stay<br />curious</span>
          </div>
          <span className="about-image-caption">Student · Builder of ideas</span>
        </motion.div>

        <motion.div
          className="about-copy"
          variants={rise}
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <p className="eyebrow">A little about me &nbsp; / &nbsp; 02</p>
          <h2>
            Understanding people.
            <br />
            <em>Building what matters.</em>
          </h2>
          <p className="about-description">
            I’m a third-year B.Tech CSE student at GRIET, Hyderabad, with a
            growing interest in technology, business and solving real-world
            problems. As an aspiring Product Manager, I want to turn careful
            listening and clear thinking into useful, thoughtful products.
          </p>

          <p className="about-focus">
            My focus is simple: understand users, identify the real problem,
            shape an idea and communicate why it is worth building.
          </p>

          <div className="strength-block" aria-label="My strengths">
            <p className="strength-label">What I bring</p>
            <div className="strength-list">
              <span><b>01</b> Communication</span>
              <span><b>02</b> Problem-solving</span>
              <span><b>03</b> Presenting ideas</span>
              <span><b>04</b> Collaboration</span>
              <span><b>05</b> Leadership</span>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="education-section section-pad" id="education">
        <motion.div
          className="education-heading"
          variants={rise}
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <p className="eyebrow">The learning journey &nbsp; / &nbsp; 03</p>
          <h2>
            Education
            <br />
            <em>so far.</em>
          </h2>
        </motion.div>

        <ol className="education-timeline">
          <motion.li
            className="education-entry"
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, delay: 0.05, ease: 'easeOut' }}
          >
            <span className="education-marker" aria-hidden="true">01</span>
            <div className="education-entry-copy">
              <h3>St. Joseph&apos;s Public School</h3>
              <p className="education-location">King Koti, Hyderabad</p>
              <p className="education-detail">Studied up to Grade 8.</p>
            </div>
          </motion.li>
          <motion.li
            className="education-entry"
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, delay: 0.12, ease: 'easeOut' }}
          >
            <span className="education-marker" aria-hidden="true">02</span>
            <div className="education-entry-copy">
              <h3>FIITJEE World School</h3>
              <p className="education-location">Narayanaguda, Hyderabad</p>
            </div>
          </motion.li>
          <motion.li
            className="education-entry"
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, delay: 0.19, ease: 'easeOut' }}
          >
            <span className="education-marker" aria-hidden="true">03</span>
            <div className="education-entry-copy">
              <h3>Narayana Junior College</h3>
              <p className="education-detail">Intermediate education.</p>
            </div>
          </motion.li>
          <motion.li
            className="education-entry"
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, delay: 0.26, ease: 'easeOut' }}
          >
            <span className="education-marker" aria-hidden="true">04</span>
            <div className="education-entry-copy">
              <h3>Gokaraju Rangaraju Institute of Engineering and Technology (GRIET)</h3>
              <p className="education-location">Hyderabad</p>
              <p className="education-detail">B.Tech in Computer Science and Engineering</p>
              <p className="education-expected">Expected graduation: 2028</p>
            </div>
          </motion.li>
        </ol>
      </section>

      <section className="product-thinking-section section-pad" id="product-thinking">
        <motion.div
          className="product-thinking-heading"
          variants={rise}
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <p className="eyebrow">My approach &nbsp; / &nbsp; 04</p>
          <h2>
            How I Think
            <br />
            <em>About Products</em>
          </h2>
          <p className="product-thinking-intro">
            A simple way I approach product ideas: start with people, make
            thoughtful choices, and keep learning.
          </p>
        </motion.div>

        <div className="product-thinking-grid">
          {[
            {
              number: '01',
              title: 'Understand the Problem',
              description: 'Identify the real problem users are facing.',
            },
            {
              number: '02',
              title: 'Explore Solutions',
              description: 'Think through possible solutions based on user needs.',
            },
            {
              number: '03',
              title: 'Prioritise Features',
              description: 'Decide what to build first based on impact and urgency.',
            },
            {
              number: '04',
              title: 'Improve Continuously',
              description: 'Evaluate feedback and look for ways to improve the product.',
            },
          ].map((step, index) => (
            <motion.article
              className="product-thinking-card"
              key={step.number}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.65,
                delay: index * 0.08,
                ease: 'easeOut',
              }}
            >
              <span className="product-thinking-number">{step.number}</span>
              <div className="product-thinking-card-copy">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              <span className="product-thinking-rule" aria-hidden="true" />
            </motion.article>
          ))}
        </div>
        <p className="product-thinking-note">
          A personal approach to product thinking — not a record of professional work.
        </p>
      </section>

      <footer className="contact-section" id="contact">
        <div className="footer-topline">
          <span>Good things start with a conversation.</span>
          <span>Based in Hyderabad, India</span>
        </div>
        <motion.div
          className="footer-main"
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          variants={rise}
        >
          <p className="eyebrow">Let&apos;s connect</p>
          <h2>
            Have an interesting
            <br />
            <em>problem to solve?</em>
            <br />
            Let&apos;s talk.
          </h2>
          <p className="contact-description">
            I&apos;m open to Product Management internships, learning
            opportunities and conversations about technology and business.
          </p>
          <a className="contact-cta" href="mailto:thrailokyasiri@gmail.com">
            <Mail size={18} strokeWidth={1.6} aria-hidden="true" />
            Email me
            <ArrowUpRight size={19} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </motion.div>
        <div className="contact-details" aria-label="Contact details">
          <a className="contact-detail" href="mailto:thrailokyasiri@gmail.com">
            <Mail size={17} strokeWidth={1.6} aria-hidden="true" />
            <span>thrailokyasiri@gmail.com</span>
          </a>
          <a
            className="contact-detail"
            href="https://www.linkedin.com/in/thrailokya-siri-226195327/"
            target="_blank"
            rel="noreferrer"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z"
              />
            </svg>
            <span>Connect on LinkedIn</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
        <div className="footer-bottom">
          <a className="footer-wordmark" href="#home">
            TS<span>.</span>
          </a>
          <p>Product thinking, in progress.</p>
          <div className="footer-links">
            <a href="https://www.linkedin.com/in/thrailokya-siri-226195327/" target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={13} />
            </a>
            <a href="mailto:thrailokyasiri@gmail.com">
              Email <ArrowUpRight size={13} />
            </a>
          </div>
          <span className="copyright">© 2026 Thrailokya Siri</span>
        </div>
      </footer>
    </motion.main>
  )
}

export default App
