export const services = [
  ['Performance Marketing', '/services/performance-marketing'],
  ['Lead Generation', '/services/lead-generation'],
  ['Social Media Marketing', '/services/social-media-marketing'],
  ['SEO', '/services/seo'],
  ['Website Development', '/services/website-development'],
  ['Branding & Creative Design', '/services/branding-creative-design'],
  ['Marketing Automation', '/services/marketing-automation'],
  ['CRM & Lead Management', '/services/crm-lead-management'],
] as const;

export const company = [
  ['About Us', '/about'],
  ['Our Approach', '/about#approach'],
  ['Our Work', '/work'],
  ['Careers', '/careers'],
  ['Insights', '/insights'],
  ['Contact Us', '/contact'],
] as const;

export const industries = [
  ['Residential Real Estate', '/industries/residential'],
  ['Commercial Real Estate', '/industries/commercial'],
  ['Luxury Properties', '/industries/luxury'],
  ['Builders & Developers', '/industries/developers'],
  ['Channel Partners', '/industries/channel-partners'],
  ['Real Estate Brokers', '/industries/brokers'],
] as const;

export const navigation = [
  ['Home', '/'],
  ['About Us', '/about'],
  ['Services', '/services'],
  ['Industries', '/industries'],
  ['Our Work', '/work'],
  ['Insights', '/insights'],
  ['Contact Us', '/contact'],
] as const;

// Replace null with the verified social profile URL when available.
export const social = [
  { name: 'LinkedIn', url: null as string | null, icon: 'linkedin' },
  { name: 'Instagram', url: null as string | null, icon: 'instagram' },
  { name: 'Facebook', url: null as string | null, icon: 'facebook' },
  { name: 'YouTube', url: null as string | null, icon: 'youtube' },
];
