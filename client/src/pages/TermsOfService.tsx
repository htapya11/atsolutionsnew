import { Mail } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";

const sections = [
  {
    num: "01",
    title: "Acceptance of Terms",
    body: "By accessing or using the website and services of A&T AI Solutions LLC (“we,” “our,” or “us”), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.",
  },
  {
    num: "02",
    title: "Services",
    body: "We provide AI and custom software, consultancy, and workflow automation solutions. The specific services, scope, and deliverables are outlined in a separate agreement or statement of work for each client engagement.",
  },
  {
    num: "03",
    title: "Intellectual Property",
    body: "The content, features, and functionality of our website and services are owned by us and are protected by applicable copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.",
  },
  {
    num: "04",
    title: "Limitation of Liability",
    body: "In no event shall A&T AI Solutions LLC, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.",
  },
  {
    num: "05",
    title: "Governing Law",
    body: "These Terms shall be governed and construed in accordance with the laws of the State of New Jersey, without regard to its conflict of law provisions.",
  },
  {
    num: "06",
    title: "Changes to Terms",
    body: "We reserve the right, at our sole discretion, to modify or replace these Terms at any time. By continuing to access or use our Service after those revisions become effective, you agree to be bound by the revised terms.",
  },
];

export function TermsOfService() {
  return (
    <SiteLayout>
      <title>Terms of Service | A&T Solutions</title>
      <meta
        name="description"
        content="Terms of Service for A&T AI Solutions LLC."
      />
      <meta property="og:title" content="Terms of Service | A&T Solutions" />
      <meta
        property="og:description"
        content="Terms of Service for A&T AI Solutions LLC."
      />

      <article className="at-doc">
        <div className="at-doc-header">
          <div className="at-eyebrow">Legal</div>
          <h1>Terms of Service</h1>
          <p className="at-doc-meta">Last Updated: December 2026</p>
        </div>

        <div className="at-doc-sections">
          {sections.map(section => (
            <section className="at-doc-card" key={section.num}>
              <div className="at-doc-card-head">
                <span className="at-doc-num">{section.num}</span>
                <h2>{section.title}</h2>
              </div>
              <p>{section.body}</p>
            </section>
          ))}
        </div>

        <section className="at-doc-contact" aria-labelledby="terms-contact">
          <div>
            <h2 id="terms-contact">Questions about these terms?</h2>
            <p>A&T AI Solutions LLC • Incorporated in New Jersey</p>
          </div>
          <div className="at-doc-contact-links">
            <a href="mailto:hello@atsolutionsai.com">
              <Mail aria-hidden="true" />
              hello@atsolutionsai.com
            </a>
          </div>
        </section>
      </article>
    </SiteLayout>
  );
}
