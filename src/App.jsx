import { useEffect, useState } from 'react'

const navItems = [
  ['Home', 'home'],
  ['Products', 'products'],
  ['Services', 'services'],
  ['Contact', 'contact'],
]

const categories = [
  {
    name: 'Fresh Vegetables',
    description: 'Fresh, colourful vegetables selected for your everyday meals.',
    image: '/assets/images/vegetables.jpg',
    alt: 'Fresh vegetables displayed in a market',
  },
  {
    name: 'Groceries',
    description: 'Rice, pulses, spices, snacks and all your everyday grocery essentials.',
    image: '/assets/images/solution-for-department-store.png',
    alt: 'Customer shopping from well-stocked grocery shelves',
  },
  {
    name: 'Kitchen',
    description: 'Useful cookware, utensils and kitchen essentials for every home.',
    image: '/assets/images/kitchen.jpg',
    alt: 'Clean modern kitchen with cookware',
  },
]

const services = [
  ['truck', 'Fast Local Delivery', 'Convenient delivery for eligible orders around Thrissur.'],
  ['heart', 'Personal Assistance', 'Friendly staff to help you find exactly what you need.'],
  ['shield', 'Quality Selection', 'Everyday products selected for quality and value.'],
  ['phone', 'Easy Ordering', 'Call us directly to ask about products and availability.'],
]

