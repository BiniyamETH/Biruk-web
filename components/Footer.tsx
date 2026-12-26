import { site } from '@/lib/site';
import { CurrentYear } from './CurrentYear';
import { Logo } from './Logo';
import { SiteLink } from './SiteLink';

const serviceLinks = [
  { href: '/websites/', label: 'Business websites' },
  { href: '/software/', label: 'Custom software' },
  { href: '/automation/', label: 'Automation & APIs' },
  { href: '/support/', label: 'Support & maintenance' },
  { href: '/services/local-seo/', label: 'SEO & Google visibility' },
];

const companyLinks = [
  { href: '/industries/', label: 'Who we help' },
  { href: '/benefits/', label: 'What You Get' },
  { href: '/work/', label: 'Work' },
  { href: '/about/', label: 'About' },
  { href: '/process/', label: 'How it works' },
  { href: '/faq/', label: 'Questions' },
  { href: '/guides/', label: 'Guides' },
];

function LinkColumn({ title, links }: { title: string; links: typeof serviceLinks }) {
  return (
    <div>
      <h2>{title}</h2>
      <ul>
        {links.map(({ href, label }) => (
          <li key={href}>
            <SiteLink href={href}>{label}</SiteLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footgrid">
          <div>
            <div className="mark" style={{ marginBottom: '.9rem' }}>
              <Logo />
            </div>
            <p style={{ margin: 0, fontSize: '.9rem', maxWidth: '36ch' }}>
              Custom-built websites and software, delivered fast and direct — Toronto and remote.
            </p>
          </div>
          <LinkColumn title="Services" links={serviceLinks} />
          <LinkColumn title="Company" links={companyLinks} />
          <div>
            <h2>Contact</h2>
            <ul>
              <li>
                <a href={site.phone.href}>{site.phone.label}</a>
              </li>
              <li>
                <a href={site.whatsapp}>WhatsApp</a>
              </li>
              <li>
                <a href={site.instagram} target="_blank" rel="noopener">
                  Instagram
                </a>
              </li>
              <li>Mon–Sat, 9am–8pm ET</li>
            </ul>
          </div>
        </div>
        <div className="footbar">
          <span>
            © <CurrentYear /> Velora Software — Toronto, Canada
          </span>
          <span className="legal">
            <SiteLink href="/privacy/">Privacy policy</SiteLink>{' '}
            <SiteLink href="/terms/">Terms</SiteLink>
          </span>
        </div>
      </div>
    </footer>
  );
}
