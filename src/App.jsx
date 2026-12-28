import { useEffect, useRef, useState } from 'react'
import evangadiForumImage from './assets/evangadi-forum.png'
import chatGptPlaceholderImage from './assets/chatgpt-project-placeholder.svg'
import netflixPlaceholderImage from './assets/netflix-project-placeholder.svg'
import './App.css'

const navigationLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Resume', href: '#resume' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
]

const skillCategories = [
  {
    mark: 'FE',
    name: 'Frontend',
    description: 'Responsive, user-friendly interfaces for the web.',
    skills: ['React', 'Vite', 'JavaScript (ES6+)', 'Bootstrap', 'Responsive Web Design'],
  },
  {
    mark: 'BE',
    name: 'Backend',
    description: 'Application logic, APIs, and access control.',
    skills: ['Node.js', 'Express.js', 'RESTful APIs', 'Authentication', 'Authorization'],
  },
  {
    mark: 'DB',
    name: 'Database',
    description: 'Structured data and relational database fundamentals.',
    skills: ['MySQL', 'Relational Database Management'],
  },
  {
    mark: 'AI',
    name: 'AI and Integration',
    description: 'Connecting AI capabilities to useful application experiences.',
    skills: ['Artificial Intelligence Integration', 'AI API Integration'],
  },
  {
    mark: 'DX',
    name: 'Development Tools',
    description: 'Tools for collaboration, testing, and everyday development.',
    skills: ['Git', 'GitHub', 'Postman', 'Trello', 'VS Code'],
  },
]

const projects = [
  {
    number: '01',
    mark: 'EF',
    title: 'AI-Powered Evangadi Forum',
    image: evangadiForumImage,
    imageAlt: 'AI-Powered Evangadi Forum dashboard showing the home screen and discussion feed.',
    description:
      'An intelligent full-stack discussion platform where users can ask programming questions, share answers, and benefit from AI-assisted features.',
    technologies: ['React', 'Node.js', 'Express', 'MySQL', 'AI integration'],
    githubUrl: 'https://github.com/Mekdes-Anteneh/-Evangadi-forum',
    demoUrl: 'https://evangadi-forum-bay.vercel.app/',
  },
  {
    number: '02',
    mark: 'AI',
    title: 'ChatGPT Clone',
    image: chatGptPlaceholderImage,
    imageAlt: 'ChatGPT Clone placeholder preview showing a chat interface.',
    description:
      'An AI-powered conversational application inspired by ChatGPT, featuring an interactive chat interface and AI-generated responses.',
    technologies: ['React', 'JavaScript', 'Node.js', 'AI API integration'],
    githubUrl: 'https://github.com/Mekdes-Anteneh/gpt-clone',
    demoUrl: 'https://gpt-clone-lovat.vercel.app/',
  },
  {
    number: '03',
    mark: 'N',
    title: 'Netflix Clone',
    image: netflixPlaceholderImage,
    imageAlt: 'Netflix Clone placeholder preview showing a streaming-style movie browser.',
    description:
      'A responsive movie browsing application inspired by Netflix, featuring movie collections, content discovery, and a modern streaming-style interface.',
    technologies: ['React', 'JavaScript', 'API integration', 'CSS'],
    githubUrl: 'https://github.com/Mekdes-Anteneh/NewNetflix',
    demoUrl: 'https://newnetflix-phi.vercel.app/',
  },
]

const education = [
  {
    mark: 'AI',
    kind: 'Professional training',
    title: 'AI-Powered Full-Stack Application Development',
    institution: 'Evangadi Tech',
    duration: 'Six-month program · Completed',
    description:
      'The program covered responsive frontend development, backend applications and REST APIs, authentication, relational databases, AI integration, and development tools.',
  },
]

const contactChannels = [
  {
    name: 'Email',
    type: 'email',
    detail: 'mekdesanteneh66@gmail.com',
    url: 'mailto:mekdesanteneh66@gmail.com',
  },
  {
    name: 'GitHub',
    type: 'github',
    detail: 'github.com/Mekdes-Anteneh',
    url: 'https://github.com/Mekdes-Anteneh',
    external: true,
  },
  {
    name: 'LinkedIn',
    type: 'linkedin',
    detail: 'linkedin.com/in/Mekdes%20Anteneh',
    url: 'https://www.linkedin.com/in/Mekdes%20Anteneh',
    external: true,
  },
]

