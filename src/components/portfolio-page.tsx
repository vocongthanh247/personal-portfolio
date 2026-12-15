import { ArrowIcon, ExternalIcon, GitHubIcon, HackTheBoxIcon, LinkedInIcon, TryHackMeIcon } from "@/components/icons";
import { LanguageSwitch } from "@/components/language-switch";
import { SectionHeading } from "@/components/section-heading";
import * as english from "@/data/portfolio";
import * as vietnamese from "@/data/portfolio.vi";

type PortfolioPageProps = {
  locale: "en" | "vi";
};

export function PortfolioPage({ locale }: PortfolioPageProps) {
  const content = locale === "vi" ? vietnamese : english;
  const { credentials, experience, profile, projects, proofPoints, skills, ui } = content;
  const featuredLogos = new Set(["CTFL", "CPTS"]);
  const featuredCredentials = credentials.filter((c) => c.logo && featuredLogos.has(c.logo));
  const supportingCredentials = credentials.filter((c) => !c.logo || !featuredLogos.has(c.logo));
  const pageUrl = locale === "vi" ? "https://vocongthanh.com/vi/" : "https://vocongthanh.com/";
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    email: `mailto:${profile.email}`,
    url: pageUrl,
    sameAs: [profile.linkedin, profile.github, profile.htb, profile.tryhackme],
    knowsAbout: ["Full-Stack QA", "Quality engineering", "Automation framework architecture", "Model Context Protocol (MCP) QA automation", "RAG and AI Chatbot quality evaluation", "DevSecOps secret scanning with Gitleaks", "API testing", "Playwright Java and TypeScript", "Mobilewright Android and iOS", "Appium Android and iOS", "API security", "Authorization testing", "Web application security", "Network and infrastructure penetration testing", "Active Directory security assessment", "Linux and Windows privilege escalation", "Pivoting and lateral movement", "Authorized application security assessment", "Security findings and remediation retesting", "CI/CD test delivery", "Geospatial quality automation"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <a className="skip-link" href="#main-content">{ui.skipLink}</a>
      <header className="site-header">
        <div className="site-header-inner">
          <a className="brand" href="#top" aria-label={ui.backToTopLabel}><span className="brand-mark" aria-hidden="true">VCT</span><span className="brand-name">{profile.name}</span></a>
          <nav aria-label={ui.navLabel}>{ui.navigation.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}</nav>
          <div className="header-actions">
            <LanguageSwitch href={ui.languageHref} label={ui.languageLabel} code={ui.languageCode} />
            <a className="header-contact" href={`mailto:${profile.email}`}>{ui.contactCta}</a>
          </div>
        </div>
      </header>

      <main id="main-content">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="availability"><span aria-hidden="true" /> {ui.basedIn} {profile.location}</p>
            <h1 id="hero-title">{ui.heroTitleBefore}<br />{ui.heroTitleBridge}<em>{ui.heroTitleAccent}</em></h1>
            <p className="hero-role">{profile.role}</p>
            <p className="hero-summary">{ui.heroSummary}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">{ui.selectedWorkCta} <ArrowIcon /></a>
              <a className="button button-secondary" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ExternalIcon /></a>
            </div>
          </div>
          <aside className="hero-panel" aria-label={ui.focusLabel}>
            <div className="panel-topline"><span>{ui.focusLabel}</span><span>01 / 02</span></div>
            <div className="focus-item focus-quality"><span className="focus-index">01</span><div><strong>{ui.qualityFocus}</strong><span>{ui.qualityFocusDetail}</span></div></div>
            <div className="focus-connector" aria-hidden="true"><span /><i>{ui.sharedContext}</i><span /></div>
            <div className="focus-item focus-security"><span className="focus-index">02</span><div><strong>{ui.securityFocus}</strong><span>{ui.securityFocusDetail}</span></div></div>
            <p className="panel-note">{ui.focusNote}</p>
          </aside>
        </section>

        <section className="bento-intro" aria-label={ui.techStackLabel}>
          <div className="skills-panel">
            <div className="panel-topline"><span>{ui.techStackLabel}</span><span>$ ls stack/</span></div>
            <div className="skills-groups">
              {(["language", "quality", "delivery"] as const).map((group) => (
                <div className="skills-group" key={group}>
                  <p className="skills-group-label">
                    {group === "language" ? ui.techGroupLanguage : group === "quality" ? ui.techGroupQuality : ui.techGroupDelivery}
                  </p>
                  <div className="skills-grid">
                    {skills.filter((skill) => skill.group === group).map((skill) => (
                      <span className="skill-chip" key={skill.name}>
                        <strong>{skill.name}</strong>
                        <i>{skill.category}</i>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <p className="dashboard-kicker" aria-hidden="true">{ui.metricsCommand}</p>
        <section className="proof-grid" aria-label={ui.proofLabel}>
          {proofPoints.map((point) => <div className="proof-item" key={point.label}><strong>{point.value}</strong><span>{point.label}</span></div>)}
        </section>

        <section className="section theme-light" id="experience">
          <SectionHeading index="01" {...ui.sections.experience} />
          <div className="experience-list">
            {experience.map((item, index) => {
              const hasDetails = "contributions" in item && item.contributions.length > 0;
              return (
              <article className={`experience-item ${hasDetails ? "" : "is-compact"}`} key={`${item.company}-${item.period}`}>
                <div className="experience-rail"><span>{String(index + 1).padStart(2, "0")}</span><i className={item.current ? "is-current" : ""} aria-hidden="true" /></div>
                <div className="experience-identity"><p>{item.period}</p><h3>{item.company}</h3><strong>{item.role}</strong></div>
                <div className="experience-detail">
                  <p>{item.summary}</p>
                  {hasDetails ? <><ul>{item.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}</ul><div className="tag-list">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></> : null}
                </div>
              </article>
              );
            })}
          </div>
        </section>

        <section className="section" id="projects">
          <SectionHeading index="02" {...ui.sections.projects} />
          <div className="project-grid">
            {projects.map((project) => {
              const slug = project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
              return (
                <article className={`project-card terminal-card ${project.tone}`} key={project.title}>
                  <div className="terminal-chrome">
                    <span className="terminal-dot terminal-dot-red" aria-hidden="true" />
                    <span className="terminal-dot terminal-dot-yellow" aria-hidden="true" />
                    <span className="terminal-dot terminal-dot-green" aria-hidden="true" />
                    <span className="terminal-filename">{slug}.sh</span>
                  </div>
                  <div className="terminal-body">
                    <p className="terminal-line"><span className="prompt">$</span> ./run-tests.sh {slug}</p>
                    <p className="terminal-line terminal-comment"># {project.category}</p>
                    <h3>{project.title}</h3>
                    <p className="terminal-description">{project.description}</p>
                    <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                    <p className="terminal-line terminal-cursor-line" aria-hidden="true"><span className="prompt">$</span><span className="terminal-cursor" /></p>
                    <a href={project.href} target="_blank" rel="noreferrer" aria-label={`${ui.repositoryLabelPrefix} ${project.title} ${ui.repositoryLabelSuffix}`}>{ui.repositoryCta} <ExternalIcon /></a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="section theme-light credentials-section" id="credentials">
          <SectionHeading index="03" {...ui.sections.credentials} />

          <div className="credential-featured-grid">
            {featuredCredentials.map((cred) => {
              const isQuality = cred.tone === "quality";
              const scopeTags = isQuality ? ui.featuredQualityTags : ui.featuredScopeTags;
              return (
                <article className={`credential-featured ${cred.tone}`} key={cred.title}>
                  <div className="credential-featured-top">
                    <span className="credential-featured-label">
                      {isQuality ? ui.featuredQualityLabel : ui.featuredCertLabel}
                    </span>
                    <span className="credential-featured-status">{cred.status}</span>
                  </div>

                  <div className="credential-featured-body">
                    {cred.logo ? (
                      <div className="credential-featured-badge">
                        <img src={`/logos/${cred.logo}.png`} alt={`${cred.title} badge`} loading="lazy" />
                      </div>
                    ) : null}
                    <div className="credential-featured-copy">
                      <h3>{cred.title}</h3>
                      <p className="credential-featured-issuer">{cred.issuer}</p>
                      <p>{cred.description}</p>
                      <div className="tag-list">
                        {scopeTags.map((tag) => <span key={tag}>{tag}</span>)}
                      </div>
                    </div>
                  </div>

                  <div className="credential-featured-actions" aria-label={ui.practiceProfilesLabel}>
                    {cred.href ? (
                      <a className="practice-profile-link is-primary" href={cred.href} target="_blank" rel="noreferrer">
                        {ui.credentialCta} <ExternalIcon />
                      </a>
                    ) : null}
                    {!isQuality ? (
                      <>
                        <a className="practice-profile-link" href={profile.htb} target="_blank" rel="noreferrer">
                          Hack The Box <ExternalIcon />
                        </a>
                        <a className="practice-profile-link" href={profile.tryhackme} target="_blank" rel="noreferrer">
                          TryHackMe <ExternalIcon />
                        </a>
                      </>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="training-list-wrap">
            <div className="training-list-head">
              <span>{ui.supportingTrainingLabel}</span>
              <span>{String(supportingCredentials.length).padStart(2, "0")}</span>
            </div>
            <ul className="training-list">
              {supportingCredentials.map((credential, index) => (
                <li className="training-row" key={credential.title}>
                  <span className="training-index">{String(index + 1).padStart(2, "0")}</span>
                  <div className="training-title">
                    <strong>{credential.title}</strong>
                    <span>{credential.issuer}</span>
                  </div>
                  <span className="training-category">{credential.category}</span>
                  {credential.href ? (
                    <a
                      className="training-link"
                      href={credential.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${ui.credentialLabelPrefix} ${credential.title} ${ui.credentialLabelSuffix}`}
                    >
                      {ui.credentialCta} <ExternalIcon />
                    </a>
                  ) : (
                    <span className="training-date">{credential.issuedDate}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <p className="section-kicker"><span>04</span><span>{ui.contactEyebrow}</span></p>
          <h2>{ui.contactTitle}</h2>
          <p>{ui.contactDescription}</p>
          <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
          <div className="contact-actions">
            <a className="button button-primary" href={`mailto:${profile.email}`}>{ui.conversationCta} <ArrowIcon /></a>
            <div className="social-links" aria-label={ui.socialLinksLabel}>
              <a className="social-github" href={profile.github} target="_blank" rel="noreferrer" aria-label={profile.githubLabel} title={profile.githubLabel}><GitHubIcon /></a>
              <a className="social-linkedin" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label={profile.linkedinLabel} title={profile.linkedinLabel}><LinkedInIcon /></a>
              <a className="social-htb" href={profile.htb} target="_blank" rel="noreferrer" aria-label={profile.htbLabel} title={profile.htbLabel}><HackTheBoxIcon /></a>
              <a className="social-tryhackme" href={profile.tryhackme} target="_blank" rel="noreferrer" aria-label={profile.tryhackmeLabel} title={profile.tryhackmeLabel}><TryHackMeIcon /></a>
            </div>
          </div>
        </section>
      </main>

      <footer><span>© {new Date().getFullYear()} {profile.name}</span><span>{ui.footerFocus}</span><a href="#top">{ui.backToTop}</a></footer>
    </>
  );
}
