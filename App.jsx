import { useEffect } from 'react';
import siteConfig from './siteConfig.js';
import { Header, OwnerProfile, BusinessIdentity, CallButton, LocationCard, WorkingHours, SocialLinks, SaveContact, Footer } from './components.jsx';

const cssVar = {
  bgPrimary: '--bg-primary', bgSecondary: '--bg-secondary', bgCard: '--bg-card',
  gold: '--gold', goldLight: '--gold-light', goldChampagne: '--gold-champagne',
  goldDark: '--gold-dark', textPrimary: '--text-primary', textSecondary: '--text-secondary',
};

export default function App() {
  useEffect(() => {
    const root = document.documentElement.style;
    Object.entries(siteConfig.theme).forEach(([k, v]) => cssVar[k] && root.setProperty(cssVar[k], v));
  }, []);

  return (
    <div className="page">
      <main className="card-shell">
        <Header cover={siteConfig.business.cover} alt={`${siteConfig.business.name} showroom`} />
        <div className="content">
          <OwnerProfile owner={siteConfig.owner} />
          <BusinessIdentity business={siteConfig.business} />
          <CallButton contact={siteConfig.contact} />
          <LocationCard url={siteConfig.location.mapsUrl} />
          <WorkingHours hours={siteConfig.hours} />
          <SocialLinks links={siteConfig.social} />
          <SaveContact config={siteConfig} />
        </div>
        <Footer />
      </main>
    </div>
  );
}