function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    if (!isMenuOpen) return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  function closeMenu() {
    setIsMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand__mark" aria-hidden="true">
            MA
          </span>
          <span className="brand__name">Mekdes Anteneh</span>
        </a>

        <button
          className={`menu-toggle${isMenuOpen ? ' menu-toggle--open' : ''}`}
          type="button"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span className="menu-toggle__icon" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>

        <nav
          className={`primary-navigation${isMenuOpen ? ' primary-navigation--open' : ''}`}
          id="primary-navigation"
          aria-label="Primary navigation"
        >
          {navigationLinks.map(({ label, href }) => (
            <a
              className="primary-navigation__link"
              href={href}
              key={href}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function ProfilePortrait() {
  return (
    <figure className="profile-portrait">
      <img
        className="profile-portrait__image"
        src="/images/profile.png"
        alt="Portrait of the portfolio owner"
        fetchPriority="high"
      />
      <figcaption className="profile-portrait__availability">
        <span aria-hidden="true" />
        Open to remote opportunities
      </figcaption>
    </figure>
  )
}

function Hero() {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="container hero-section__layout">
        <div className="hero-copy">
          <p className="eyebrow hero-copy__name">Mekdes Anteneh</p>
          <h1 id="hero-title">
            <span className="hero-copy__title-prefix">AI-Powered Full-Stack</span>
            <span className="hero-copy__title-role">Application Developer</span>
          </h1>
          <p className="hero-copy__intro">
            I build modern, user-friendly web applications by combining
            thoughtful frontend experiences, reliable full-stack foundations,
            and practical AI integrations.
          </p>
          <p className="hero-copy__location">
            <span aria-hidden="true" />
            Based in Ethiopia · Seeking remote opportunities
          </p>
          <div className="hero-actions">
            <a className="button button--primary" href="#projects">
              View Projects
              <span aria-hidden="true">↗</span>
            </a>
            <a className="button button--secondary" href="#contact">
              Contact Me
            </a>
          </div>
        </div>
        <ProfilePortrait />
      </div>
    </section>
  )
}

function SectionHeading({ eyebrow, title, titleId, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={titleId}>{title}</h2>
      {description && <p className="section-heading__description">{description}</p>}
    </div>
  )
}

function About() {
  return (
    <section
      className="about-section section"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="container about-section__layout">
        <div className="about-section__intro">
          <SectionHeading
            eyebrow="About Me"
            title="Building useful applications with thoughtful technology."
            titleId="about-title"
          />
          <div className="about-training">
            <span className="about-training__mark" aria-hidden="true">
              AI
            </span>
            <div>
              <p className="about-training__name">
                AI-Powered Full-Stack Application Development
              </p>
              <p className="about-training__organization">Evangadi Tech</p>
            </div>
          </div>
        </div>
        <div className="about-section__copy">
          <p>
            I am an AI-Powered Full-Stack Application Developer focused on building
            modern, intelligent, and user-friendly web applications. I create
            responsive interfaces with React, Vite, JavaScript, and Bootstrap,
            and develop backend applications with Node.js and Express.
          </p>
          <p>
            My development toolkit also includes designing RESTful APIs,
            implementing authentication and authorization, managing relational
            data with MySQL, and integrating AI capabilities into applications.
            I use Git, GitHub, Postman, Trello, and VS Code throughout my
            workflow.
          </p>
          <p>
            I enjoy solving real-world problems, learning emerging tools, and
            turning ideas into functional digital products.
          </p>
        </div>
      </div>
    </section>
  )
}

function EducationCard({ mark, kind, title, institution, duration, description }) {
  return (
    <article className="education-card">
      <div className="education-card__header">
        <span className="education-card__mark" aria-hidden="true">
          {mark}
        </span>
        <p className="education-card__kind">{kind}</p>
      </div>
      <h3>{title}</h3>
      {institution && <p className="education-card__institution">{institution}</p>}
      {duration && <p className="education-card__duration">{duration}</p>}
      {description && <p className="education-card__description">{description}</p>}
    </article>
  )
}

function Education() {
  return (
    <section
      className="resume-section section"
      id="resume"
      aria-labelledby="resume-title"
    >
      <div className="container">
        <SectionHeading
          eyebrow="Education & Resume"
          title="Learning that connects engineering and software."
          titleId="resume-title"
          description="My academic background and recent full-stack development training."
        />
        <div className="education-grid">
          {education.map((entry) => (
            <EducationCard key={entry.title} {...entry} />
          ))}
        </div>
      </div>
    </section>
  )
}

function CertificateCard() {
  const dialogRef = useRef(null)

  function closeOnBackdrop(event) {
    if (event.target === dialogRef.current) dialogRef.current.close()
  }

  return (
    <>
      <article className="certificate-card">
        <div
          className="certificate-preview"
          role="img"
          aria-label="Evangadi Tech certificate image placeholder"
        >
          <div className="certificate-preview__document" aria-hidden="true">
            <span className="certificate-preview__seal" />
            <span />
            <span />
            <span />
          </div>
          <span className="certificate-preview__label">
            Official certificate image not provided
          </span>
        </div>
        <div className="certificate-card__content">
          <p className="eyebrow">Evangadi Tech</p>
          <h3>AI-Powered Full-Stack Application Development</h3>
          <dl className="certificate-details">
            <div>
              <dt>Issuing organization</dt>
              <dd>Evangadi Tech</dd>
            </div>
            <div>
              <dt>Completion year</dt>
              <dd>Not provided</dd>
            </div>
          </dl>
          <button
            className="button button--secondary certificate-card__button"
            type="button"
            onClick={() => dialogRef.current?.showModal()}
          >
            View Certificate
            <span aria-hidden="true">↗</span>
          </button>
          <p className="certificate-card__note">
            This preview will display the official certificate when its image is
            added. No verification link has been provided.
          </p>
        </div>
      </article>
      <dialog
        className="certificate-dialog"
        ref={dialogRef}
        aria-labelledby="certificate-dialog-title"
        onClick={closeOnBackdrop}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault()
            dialogRef.current?.close()
          }
        }}
        onCancel={(event) => {
          event.preventDefault()
          dialogRef.current?.close()
        }}
      >
        <div className="certificate-dialog__content">
          <div className="certificate-dialog__header">
            <p className="eyebrow">Certificate preview</p>
            <button
              className="certificate-dialog__close"
              type="button"
              aria-label="Close certificate preview"
              onClick={() => dialogRef.current?.close()}
            >
              ×
            </button>
          </div>
          <div
            className="certificate-dialog__placeholder"
            role="img"
            aria-label="Placeholder for the official Evangadi Tech certificate"
          >
            <span aria-hidden="true">ET</span>
            <p>Certificate image not provided</p>
          </div>
          <div className="certificate-dialog__information">
            <h3 id="certificate-dialog-title">
              AI-Powered Full-Stack Application Development
            </h3>
            <p>
              The official certificate image and a verification link can be
              added here when provided.
            </p>
          </div>
        </div>
      </dialog>
    </>
  )
}

