import './../styles/contact.css';

const socials = [
  { label: 'GitHub', href: '#', icon: 'fa-brands fa-github' },
  { label: 'LinkedIn', href: 'https://et.linkedin.com/in/endegena-adinew-tesfaye', icon: 'fa-brands fa-linkedin-in' },
  { label: 'Instagram', href: 'https://www.instagram.com/endegena_crafts/', icon: 'fa-brands fa-instagram' },
  { label: 'Email', href: 'mailto:endegena@gmail.com', icon: 'fa-solid fa-envelope' }
];

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container contact-container">
        <div className="contact-copy">
          <span className="section-tag">Get in touch</span>
          <h2 className="contact-title">
            Have an idea worth building?
            <span className="contact-title-accent"> Let's talk.</span>
          </h2>
          <p className="contact-lead">
            I'm currently open to freelance collaborations, full-time roles, and the occasional
            design critique. Tell me what you're working on — even a single sentence is enough
            to start the conversation.
          </p>

          <a href="mailto:endegena@gmail.com" className="contact-email">
            <span className="contact-email-label">Let's Talk</span>
            <span className="contact-email-value">endegena@gmail.com</span>
            <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
          </a>
        </div>

        <aside className="contact-side">
          <div className="contact-card">
            <h3>Open to</h3>
            <ul>
              <li><i className="fa-solid fa-check" aria-hidden="true"></i> Frontend / full-stack roles</li>
              <li><i className="fa-solid fa-check" aria-hidden="true"></i> Database & backend consulting</li>
              <li><i className="fa-solid fa-check" aria-hidden="true"></i> Freelance product builds</li>
              <li><i className="fa-solid fa-check" aria-hidden="true"></i> Mentorship & code reviews</li>
            </ul>
          </div>

          <div className="socials">
            <span className="socials-label">Find me online</span>
            <div className="socials-grid">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="social-link"
                  aria-label={s.label}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                >
                  <i className={s.icon} aria-hidden="true"></i>
                  <span>{s.label}</span>
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default Contact;
