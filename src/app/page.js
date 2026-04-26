import Image from "next/image";
import styles from "./page.module.css";

const services = [
  "Residential builds",
  "Renovations and extensions",
  "Commercial fit-outs",
  "Roofing and structural work",
];

const projects = [
  {
    title: "Home Renovations",
    description: "Modern kitchens, bathrooms, living spaces, and full-property upgrades.",
  },
  {
    title: "New Construction",
    description: "Reliable planning and site work for durable homes and small commercial spaces.",
  },
  {
    title: "Exterior Work",
    description: "Facades, roofing, paving, drainage, and outdoor improvements built to last.",
  },
];

export default function Home() {
  return (
    <div className={styles.page} id="top">
      <header className={styles.siteHeader}>
        <nav className={styles.nav} aria-label="Primary navigation">
          <a className={styles.brand} href="#top" aria-label="EL-ARI Construction LTD home">
            <Image
              src="/el-ari-logo.png"
              alt="EL-ARI Construction LTD logo"
              width={500}
              height={500}
              priority
            />
          </a>
          <div className={styles.navLinks}>
            <a href="#services">Services</a>
            <a href="#work">Work</a>
            <a href="#contact">Contact</a>
          </div>
          <a className={styles.headerPhone} href="tel:+15874347178">
            +1 (587) 434 7178
          </a>
        </nav>
      </header>

      <main>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.kicker}>Trusted local construction services</p>
          <h1>EL-ARI CONSTRUCTION LTD builds with strength and precision.</h1>
          <p className={styles.heroText}>
            We help homeowners and businesses turn practical ideas into strong, finished
            spaces through dependable construction, clear communication, and clean site work.
          </p>
          <div className={styles.heroActions}>
            <a className={styles.primaryButton} href="#contact">
              Request a Quote
            </a>
            <a className={styles.secondaryButton} href="#work">
              View Our Work
            </a>
          </div>
        </div>
      </section>

      <section className={styles.intro} aria-label="Company introduction">
        <div>
          <p className={styles.sectionLabel}>About the company</p>
          <h2>Practical construction support from first plan to final finish.</h2>
        </div>
        <p>
          EL-ARI CONSTRUCTION LTD is focused on honest advice, tidy workmanship,
          and dependable project delivery. Whether the job is a repair, a renovation,
          or a full build, we keep the process clear and the result solid.
        </p>
      </section>

      <section className={styles.services} id="services">
        <div className={styles.sectionHeader}>
          <p className={styles.sectionLabel}>What we do</p>
          <h2>Services for homes, shops, offices, and rental properties.</h2>
        </div>
        <div className={styles.serviceGrid}>
          {services.map((service) => (
            <article className={styles.serviceCard} key={service}>
              <span aria-hidden="true" />
              <h3>{service}</h3>
              <p>
                Careful planning, reliable materials, and straightforward updates at every
                important stage of the job.
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.work} id="work">
        <div className={styles.workImage} aria-hidden="true" />
        <div className={styles.workContent}>
          <p className={styles.sectionLabel}>Our work</p>
          <h2>Clean finishes, strong details, and sites left ready to use.</h2>
          <div className={styles.projectList}>
            {projects.map((project) => (
              <article key={project.title}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.contact} id="contact">
        <div>
          <p className={styles.sectionLabel}>Start a project</p>
          <h2>Tell us what you want to build.</h2>
          <p>
            Share a few details about your project and we will arrange a time to discuss
            the work, timeline, and next steps.
          </p>
        </div>
        <div className={styles.contactPanel}>
          <a href="tel:+15874347178">+1 (587) 434 7178</a>
          <a href="mailto:info@elariconstruction.com">info@elariconstruction.com</a>
          <p>Available for residential and light commercial construction projects.</p>
        </div>
      </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <a className={styles.footerBrand} href="#top">
            <Image
              src="/el-ari-logo.png"
              alt="EL-ARI Construction LTD logo"
              width={500}
              height={500}
            />
          </a>
          <div className={styles.footerLinks}>
            <a href="#services">Services</a>
            <a href="#work">Our Work</a>
            <a href="#contact">Contact</a>
          </div>
          <div className={styles.footerContact}>
            <a href="tel:+15874347178">+1 (587) 434 7178</a>
            <p>Building reliable spaces with clean workmanship.</p>
          </div>
        </div>
        <p className={styles.copyright}>
          Copyright 2026 EL-ARI CONSTRUCTION LTD. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
