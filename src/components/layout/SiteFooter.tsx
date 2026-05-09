import type { ReactNode } from "react";
import { FrameCorners } from "../ui/FrameCorners";
import { FooterHoverOverlay, type FooterHoverGradient } from "../ui/FooterHoverOverlay";
import { BrandName, LogoMark } from "./Brand";
import { FooterNewsletter } from "./FooterNewsletter";

const footerLinks: Array<{ label: string; gradient: FooterHoverGradient }> = [
  { label: "Home", gradient: "lavenderPink" },
  { label: "Blog", gradient: "pinkBlueLTR" },
  { label: "Philosophy", gradient: "mintPeach" },
  { label: "Meet The Team", gradient: "mintLavenderRTL" },
  { label: "Skills", gradient: "mintBlueRTL" },
  { label: "Capabilities", gradient: "lavenderPeach" },
  { label: "FAQ", gradient: "bluePeach" },
  { label: "Get in touch", gradient: "lavenderPink" },
  { label: "Work", gradient: "pinkMint" },
  { label: "Privacy", gradient: "warmPinkRTL" }
];

const socialLinks: Array<{ label: string; icon: ReactNode; gradient: FooterHoverGradient }> = [
  { label: "Mail", icon: <MailIcon />, gradient: "lavenderPink" },
  { label: "X", icon: <XIcon />, gradient: "pinkBlueLTR" },
  { label: "LinkedIn", icon: <LinkedInIcon />, gradient: "mintBlue" },
  { label: "Instagram", icon: <InstagramIcon />, gradient: "lavenderAmber" },
  { label: "Call", icon: <CallIcon />, gradient: "mintAmber" }
];

function FooterLinkCard({ label, gradient }: { label: string; gradient: FooterHoverGradient }) {
  return (
    <button type="button" className="footer-link" aria-label={label}>
      <span className="footer-link-label">{label}</span>
      <FooterHoverOverlay gradient={gradient} />
    </button>
  );
}

function SocialButton({
  label,
  icon,
  gradient
}: {
  label: string;
  icon: ReactNode;
  gradient: FooterHoverGradient;
}) {
  return (
    <button type="button" className="footer-social-button" aria-label={label}>
      <span className="footer-social-icon">
        <span className="sr-only">{label}</span>
        {icon}
      </span>
      <FooterHoverOverlay gradient={gradient} />
    </button>
  );
}