function Icon({ name, className = '' }) {
  const paths = {
    sprout: (
      <>
        <path d="M12 21V10M12 14C8.5 14 6 11.5 6 8c3.5 0 6 2.5 6 6Zm0-4c0-3.5 2.5-6 6-6 0 3.5-2.5 6-6 6Z" />
      </>
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    arrow: <path d="m9 18 6-6-6-6" />,
    check: <path d="m20 6-11 11-5-5" />,
    phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92Z" />,
    cart: (
      <>
        <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13 5.4 5M7 13l-2.3 2.3c-.6.6-.2 1.7.7 1.7H17" />
        <circle cx="7" cy="20" r="1.5" />
        <circle cx="17" cy="20" r="1.5" />
      </>
    ),
    truck: (
      <>
        <path d="M10 17h4V5H2v12h3m5 0a2.5 2.5 0 1 1-5 0m5 0H5m14 0h3v-5l-3-4h-5v9h1m4 0a2.5 2.5 0 1 1-5 0m5 0h-5" />
      </>
    ),
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />,
    shield: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    mail: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 6-10 7L2 6" />
      </>
    ),
    pin: (
      <>
        <path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 1 1 18 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
    send: (
      <>
        <path d="m22 2-7 20-4-9-9-4Z" />
        <path d="M22 2 11 13" />
      </>
    ),
  }

  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}

function Header({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <nav className="nav container" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="Sri Sai Enterprises home">
          <span className="brand-mark"><Icon name="sprout" /></span>
          <span>
            <strong>Sri Sai</strong>
            <small>Enterprises</small>
          </span>
        </a>

        <div className="desktop-nav">
          {navItems.map(([label, id]) => (
            <a className={`nav-link ${activeSection === id ? 'active' : ''}`} href={`#${id}`} key={id}>
              {label}
            </a>
          ))}
          <a className="button button-dark button-small" href="#contact">Get in touch</a>
        </div>

        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
      </nav>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {navItems.map(([label, id]) => (
          <a href={`#${id}`} key={id} onClick={() => setMenuOpen(false)}>{label}</a>
        ))}
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="hero section-grid">
      <div className="glow glow-one" />
      <div className="glow glow-two" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <div className="eyebrow light"><span /> Your neighbourhood department store</div>
          <h1>Everything you need, <em>close to home.</em></h1>
          <p>Welcome to Sri Sai Enterprises — your trusted destination in Thrissur for quality groceries, fresh vegetables, kitchen essentials and more.</p>
          <div className="hero-actions">
            <a className="button button-lime" href="#products">Explore products <Icon name="arrow" /></a>
            <a className="button button-outline" href="tel:+919344532997"><Icon name="phone" /> Call us</a>
          </div>
          <div className="trust-row">
            {['Quality products', 'Friendly service', 'Local delivery'].map((item) => (
              <span key={item}><Icon name="check" />{item}</span>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="image-frame">
            <img src="/assets/images/solution-for-department-store.png" alt="Bright and well-stocked department store aisle" />
            <div className="store-note">
              <div>
                <small>Open for you</small>
                <strong>Shop local. Live better.</strong>
              </div>
              <span><Icon name="cart" /></span>
            </div>
          </div>
          <div className="department-count"><strong>3</strong><small>Departments</small></div>
        </div>
      </div>
    </section>
  )
}

function Products() {
  return (
    <section id="products" className="section products">
      <div className="container">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">Our departments</p>
            <h2>A little bit of everything.</h2>
          </div>
          <p>Carefully selected products for your home, family and everyday life — all under one roof.</p>
        </div>
        <div className="category-grid">
          {categories.map((category, index) => (
            <article className="category-card reveal" key={category.name}>
              <div className="category-image"><img src={category.image} alt={category.alt} loading="lazy" /></div>
              <div className="category-content">
                <div className="card-top"><span>0{index + 1}</span><i><Icon name="arrow" /></i></div>
                <h3>{category.name}</h3>
                <p>{category.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="section services">
      <div className="container service-layout">
        <div className="delivery-visual reveal">
          <img src="/assets/images/groceries.jpg" alt="Fresh groceries ready for local delivery" loading="lazy" />
          <div className="delivery-note">
            <span><Icon name="truck" /></span>
            <div><strong>Need it delivered?</strong><p>Call us to check delivery availability in your area.</p></div>
          </div>
        </div>
        <div className="service-copy reveal">
          <p className="eyebrow">Service with care</p>
          <h2>Making everyday shopping easier.</h2>
          <p className="lead">We combine a wide product range with warm, reliable service. Whether you visit our store or need help getting essentials home, our team is ready to assist.</p>
          <div className="service-grid">
            {services.map(([icon, title, description]) => (
              <article className="service-card" key={title}>
                <span><Icon name={icon} /></span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' })
  const [notice, setNotice] = useState('')

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
    setNotice('')
  }

  function submitForm(event) {
    event.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setNotice('Please complete your name, email address and message.')
      return
    }
    const subject = encodeURIComponent(`Website enquiry from ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone || 'Not provided'}\n\nMessage:\n${form.message}`)
    setNotice('Your email app is opening with your message ready to send.')
    window.location.href = `mailto:srisai9140@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="contact-shell">
          <div className="contact-info section-grid">
            <p className="eyebrow light">Contact us</p>
            <h2>We’d love to hear from you.</h2>
            <p>Ask about a product, delivery, or anything else. Our team is happy to help.</p>
            <div className="contact-list">
              <ContactItem icon="phone" label="Phone"><a href="tel:+919344532997">+91 93445 32997</a></ContactItem>
              <ContactItem icon="mail" label="Email">
                <a href="mailto:srisai9140@gmail.com">srisai9140@gmail.com</a>
                <a className="secondary" href="mailto:info.dassagency@gmail.com">info.dassagency@gmail.com</a>
              </ContactItem>
              <ContactItem icon="pin" label="Address"><address>Near Amala Hospital,<br />Thrissur, Kerala - 680555</address></ContactItem>
            </div>
          </div>

          <div className="contact-form-wrap">
            <h3>Send us a message</h3>
            <p>Fill in the form and we’ll get back to you as soon as possible.</p>
            {notice && <div className="form-notice" role="status">{notice}</div>}
            <form onSubmit={submitForm}>
              <div className="form-row">
                <Field label="Your name" name="name" value={form.name} onChange={updateField} placeholder="Full name" required />
                <Field label="Phone number" name="phone" type="tel" value={form.phone} onChange={updateField} placeholder="+91" />
              </div>
              <Field label="Email address" name="email" type="email" value={form.email} onChange={updateField} placeholder="you@example.com" required />
              <label className="field">
                <span>How can we help? <b>*</b></span>
                <textarea name="message" rows="5" value={form.message} onChange={updateField} placeholder="Write your message here..." required />
              </label>
              <button className="button button-green submit-button" type="submit">Send message <Icon name="send" /></button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactItem({ icon, label, children }) {
  return (
    <div className="contact-item">
      <span><Icon name={icon} /></span>
      <div><small>{label}</small>{children}</div>
    </div>
  )
}

function Field({ label, name, type = 'text', required = false, ...props }) {
  return (
    <label className="field">
      <span>{label} {required && <b>*</b>}</span>
      <input name={name} type={type} required={required} {...props} />
    </label>
  )
}

function Footer() {
  return (
    <>
      <footer>
        <div className="container footer-inner">
          <a className="footer-brand" href="#home"><span><Icon name="sprout" /></span>Sri Sai Enterprises</a>
          <p>© {new Date().getFullYear()} Sri Sai Enterprises. All rights reserved.</p>
          <a href="tel:+919344532997">+91 93445 32997</a>
        </div>
      </footer>
      <a className="whatsapp" href="https://wa.me/919344532997" target="_blank" rel="noreferrer" aria-label="Chat with Sri Sai Enterprises on WhatsApp">
        <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M19.11 17.21c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.15-.42-2.18-1.35-.81-.72-1.35-1.61-1.51-1.88-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.47.07-.72.34-.25.27-.95.93-.95 2.26s.97 2.62 1.1 2.8c.14.18 1.9 2.9 4.61 4.07.64.28 1.15.45 1.54.57.65.21 1.24.18 1.7.11.52-.08 1.6-.65 1.83-1.29.23-.63.23-1.17.16-1.29-.07-.11-.25-.18-.52-.32h-.01ZM16.05 27.25h-.01a11.2 11.2 0 0 1-5.71-1.56l-.41-.24-4.25 1.11 1.13-4.14-.27-.43a11.18 11.18 0 1 1 9.52 5.26Zm9.52-20.69A13.38 13.38 0 0 0 4.51 22.69L2.62 29.6l7.07-1.85a13.38 13.38 0 0 0 6.35 1.62h.01A13.38 13.38 0 0 0 25.57 6.56Z" /></svg>
      </a>
    </>
  )
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]')
    const sectionObserver = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActiveSection(entry.target.id)),
      { rootMargin: '-35% 0px -55% 0px' },
    )
    sections.forEach((section) => sectionObserver.observe(section))

    const reveals = document.querySelectorAll('.reveal')
    const revealObserver = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          revealObserver.unobserve(entry.target)
        }
      }),
      { threshold: 0.12 },
    )
    reveals.forEach((element) => revealObserver.observe(element))

    return () => {
      sectionObserver.disconnect()
      revealObserver.disconnect()
    }
  }, [])

  return (
    <>
      <Header activeSection={activeSection} />
      <main>
        <Hero />
        <Products />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