function Certificates() {
  return (
    <section
      className="certificates-section section"
      id="certificates"
      aria-labelledby="certificates-title"
    >
      <div className="container">
        <SectionHeading
          eyebrow="Certificates"
          title="Learning recognized."
          titleId="certificates-title"
          description="Professional learning and credentials, presented with verified details only."
        />
        <div className="certificate-grid">
          <CertificateCard />
        </div>
      </div>
    </section>
  )
}

function ContactChannelIcon({ type }) {
  if (type === 'email') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
        <path d="m4.5 7 7.5 6 7.5-6" />
      </svg>
    )
  }

  if (type === 'github') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8 19c-4 1-4-2-5-2m10 4v-3.1a2.7 2.7 0 0 0-.8-2.1c2.6-.3 5.3-1.3 5.3-5.8a4.5 4.5 0 0 0-1.2-3.1 4.2 4.2 0 0 0-.1-3.1s-1-.3-3.2 1.2a11 11 0 0 0-5.8 0C5 3.5 4 3.8 4 3.8a4.2 4.2 0 0 0-.1 3.1 4.5 4.5 0 0 0-1.2 3.1c0 4.5 2.7 5.5 5.3 5.8a2.7 2.7 0 0 0-.8 2.1V21" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
      <path d="M8 10v7m0-10v.1m4 9.9v-4a2 2 0 0 1 4 0v4" />
    </svg>
  )
}

function ContactChannel({ name, type, detail, url, external }) {
  const content = (
    <>
      <span className="contact-channel__icon">
        <ContactChannelIcon type={type} />
      </span>
      <span className="contact-channel__text">
        <span className="contact-channel__name">{name}</span>
        <span className="contact-channel__detail">{detail}</span>
      </span>
    </>
  )

  if (url) {
    return (
      <a
        className="contact-channel contact-channel--link"
        href={url}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
      >
        {content}
      </a>
    )
  }

  return <div className="contact-channel">{content}</div>
}

