import { downloadVCard } from './vcard.js';

// ───── Icons ─────
// Lightweight inline SVG icons.
const base = { 'aria-hidden': true, focusable: 'false' };

const PhoneIcon = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path fill="currentColor" d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.300.2 2.500.6 3.600.1.300 0 .700-.2 1z"/></svg>
);
const ChevronIcon = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/></svg>
);
const PinIcon = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.800 7-13a7 7 0 0 0-7-7zm0 9.500A2.500 2.500 0 1 1 12 6.500a2.500 2.500 0 0 1 0 5z"/></svg>
);
const ClockIcon = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><circle cx="12" cy="12" r="9.500" fill="none" stroke="currentColor" strokeWidth="2"/><path fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" d="M12 6.500V12l3.800 2.300"/></svg>
);
const PersonPlusIcon = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><circle cx="9" cy="8" r="4" fill="currentColor"/><path fill="currentColor" d="M1.500 20c0-3.800 3.300-6 7.500-6s7.500 2.200 7.500 6z"/><path fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" d="M19.500 6.500v7M16 10h7"/></svg>
);
const MapsIcon = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path fill="#34A853" d="M3 6.500 9 4v14l-6 2.500z"/><path fill="#FBBC04" d="M9 4l6 2.500v14L9 18z"/><path fill="#4285F4" d="M15 6.500 21 4v14l-6 2.500z"/>
    <path fill="#EA4335" d="M12 1.500a3.600 3.600 0 0 0-3.600 3.600c0 2.600 3.600 6.400 3.600 6.400s3.600-3.800 3.600-6.400A3.600 3.600 0 0 0 12 1.500z"/><circle cx="12" cy="5.100" r="1.300" fill="#fff"/>
  </svg>
);

const FacebookIcon = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.990 4.388 10.954 10.125 11.854v-8.385H7.078v-3.470h3.047V9.430c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.830c-1.491 0-1.956.925-1.956 1.874v2.250h3.328l-.532 3.470h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
);
const WhatsAppIcon = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path fill="#25D366" d="M17.472 14.382c-.297-.149-1.758-.867-2.030-.967-.273-.099-.471-.148-.670.150-.197.297-.767.966-.940 1.164-.173.199-.347.223-.644.075-.297-.150-1.255-.463-2.390-1.475-.883-.788-1.480-1.761-1.653-2.059-.173-.297-.018-.458.130-.606.134-.133.298-.347.446-.520.149-.174.198-.298.298-.497.099-.198.050-.371-.025-.520-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.500-.669-.510-.173-.008-.371-.010-.570-.010-.198 0-.520.074-.792.372-.272.297-1.040 1.016-1.040 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.200 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.360.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.570-.347m-5.421 7.403h-.004a9.870 9.870 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.860 9.860 0 0 1-1.510-5.260c.001-5.450 4.436-9.884 9.888-9.884 2.640 0 5.122 1.030 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.450-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.050 0C5.495 0 .160 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 0 0-3.480-8.413z"/></svg>
);
const InstagramIcon = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <defs>
      <linearGradient id="ig-grad" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stopColor="#FEDA75"/><stop offset=".3" stopColor="#FA7E1E"/><stop offset=".55" stopColor="#D62976"/><stop offset=".8" stopColor="#962FBF"/><stop offset="1" stopColor="#4F5BD5"/>
      </linearGradient>
    </defs>
    <rect x="2.500" y="2.500" width="19" height="19" rx="5.500" fill="none" stroke="url(#ig-grad)" strokeWidth="2.200"/>
    <circle cx="12" cy="12" r="4.300" fill="none" stroke="url(#ig-grad)" strokeWidth="2.200"/>
    <circle cx="17.400" cy="6.600" r="1.300" fill="url(#ig-grad)"/>
  </svg>
);
const TT = 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z';
const TikTokIcon = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d={TT} fill="#25F4EE" transform="translate(-.7 -.5)"/>
    <path d={TT} fill="#FE2C55" transform="translate(.7 .5)"/>
    <path d={TT} fill="#fff"/>
  </svg>
);

// ───── Header ─────
function Header({ cover, alt }) {
  return (
    <header className="header">
      <img className="header__img" src={cover} alt={alt} width="1200" height="620" fetchpriority="high" />
      <div className="header__shade" />
      <svg className="header__curve" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="curveGold" x1="0" x2="1">
            <stop offset="0" stopColor="#A67C00" /><stop offset=".5" stopColor="#F5D580" /><stop offset="1" stopColor="#A67C00" />
          </linearGradient>
        </defs>
        <path d="M0 34 C 90 6, 150 46, 230 38 S 350 8, 400 22 L400 60 L0 60 Z" fill="var(--bg-primary)" />
        <path d="M0 34 C 90 6, 150 46, 230 38 S 350 8, 400 22" fill="none" stroke="url(#curveGold)" strokeWidth="2.500" />
      </svg>
    </header>
  );
}

