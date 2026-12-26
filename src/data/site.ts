// Contact details and links used across the site. Leave a value empty to hide it.
export const contact = {
  email: 'gurkcollectibles@gmail.com',
  phone: '0452 324 727',
  abn: '53 572 749 891',
};
const intl = contact.phone.replace(/\s+/g, '').replace(/^0/, '+61');
export const telHref = `tel:${intl}`;
export const smsHref = `sms:${intl}?&body=${encodeURIComponent("Hi Shasank, I found Gurk Studio online. I'd like some help with ")}`;

export const links = {
  linkedin: 'https://www.linkedin.com/in/shasank-ghimire-8856b159/',
  gurkAnimation: 'https://www.youtube.com/@GurkAnimated',
  sketchbook: 'https://www.youtube.com/channel/UCAbdzmQ48pWI5TW4AaNeGZg',
  ebay: 'https://www.ebay.com.au/str/gurkcollectibles',
  shop: 'https://gurkcollectibles.com.au',
};

export const siteUrl = 'https://gurkstudio.com.au/';