export function SiteFooter() {
  return (
    <footer aria-label="Footer" className="site-footer">
      <div className="footer-frame">
        <FrameCorners bottom={false} />
        <div className="footer-layout">
          <div className="footer-brand-panel">
            <LogoMark />
            <p>
              Three developers building AI systems, cloud infrastructure, automation, and scalable
              software.
            </p>
          </div>
          <FooterNewsletter />
          <nav className="footer-links" aria-label="Footer">
            {footerLinks.map((link) => (
              <FooterLinkCard key={link.label} {...link} />
            ))}
          </nav>
          <div className="footer-bottom-bar">
            <div className="footer-copyright">
              <p>
                &copy; 2026 <BrandName />. AI systems, cloud infrastructure, automation, and
                scalable software architecture. All rights reserved.
              </p>
            </div>
            <div className="footer-social" aria-label="Social links">
              {socialLinks.map((social) => (
                <SocialButton key={social.label} {...social} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function MailIcon() {
  return (
    <svg aria-hidden="true" className="footer-brand-icon" viewBox="0 0 24 24" fill="none">
      <path
        d="M4.75 6.75H19.25V17.25H4.75V6.75ZM5.25 7.25L12 12.25L18.75 7.25"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function XIcon() {
  return (
    <svg aria-hidden="true" className="footer-brand-icon" viewBox="0 0 24 24" fill="none">
      <path
        d="M17.4033 3.5H20.2852L13.989 10.701L21.396 20.5H15.5964L11.054 14.557L5.85637 20.5H2.97269L9.70709 12.7977L2.60156 3.5H8.54839L12.6544 8.93215L17.4033 3.5ZM16.3918 18.7738H17.9887L7.68067 5.13549H5.96702L16.3918 18.7738Z"
        fill="currentColor"
      />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg aria-hidden="true" className="footer-brand-icon" viewBox="0 0 24 24" fill="none">
      <path
        d="M19.65 3H4.35C3.99196 3 3.64858 3.14223 3.39541 3.39541C3.14223 3.64858 3 3.99196 3 4.35V19.65C3 20.008 3.14223 20.3514 3.39541 20.6046C3.64858 20.8578 3.99196 21 4.35 21H19.65C20.008 21 20.3514 20.8578 20.6046 20.6046C20.8578 20.3514 21 20.008 21 19.65V4.35C21 3.99196 20.8578 3.64858 20.6046 3.39541C20.3514 3.14223 20.008 3 19.65 3ZM8.4 18.3H5.7V10.2H8.4V18.3ZM7.05 8.625C6.74056 8.61616 6.4406 8.51632 6.18758 8.33797C5.93456 8.15962 5.7397 7.91066 5.62737 7.6222C5.51503 7.33374 5.49019 7.01857 5.55595 6.71607C5.6217 6.41358 5.77515 6.13716 5.9971 5.92138C6.21906 5.70559 6.49968 5.55999 6.80391 5.50278C7.10814 5.44556 7.42248 5.47927 7.70766 5.59969C7.99284 5.7201 8.23622 5.92189 8.40737 6.17983C8.57853 6.43778 8.66987 6.74044 8.67 7.05C8.66289 7.47331 8.4885 7.8766 8.18495 8.17173C7.88139 8.46685 7.47335 8.62982 7.05 8.625ZM18.3 18.3H15.6V14.034C15.6 12.756 15.06 12.297 14.358 12.297C14.1522 12.3107 13.9511 12.3649 13.7663 12.4566C13.5815 12.5482 13.4166 12.6755 13.2811 12.831C13.1457 12.9866 13.0422 13.1674 12.9768 13.363C12.9114 13.5586 12.8853 13.7652 12.9 13.971C12.8955 14.0129 12.8955 14.0551 12.9 14.097V18.3H10.2V10.2H12.81V11.37C13.0733 10.9695 13.435 10.6433 13.8605 10.4227C14.286 10.2021 14.761 10.0944 15.24 10.11C16.635 10.11 18.264 10.884 18.264 13.404L18.3 18.3Z"
        fill="currentColor"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg aria-hidden="true" className="footer-brand-icon" viewBox="0 0 24 24" fill="none">
      <path
        d="M8.25 3.75H15.75C18.2353 3.75 20.25 5.76472 20.25 8.25V15.75C20.25 18.2353 18.2353 20.25 15.75 20.25H8.25C5.76472 20.25 3.75 18.2353 3.75 15.75V8.25C3.75 5.76472 5.76472 3.75 8.25 3.75Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M15.75 11.5275C15.8426 12.1519 15.736 12.7897 15.4453 13.3501C15.1547 13.9105 14.6948 14.3651 14.131 14.6493C13.5673 14.9334 12.9283 15.0328 12.305 14.933C11.6817 14.8333 11.1057 14.5395 10.6591 14.0928C10.2124 13.6462 9.91861 13.0702 9.81885 12.4469C9.71909 11.8236 9.81851 11.1846 10.1027 10.6209C10.3868 10.0571 10.8414 9.59725 11.4018 9.30659C11.9622 9.01593 12.6 8.90931 13.2244 9.00188C13.8613 9.09631 14.4509 9.39302 14.906 9.84809C15.361 10.3032 15.6577 10.8928 15.75 11.5275Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.125 7.875H16.135"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CallIcon() {
  return (
    <svg aria-hidden="true" className="footer-brand-icon" viewBox="0 0 24 24" fill="none">
      <path
        d="M7.25 4.75L9.45 4.75L10.65 9.05L9.25 10.45C10.05 12.1 11.4 13.45 13.05 14.25L14.45 12.85L18.75 14.05V16.25C18.75 17.35 17.85 18.25 16.75 18.25C10.68 18.25 5.25 12.82 5.25 6.75C5.25 5.65 6.15 4.75 7.25 4.75Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