function validateContactForm(values) {
  const errors = {}
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!values.name.trim()) errors.name = 'Please enter a name.'
  if (!values.email.trim()) {
    errors.email = 'Enter your email address.'
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }
  if (!values.subject.trim()) errors.subject = 'Enter a subject.'
  if (!values.message.trim()) errors.message = 'Enter a message.'

  return errors
}

function ContactForm() {
  const [values, setValues] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)

  function handleChange(event) {
    const { name, value } = event.target
    setValues((currentValues) => ({ ...currentValues, [name]: value }))
    setErrors((currentErrors) => {
      if (!currentErrors[name]) return currentErrors
      const nextErrors = { ...currentErrors }
      delete nextErrors[name]
      return nextErrors
    })
    setStatus(null)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateContactForm(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus({
        type: 'error',
        message: 'Please correct the highlighted fields and try again.',
      })
      const firstInvalidField = Object.keys(nextErrors)[0]
      event.currentTarget
        .querySelector(`[name="${firstInvalidField}"]`)
        ?.focus()
      return
    }

    setStatus({
      type: 'success',
      message:
        'Validation succeeded. Your message has not been sent because contact delivery is not configured.',
    })
  }

  return (
    <form className="contact-form" noValidate onSubmit={handleSubmit}>
      <div className="contact-form__fields">
        <div className="form-field">
          <label htmlFor="contact-name">Name</label>
          <input
            autoComplete="name"
            id="contact-name"
            name="name"
            type="text"
            value={values.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            maxLength={80}
            required
          />
          {errors.name && (
            <span className="form-field__error" id="contact-name-error">
              {errors.name}
            </span>
          )}
        </div>
        <div className="form-field">
          <label htmlFor="contact-email">Email</label>
          <input
            autoComplete="email"
            id="contact-email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            maxLength={254}
            required
          />
          {errors.email && (
            <span className="form-field__error" id="contact-email-error">
              {errors.email}
            </span>
          )}
        </div>
        <div className="form-field form-field--full">
          <label htmlFor="contact-subject">Subject</label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            value={values.subject}
            onChange={handleChange}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={
              errors.subject ? 'contact-subject-error' : undefined
            }
            maxLength={120}
            required
          />
          {errors.subject && (
            <span className="form-field__error" id="contact-subject-error">
              {errors.subject}
            </span>
          )}
        </div>
        <div className="form-field form-field--full">
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            value={values.message}
            onChange={handleChange}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? 'contact-message-error' : undefined
            }
            maxLength={2000}
            required
          />
          {errors.message && (
            <span className="form-field__error" id="contact-message-error">
              {errors.message}
            </span>
          )}
        </div>
      </div>
      <p className="contact-form__notice">
        This form validates your details in this browser only. It does not send
        or store messages until a delivery service is configured.
      </p>
      {status && (
        <p
          className={`contact-form__status contact-form__status--${status.type}`}
          role={status.type === 'error' ? 'alert' : 'status'}
          aria-live={status.type === 'error' ? 'assertive' : 'polite'}
        >
          {status.message}
        </p>
      )}
      <button className="button button--primary contact-form__submit" type="submit">
        Send Message
        <span aria-hidden="true">↗</span>
      </button>
    </form>
  )
}

function Contact() {
  return (
    <section
      className="contact-section section"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="container">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s start a conversation."
          titleId="contact-title"
          description="For remote opportunities, collaboration, or thoughtful application development."
        />
        <div className="contact-layout">
          <aside className="contact-information">
            <h3>Contact details</h3>
            <p className="contact-information__intro">
              Based in Ethiopia and interested in contributing to modern,
              AI-powered applications.
            </p>
            <div className="contact-channels">
              {contactChannels.map((channel) => (
                <ContactChannel key={channel.type} {...channel} />
              ))}
            </div>
          </aside>
          <ContactForm />
        </div>
      </div>
    </section>
  )
}