// ───── OwnerProfile ─────
function OwnerProfile({ owner }) {
  return (
    <section className="owner" aria-label="Owner">
      <div className="owner__frame">
        <img src={owner.image} alt={`${owner.name}, ${owner.title}`} width="480" height="480" />
      </div>
      <h1 className="owner__name">{owner.name}</h1>
      <p className="owner__title"><span>{owner.title}</span></p>
    </section>
  );
}

// ───── BusinessIdentity ─────
function BusinessIdentity({ business }) {
  return (
    <section className="identity gold-card" aria-label="Business">
      <img className="identity__logo" src={business.logo} alt={`${business.name} logo`} width="588" height="275" />
      <span className="identity__divider" aria-hidden="true" />
      <div className="identity__text">
        <h2>{business.name}</h2>
        <p>{business.tagline}</p>
      </div>
    </section>
  );
}

// ───── CallButton ─────
function CallButton({ contact }) {
  return (
    <a className="call" href={`tel:${contact.callNumber}`} aria-label={`Call us at ${contact.callDisplay}`}>
      <PhoneIcon className="call__icon" />
      <span className="call__text">
        <strong>Call Us</strong>
        <span>{contact.callDisplay}</span>
      </span>
      <ChevronIcon className="call__arrow" />
    </a>
  );
}

// ───── LocationCard ─────
// Decorative map-style illustration only (no street names, no fake address).
function MapPreview() {
  return (
    <svg className="loc__map-svg" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="160" height="100" fill="#222" />
      <g fill="none" stroke="#3a3a3a" strokeWidth="6" strokeLinecap="round">
        <path d="M-5 70 L70 40 L165 20" /><path d="M30 105 L55 -5" /><path d="M100 105 L120 -5" /><path d="M-5 25 L165 85" />
      </g>
      <g fill="none" stroke="#A67C00" strokeWidth="2" strokeLinecap="round" opacity=".8">
        <path d="M-5 70 L70 40 L165 20" /><path d="M-5 25 L165 85" />
      </g>
      <path fill="#EA4335" d="M80 14c-9 0-16 7-16 16 0 12 16 30 16 30s16-18 16-30c0-9-7-16-16-16z" />
      <circle cx="80" cy="30" r="6" fill="#fff" />
    </svg>
  );
}

function LocationCard({ url }) {
  return (
    <section className="loc gold-card" aria-labelledby="loc-title">
      <a className="loc__area" href={url} target="_blank" rel="noopener noreferrer" aria-label="Open Salem Store location in Google Maps">
        <PinIcon className="loc__pin" />
        <div className="loc__main">
          <h2 id="loc-title">Our Location</h2>
          <span className="loc__btn"><MapsIcon className="loc__btn-icon" />Get Directions</span>
        </div>
        <span className="loc__map"><MapPreview /></span>
      </a>
    </section>
  );
}

// ───── WorkingHours ─────
function WorkingHours({ hours }) {
  return (
    <section className="hours gold-card" aria-labelledby="hours-title">
      <ClockIcon className="hours__icon" />
      <span className="hours__divider" aria-hidden="true" />
      <div className="hours__body">
        <h2 id="hours-title">Working Hours</h2>
        <ul>
          {hours.map((h) => (
            <li key={h.days}>
              <span className="hours__days">{h.days}</span>
              <span className="hours__time">{h.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ───── SocialLinks ─────
function SocialLinks({ links }) {
  const items = [
    { key: 'facebook', label: 'Facebook', href: links.facebook, Icon: FacebookIcon },
    { key: 'whatsapp', label: 'WhatsApp', href: links.whatsapp, Icon: WhatsAppIcon },
    { key: 'instagram', label: 'Instagram', href: links.instagram, Icon: InstagramIcon },
    { key: 'tiktok', label: 'TikTok', href: links.tiktok, Icon: TikTokIcon },
  ];
  return (
    <nav className="social" aria-label="Social media">
      {items.map(({ key, label, href, Icon }) => (
        <a key={key} className={`social__btn social__btn--${key}`} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
          <Icon />
        </a>
      ))}
    </nav>
  );
}

// ───── SaveContact ─────
function SaveContact({ config }) {
  return (
    <button type="button" className="save" onClick={() => downloadVCard(config)}>
      <PersonPlusIcon className="save__icon" />
      <span>Save Contact</span>
    </button>
  );
}

// ───── Footer ─────
function Footer() {
  return (
    <footer className="footer" aria-hidden="true">
      <svg viewBox="0 0 400 40" preserveAspectRatio="none">
        <defs>
          <linearGradient id="footGold" x1="0" x2="1">
            <stop offset="0" stopColor="#A67C00" /><stop offset=".5" stopColor="#F5D580" /><stop offset="1" stopColor="#A67C00" />
          </linearGradient>
        </defs>
        <path d="M0 12 C 100 40, 200 -6, 400 22" fill="none" stroke="url(#footGold)" strokeWidth="2.500" />
        <path d="M0 24 C 120 46, 240 4, 400 32" fill="none" stroke="#A67C00" strokeWidth="1" opacity=".6" />
      </svg>
    </footer>
  );
}

export { Header, OwnerProfile, BusinessIdentity, CallButton, LocationCard, WorkingHours, SocialLinks, SaveContact, Footer };
