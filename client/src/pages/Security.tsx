import {
  Check,
  Database,
  FileCheck,
  Lock,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";

const highlights = [
  {
    icon: ShieldCheck,
    title: "Enterprise Security",
    desc: "Bank-level encryption and security protocols to protect your data.",
  },
  {
    icon: Lock,
    title: "Data Encryption",
    desc: "End-to-end encryption for data in transit (TLS 1.3) and at rest (AES-256).",
  },
  {
    icon: FileCheck,
    title: "Compliance",
    desc: "GDPR, CCPA, and SOC 2 aligned data handling architecture.",
  },
  {
    icon: Database,
    title: "Data Ownership",
    desc: "You retain full ownership and control of your data at all times.",
  },
];

const securityMeasures = [
  "Encryption of data in transit (TLS 1.3)",
  "Encryption at rest (AES-256)",
  "Regular security audits and penetration testing",
  "Strict access controls and authentication",
  "Secure data centers with 24/7 monitoring",
  "Automated backups and disaster recovery",
];

export function Security() {
  return (
    <SiteLayout>
      <title>Security & Data Processing | A&T Solutions</title>
      <meta
        name="description"
        content="Security practices and Data Processing Agreement for A&T AI Solutions LLC."
      />
      <meta property="og:title" content="Security & Data Processing | A&T Solutions" />
      <meta
        property="og:description"
        content="Security practices and Data Processing Agreement for A&T AI Solutions LLC."
      />

      <article className="at-doc">
        <div className="at-doc-header">
          <div className="at-eyebrow">Compliance & Trust</div>
          <h1>Security & Data Processing</h1>
          <p className="at-doc-meta">Last Updated: November 2026</p>
          <p className="at-doc-lead">
            This Data Processing Agreement (“DPA”) forms part of the service agreement between A&T
            AI Solutions LLC (“Processor”) and the client (“Controller”) for the provision of AI and
            custom software and workflow automation services.
          </p>
        </div>

        <div className="at-highlight-grid">
          {highlights.map(({ icon: Icon, title, desc }) => (
            <div className="at-highlight-card" key={title}>
              <div className="at-highlight-icon">
                <Icon aria-hidden="true" />
              </div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>

        <div className="at-doc-sections">
          <section className="at-doc-card">
            <div className="at-doc-card-head">
              <span className="at-doc-num">01</span>
              <h2>Data Processing Protocols</h2>
            </div>
            <p>
              We process data solely for the purpose of providing our services and in accordance
              with your instructions. Technical and organizational measures include:
            </p>
            <ul className="at-doc-list at-doc-grid">
              {securityMeasures.map(item => (
                <li key={item}>
                  <Check aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="at-doc-card">
            <div className="at-doc-card-head">
              <span className="at-doc-num">02</span>
              <h2>Data Subject Rights</h2>
            </div>
            <p>
              We assist you in responding to data subject requests, including access, rectification,
              erasure, and data portability requests, in strict accordance with applicable data
              protection laws.
            </p>
          </section>

          <section className="at-doc-card">
            <div className="at-doc-card-head">
              <span className="at-doc-num">03</span>
              <h2>Subprocessors</h2>
            </div>
            <p>
              We engage select third-party subprocessors to assist in providing our services.
              Current authorized subprocessors include:
            </p>
            <div className="at-doc-grid" style={{ marginTop: 16 }}>
              <div className="at-doc-subprocessor">
                <span>Cloud Infrastructure</span>
                <span>AWS, Google Cloud</span>
              </div>
              <div className="at-doc-subprocessor">
                <span>AI Model Providers</span>
                <span>OpenAI, Anthropic</span>
              </div>
            </div>
          </section>

          <section className="at-doc-card">
            <div className="at-doc-card-head">
              <span className="at-doc-num">04</span>
              <h2>Breach Notification</h2>
            </div>
            <p>
              In the event of a data breach, we will notify you without undue delay and no later
              than 72 hours after becoming aware of the breach, providing all relevant information
              to assess the impact.
            </p>
          </section>

          <div className="at-doc-grid">
            <section className="at-doc-card">
              <div className="at-doc-card-head">
                <span className="at-doc-num">05</span>
                <h2>Data Deletion</h2>
              </div>
              <p>
                Upon termination of services or upon your request, we will delete or return all
                personal data in our possession within 30 days, unless retention is required by law.
              </p>
            </section>

            <section className="at-doc-card">
              <div className="at-doc-card-head">
                <span className="at-doc-num">06</span>
                <h2>Audit Rights</h2>
              </div>
              <p>
                You have the right to audit our compliance with this DPA. We cooperate with
                reasonable audit and security review requests.
              </p>
            </section>
          </div>
        </div>

        <section className="at-doc-contact" aria-labelledby="security-contact">
          <div>
            <h2 id="security-contact">Security Contact</h2>
            <p>For security-related inquiries or to report a concern, reach out directly.</p>
          </div>
          <div className="at-doc-contact-links">
            <a href="mailto:saif@atsolutionsai.com">
              <Mail aria-hidden="true" />
              saif@atsolutionsai.com
            </a>
            <a href="mailto:huzefa@atsolutionsai.com">
              <Mail aria-hidden="true" />
              huzefa@atsolutionsai.com
            </a>
          </div>
        </section>
      </article>
    </SiteLayout>
  );
}
