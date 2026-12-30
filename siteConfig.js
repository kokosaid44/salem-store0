// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE ONLY to reuse the template for another client.
// ─────────────────────────────────────────────────────────────
import ownerImage from './owner.webp';
import logoImage from './logo.png';
import coverImage from './cover.webp';

const siteConfig = {
  owner: {
    name: 'Ahmed Salem',
    title: 'Founder & Owner',
    image: ownerImage,
  },
  business: {
    name: 'Salem Store',
    tagline: 'Smart Devices • Best Service',
    type: 'Mobile Phones & Smart Devices',
    logo: logoImage,
    cover: coverImage,
    country: 'Egypt',
    city: 'Mansoura',
  },
  contact: {
    callNumber: '+201050704079',
    callDisplay: '+20 10 50704079',
    whatsappNumber: '+201050704078',
    whatsappDisplay: '+20 10 50704078',
    vcardFileName: 'Salem-Store.vcf',
  },
  location: {
    mapsUrl: 'https://maps.app.goo.gl/AhZFxWazzMRD9CrRA?g_st=ac',
  },
  hours: [
    { days: 'Saturday – Thursday', time: '11:00 AM – 12:00 AM' },
    { days: 'Friday', time: '3:00 PM – 12:00 AM' },
  ],
  social: {
    facebook: 'https://www.facebook.com/share/1FFGbbT9ca/',
    whatsapp: 'https://wa.me/201050704078',
    instagram: 'https://www.instagram.com/salem_store_eg',
    tiktok: 'https://www.tiktok.com/@salem_store__',
  },
  theme: {
    bgPrimary: '#080808',
    bgSecondary: '#151515',
    bgCard: '#1C1C1C',
    gold: '#D4AF37',
    goldLight: '#F5D580',
    goldChampagne: '#E5C18A',
    goldDark: '#A67C00',
    textPrimary: '#FFFFFF',
    textSecondary: '#D1D1D1',
  },
};

export default siteConfig;