function FooterSocialLink({ name, type, url }) {
  const content = (
    <>
      <span className="footer-social__icon" aria-hidden="true">
        <ContactChannelIcon type={type} />
      </span>
      <span>{name}</span>
    </>
  )

  if (url) {
    return (
      <a
        className="footer-social"
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${name} profile`}
      >
        {content}
      </a>
    )
  }

  return (
    <span
      className="footer-social footer-social--unavailable"
      title={`${name} profile URL not provided`}
    >
      {content}
      <span className="visually-hidden">Profile URL not provided</span>
    </span>
  )
}

function Footer() {
  const currentYear = new Date().getFullYear()
  const socialProfiles = contactChannels.filter(
    (channel) => channel.type !== 'email',
  )

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__main">
          <div className="site-footer__identity">
            <a className="brand" href="#home">
              <span className="brand__mark" aria-hidden="true">
                AI
              </span>
              <span className="brand__name">Mekdes Anteneh</span>
            </a>
            <p>AI-Powered Full-Stack Application Developer · Ethiopia</p>
          </div>
          <div className="site-footer__social">
            <p className="eyebrow">Social profiles</p>
            <div className="site-footer__social-list">
              {socialProfiles.map((profile) => (
                <FooterSocialLink key={profile.type} {...profile} />
              ))}
            </div>
          </div>
        </div>
        <div className="site-footer__bottom">
          <p>© {currentYear} Mekdes Anteneh</p>
          <p>Built with React and Vite</p>
          <a className="back-to-top" href="#home">
            Back to top
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 15V5m-4 4 4-4 4 4" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  )
}

function SkillCategory({ mark, name, description, skills }) {
  return (
    <article className="skill-category">
      <div className="skill-category__header">
        <span className="skill-category__mark" aria-hidden="true">
          {mark}
        </span>
        <h3>{name}</h3>
      </div>
      <p className="skill-category__description">{description}</p>
      <ul className="skill-list">
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </article>
  )
}

function Skills() {
  return (
    <section
      className="skills-section section"
      id="skills"
      aria-labelledby="skills-title"
    >
      <div className="container">
        <SectionHeading
          eyebrow="Technical Skills"
          title="A Full-stack toolkit, with AI at the center."
          titleId="skills-title"
          description="Technologies and tools I use to build responsive interfaces, backend services, and AI-enabled application experiences."
        />
        <div className="skill-grid">
          {skillCategories.map((category) => (
            <SkillCategory key={category.name} {...category} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({
  number,
  mark,
  title,
  description,
  technologies,
  image,
  imageAlt,
  githubUrl,
  demoUrl,
}) {
  const projectUrl = demoUrl || githubUrl

  return (
    <article className="project-card">
      <div
        className={`project-preview project-preview--${number}${image ? ' project-preview--has-image' : ''}`}
      >
        {image ? (
          <img
            className="project-preview__image"
            src={image}
            alt={imageAlt}
          />
        ) : (
          <>
            <span className="project-preview__mark" aria-hidden="true">
              {mark}
            </span>
            <span className="project-preview__label">
              Project image placeholder
            </span>
          </>
        )}
      </div>
      <div className="project-card__content">
        <div className="project-card__heading">
          <span className="project-card__number">{number}</span>
          <h3>{title}</h3>
        </div>
        <p className="project-card__description">{description}</p>
        <div className="project-card__technology">
          <h4>Technology</h4>
          <ul className="project-card__tags">
            {technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </div>
        <div className="project-card__footer">
          <div className="project-card__links" aria-label={`${title} links`}>
            {githubUrl ? (
              <a href={githubUrl} target="_blank" rel="noreferrer">
                GitHub
              </a>
            ) : (
              <span>GitHub link not provided</span>
            )}
            {demoUrl ? (
              <a href={demoUrl} target="_blank" rel="noreferrer">
                Live demo
              </a>
            ) : (
              <span>Demo link not provided</span>
            )}
          </div>
          {projectUrl ? (
            <a
              className="button button--primary project-card__button"
              href={projectUrl}
              target="_blank"
              rel="noreferrer"
            >
              View Project
              <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <button
              className="button button--primary project-card__button"
              type="button"
              disabled
              title="A GitHub repository or live demo link has not been provided"
            >
              View Project
            </button>
          )}
        </div>
      </div>
    </article>
  )
}

function Projects() {
  return (
    <section
      className="projects-section section"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="container">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Selected work"
          titleId="projects-title"
          description="Full-stack and AI-enabled projects, with links to each live demo and source repository."
        />
        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard key={project.number} {...project} />
          ))}
        </div>
      </div>
    </section>
  )
}

function App() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
