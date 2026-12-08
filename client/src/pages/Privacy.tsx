import { Check, Mail } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";

const collectedItems = [
  "Contact information (name, email, phone)",
  "Company information and business metrics",
  "Direct communications and inquiries",
  "System usage data and analytics",
];

const usageItems = [
  "Provide, maintain, and improve our services",
  "Communicate regarding service updates and metrics",
  "Respond to inquiries and technical support requests",
  "Send technical notices and security alerts",
  "Analyze usage patterns to optimize workflow performance",
];

const rightsItems = [
  "Access your personal information",
  "Correct inaccurate information",
  "Request deletion of your information",
  "Object to processing protocols",
  "Request data portability",
];

export function Privacy() {
  return (
    <SiteLayout>
      <title>Privacy Policy | A&T Solutions</title>
      <meta
        name="description"
        content="How A&T AI Solutions LLC collects, uses, and protects your information."
      />
      <meta property="og:title" content="Privacy Policy | A&T Solutions" />
      <meta
        property="og:description"
        content="How A&T AI Solutions LLC collects, uses, and protects your information."
      />

      <article className="at-doc">
        <div className="at-doc-header">
          <div className="at-eyebrow">Legal</div>
          <h1>Privacy Policy</h1>
          <p className="at-doc-meta">Effective: November 2026</p>
        </div>

        <div className="at-doc-sections">
          <section className="at-doc-card">
            <div className="at-doc-card-head">
              <span className="at-doc-num">01</span>
              <h2>Introduction</h2>
            </div>
            <p>
              A&T AI Solutions LLC (“we,” “our,” or “us”) is committed to protecting your privacy.
              This Privacy Policy explains how we collect, use, disclose, and safeguard your
              information when you use our services. We treat data privacy as a fundamental pillar
              of our operational architecture.
            </p>
          </section>

          <section className="at-doc-card">
            <div className="at-doc-card-head">
              <span className="at-doc-num">02</span>
              <h2>Information We Collect</h2>
            </div>
            <p>We collect information that you provide directly to us, categorized as follows:</p>
            <ul className="at-doc-list at-doc-grid">
              {collectedItems.map(item => (
                <li key={item}>
                  <Check aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="at-doc-card">
            <div className="at-doc-card-head">
              <span className="at-doc-num">03</span>
              <h2>How We Use Your Information</h2>
            </div>
            <p>We use your information strictly to:</p>
            <ul className="at-doc-list">
              {usageItems.map(item => (
                <li key={item}>
                  <Check aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="at-doc-card">
            <div className="at-doc-card-head">
              <span className="at-doc-num">04</span>
              <h2>Security Infrastructure</h2>
            </div>
            <p>
              We implement technical and organizational measures to protect your personal
              information against unauthorized access, alteration, disclosure, or destruction.
            </p>
            <div className="at-doc-note">
              Note: While we employ strong encryption and access controls, no method of transmission
              over the internet is 100% secure.
            </div>
          </section>

          <div className="at-doc-grid">
            <section className="at-doc-card">
              <div className="at-doc-card-head">
                <span className="at-doc-num">05</span>
                <h2>Data Retention</h2>
              </div>
              <p>
                We retain your information strictly for as long as necessary to provide our services
                and fulfill the purposes outlined in this policy, unless a longer retention period
                is mandated by law.
              </p>
            </section>

            <section className="at-doc-card">
              <div className="at-doc-card-head">
                <span className="at-doc-num">06</span>
                <h2>Your Rights</h2>
              </div>
              <ul className="at-doc-list">
                {rightsItems.map(right => (
                  <li key={right}>
                    <Check aria-hidden="true" />
                    <span>{right}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <section className="at-doc-contact" aria-labelledby="privacy-contact">
          <div>
            <h2 id="privacy-contact">Questions about privacy?</h2>
            <p>A&T AI Solutions LLC • Incorporated in New Jersey</p>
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
