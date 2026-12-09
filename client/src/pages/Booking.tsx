import { ArrowLeft, Check, Mail } from "lucide-react";
import { Link } from "wouter";
import { BookingForm } from "@/components/BookingForm";
import "./Booking.css";

export function Booking() {
  return (
    <div className="at-discovery">
      <title>Get a free assessment | A&T Solutions</title>
      <meta name="description" content="Talk with A&T Solutions about reducing manual work in your commercial real estate firm's month-end close." />
      <meta property="og:title" content="Get a free assessment | A&T Solutions" />
      <meta property="og:description" content="Start with your current close process and explore where AI and custom software can help." />
      <header className="dc-container">
        <Link href="/" className="dc-logo" aria-label="A and T Solutions home"><span className="dc-mark">a<span>&</span>t</span><span className="dc-wordmark">A&T Solutions</span></Link>
        <Link href="/" className="dc-back"><ArrowLeft aria-hidden="true" /> Back to home</Link>
      </header>
      <main className="dc-container">
        <section aria-labelledby="dc-title">
          <div className="dc-eyebrow">For commercial real estate investment firms</div>
          <h1 id="dc-title">Let’s find where<br />your close<br /><span>gets held up.</span></h1>
          <p className="dc-intro">Walk us through your month-end close. We’ll figure out how long it takes today and how many hours AI and automation could save your team.</p>
          <div className="dc-expect">
            <h2>One conversation. A clearer picture.</h2>
            <ul>
              <li><Check aria-hidden="true" /><span>Talk directly with the people who build your software.</span></li>
              <li><Check aria-hidden="true" /><span>Start with your current process, not a product demo.</span></li>
              <li><Check aria-hidden="true" /><span>Explore what can change without replacing your ERP.</span></li>
            </ul>
          </div>
          <div className="dc-contact"><p>Prefer to reach out directly?</p><a href="mailto:hello@atsolutionsai.com"><Mail aria-hidden="true" />hello@atsolutionsai.com</a></div>
        </section>
        <BookingForm />
      </main>
      <footer className="dc-container"><span>© {new Date().getFullYear()} A&T Solutions</span><div>{["Privacy", "Security", "Terms"].map(label => <Link href={`/${label.toLowerCase()}`} key={label}>{label}</Link>)}</div></footer>
    </div>
  );
}
