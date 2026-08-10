import Logo from "./components/Logo";
import { ArrowIcon, InstagramIcon, LinkedInIcon, YouTubeIcon } from "./components/Icons";
import { company, pillars, socials } from "@/lib/content";

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <div className="wrap">
          <Logo className="logo" />
        </div>
      </header>

      <section className="hero">
        <div className="wrap">
          <span className="badge">
            <span className="dot" aria-hidden="true" />
            Website launching soon
          </span>

          <h1>
            Moving trust
            <br />
            <span className="accent">across borders.</span>
          </h1>

          <p className="tagline">
            An export enablement company built on compliance, transparency and accountability.
          </p>

          <p className="lede">
            Vistarah Global connects vetted Indian suppliers with international buyers in the
            healthy agri-commodities sector. Manufacturers focus on production — we manage global
            market access and trade execution as a single, accountable point of contact.
          </p>

          <div className="rule" />
        </div>
      </section>

      <section className="pillars">
        <div className="wrap">
          <div className="pillars-grid">
            {pillars.map((p) => (
              <article className="card" key={p.title}>
                <span className="tick" aria-hidden="true" />
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact">
        <div className="wrap">
          <h2>Trade enquiries</h2>
          <div className="contact-grid">
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <a href={`tel:+91${company.phone}`}>+91 {company.phone}</a>
            <span>{company.city}</span>
          </div>

          <a className="cta" href={`mailto:${company.email}?subject=Trade%20enquiry`}>
            Start a conversation <ArrowIcon />
          </a>

          <div className="socials">
            <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
            <a href={socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <InstagramIcon />
            </a>
            <a href={socials.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <YouTubeIcon />
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="wrap">
          <p>
            © {new Date().getFullYear()} {company.legalName}. All rights reserved.
          </p>
          <p>
            {company.registeredAddress} &nbsp;·&nbsp; GSTIN {company.gstin}
          </p>
        </div>
      </footer>
    </main>
  );
}
