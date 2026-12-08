import { SiteContent } from '@/models/content';
import { SystemSettings } from '@/models/settings';

// Tenant key used by the multi-site API (`/websites/{domain}/...`).
// Swap this when the 8Bits tenant is provisioned in the CMS.
export const WEBSITE_DOMAIN = '8bitsautomations.com';

// Provisional brand colour from the official logo. Change here only.
export const THEME_COLOR = '#F25C19';

const MEDIA = {
  hero: '/images/hero-smart-living.png',
  connected: '/images/hero-connected-spaces.png',
  story:
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
  smartHome:
    'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1600&q=80',
  surveillance:
    'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1600&q=80',
  accessControl:
    'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80',
  solar:
    'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1600&q=80',
  networking:
    'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1600&q=80',
};

export const WHATSAPP_LINK = 'https://wa.me/2349026781111';

export const SITE_CONTENT: SiteContent = {
  home: {
    hero: {
      overline: 'Intelligent spaces. Effortless living.',
      title: 'One system.|Infinite control.',
      body: 'Smart automation, security, reliable power and high-speed connectivity — thoughtfully engineered for Nigerian homes and businesses.',
      image: MEDIA.hero,
      buttons: [
        { title: 'Explore our services', href: '/services' },
        { title: 'Plan your project', href: '/contact' },
      ],
      items: [
        {
          subtitle: 'Smart living',
          title: 'One system.|Infinite control.',
          body: 'Lighting, scenes, curtains and climate working together from a single app — designed around how you actually live.',
          image: MEDIA.hero,
          buttons: [
            { title: 'Explore smart home', href: '/services/smart-home' },
            { title: 'Plan your project', href: '/contact' },
          ],
        },
        {
          subtitle: 'Intelligent security',
          title: 'Eyes on|every corner.',
          body: 'CCTV, smart locks and access control installed with clean routing and engineered so there are no blind spots.',
          image: MEDIA.surveillance,
          buttons: [
            { title: 'Explore surveillance', href: '/services/surveillance' },
            { title: 'Talk to us', href: '/contact' },
          ],
        },
        {
          subtitle: 'Reliable energy',
          title: 'Power that|never blinks.',
          body: 'Solar and backup power sized for your real load, so the lights, cameras and network stay on through every outage.',
          image: MEDIA.solar,
          buttons: [
            { title: 'Explore solar power', href: '/services/solar' },
            { title: 'Request a quote', href: '/contact' },
          ],
        },
        {
          subtitle: 'Connected spaces',
          title: 'Connected|from day one.',
          body: 'Structured cabling, enterprise Wi-Fi and Starlink alignment that keep every room and every device online.',
          image: MEDIA.connected,
          buttons: [
            { title: 'Explore networking', href: '/services/networking' },
            { title: 'Plan your project', href: '/contact' },
          ],
        },
        {
          title: '5',
          body: 'Integrated disciplines. One expert partner.',
        },
      ],
    },
    strip: {
      title: '',
      body: '',
      items: [
        { title: 'Smart homes', body: '' },
        { title: 'Intelligent security', body: '' },
        { title: 'Reliable energy', body: '' },
        { title: 'Connected spaces', body: '' },
      ],
    },
    services: {
      overline: 'What we do',
      title: 'Everything connected. Everything considered.',
      body: 'No handoffs between disconnected vendors. We design your power, security, automation and network as one complete system.',
    },
    story: {
      overline: 'About 8Bits',
      title: 'Technology should make a space feel simpler—not more complicated.',
      subtitle:
        '“The goal isn’t to fill a home with technology. It’s to create a space that’s secure, convenient, and built around the people living in it.”',
      body: 'We bring smart automation, CCTV, access control, solar power and enterprise networking under one roof. Every cable, camera and control is planned to communicate seamlessly and stay dependable when it matters.',
      image: MEDIA.story,
      buttons: [{ title: 'Our story', href: '/about' }],
      items: [{ title: 'Abuja', body: 'Designed here. Deployed nationwide.' }],
    },
    process: {
      overline: 'Our process',
      title: 'From first visit to final handover.',
      body: 'A clear, engineering-led workflow means no guesswork, no fragmented systems and no surprises.',
      items: [
        {
          subtitle: '01',
          title: 'Inspect & understand',
          body: 'We assess your property, plans, blind spots, power load and internet coverage.',
          image: '/images/process/inspect.png',
        },
        {
          subtitle: '02',
          title: 'Design your system',
          body: 'A tailored blueprint places every cable, camera, switch and solar panel with intention.',
          image: '/images/process/design.png',
        },
        {
          subtitle: '03',
          title: 'Install with precision',
          body: 'Our technicians deliver neat routing, clean mounting and careful configuration.',
          image: '/images/process/install.png',
        },
        {
          subtitle: '04',
          title: 'Test, hand over & train',
          body: 'We stress-test the system and make sure you can operate it with confidence.',
          image: '/images/process/handover.png',
        },
      ],
    },
    packages: {
      overline: 'Smart home packages',
      title: 'A clear starting point for every space.',
      body: 'Every property is different. Choose a tier, then let us tailor the final system to your layout and priorities.',
      items: [
        {
          title: 'Basic package',
          subtitle: '₦800,000',
          body: 'For apartments, starter homes and focused upgrades.',
          features: [
            'Essential smart lighting & switches',
            'Core mobile app control',
            'Foundational security integration',
            'System handover & training',
          ],
          buttons: [{ title: 'Request a quote', href: '/contact' }],
        },
        {
          title: 'Premium package',
          subtitle: '₦1,500,000',
          body: 'For multi-bedroom flats and standard duplexes.',
          features: [
            'Multi-room smart switches',
            'Automated curtain control',
            'Smart door lock integration',
            'Enhanced CCTV coverage',
          ],
          buttons: [{ title: 'Request a quote', href: '/contact' }],
        },
        {
          title: 'Executive package',
          subtitle: '₦3,000,000+',
          body: 'For luxury homes, large duplexes and commercial spaces.',
          features: [
            'Full-property automation',
            'Voice-controlled scenes',
            'Multi-lens surveillance',
            'Integrated power & network resilience',
          ],
          buttons: [{ title: 'Request a quote', href: '/contact' }],
        },
      ],
    },
    insights: {
      overline: 'Ideas & guidance',
      title: 'Smarter decisions start here.',
      body: '',
      items: [
        {
          subtitle: 'Smart Living',
          title: 'A smarter home is not about more gadgets',
          body: 'The best automation disappears into daily life. Here is how we design around people, routines and real needs.',
          href: '/blog',
        },
        {
          subtitle: 'Security',
          title: 'Building surveillance that stays online',
          body: 'Power cuts and weak connectivity should not create blind spots. Solar cameras and resilient networks change the equation.',
          href: '/blog',
        },
        {
          subtitle: 'Connectivity',
          title: 'Why every smart building starts with a strong network',
          body: 'From proper cable planning to Starlink alignment, reliable connectivity is the foundation every connected device depends on.',
          href: '/blog',
        },
      ],
    },
    cta: {
      overline: 'Ready when you are',
      title: 'Let’s make your space work smarter.',
      body: '',
      buttons: [{ title: 'Start on WhatsApp', href: WHATSAPP_LINK }],
    },
  },
  services: {
    section1: {
      overline: 'Our services',
      title: 'Five disciplines.|One expert partner.',
      body: 'Automation, surveillance, access control, power and connectivity designed as a single, dependable system.',
      buttons: [
        { title: 'Plan your project', href: '/contact' },
        { title: 'Talk on WhatsApp', href: WHATSAPP_LINK },
      ],
    },
    'smart-home': {
      overline: '01',
      title: 'Smart Home Automation',
      subtitle:
        'Lighting, curtains, climate and everyday routines—working together from one simple app.',
      body: 'We design automation around how you actually live: scenes for mornings and evenings, lighting that follows the day, curtains that close on schedule and climate that is ready before you are. Everything runs from one app, with wall switches and voice control where they make sense.',
      image: MEDIA.smartHome,
      items: [
        {
          title: 'Lighting & scenes',
          body: 'Smart switches, dimming and one-tap scenes for arrivals, evenings and away mode.',
        },
        {
          title: 'Curtains & climate',
          body: 'Motorised curtains, smart AC control and schedules that keep the house comfortable.',
        },
        {
          title: 'App & voice control',
          body: 'One clean interface across rooms, with voice control for the moments you need it.',
        },
      ],
      buttons: [
        { title: 'Plan your project', href: '/contact' },
        { title: 'Get a quote', href: WHATSAPP_LINK },
      ],
    },
    surveillance: {
      overline: '02',
      title: 'CCTV & Surveillance',
      subtitle:
        'Clear, always-on security designed for Nigerian power and connectivity realities.',
      body: 'We plan camera positions around real sightlines, not catalogue photos. Recorders, storage and remote viewing are set up to stay available through power cuts and weak internet, so you can check in from anywhere without surprises.',
      image: MEDIA.surveillance,
      items: [
        {
          title: 'Blind-spot planning',
          body: 'Camera placement mapped to entrances, perimeters and high-value areas.',
        },
        {
          title: 'Backup power',
          body: 'NVRs and cameras kept online through outages with UPS and inverter support.',
        },
        {
          title: 'Remote viewing',
          body: 'Secure phone access to live and recorded footage, wherever you are.',
        },
      ],
      buttons: [
        { title: 'Plan your project', href: '/contact' },
        { title: 'Get a quote', href: WHATSAPP_LINK },
      ],
    },
    'access-control': {
      overline: '03',
      title: 'Smart Access Control',
      subtitle:
        'Keyless, auditable entry for homes, estates and modern workplaces.',
      body: 'From smart door locks to gate intercoms and estate access, we build entry systems with a clear audit trail, controlled permissions and a fallback for when the power or network drops.',
      image: MEDIA.accessControl,
      items: [
        {
          title: 'Smart locks',
          body: 'Fingerprint, PIN, card and app entry with time-limited guest access.',
        },
        {
          title: 'Gate & intercom',
          body: 'Video intercom and remote gate release for homes and estates.',
        },
        {
          title: 'Access records',
          body: 'See who came in, when, and through which door or gate.',
        },
      ],
      buttons: [
        { title: 'Plan your project', href: '/contact' },
        { title: 'Get a quote', href: WHATSAPP_LINK },
      ],
    },
    solar: {
      overline: '04',
      title: 'Solar & Inverter Systems',
      subtitle:
        'Reliable backup power that keeps your comfort, security and business running.',
      body: 'We size solar and inverter systems around your actual load — not rough guesses. Panels, batteries and changeover are designed to protect the circuits that matter most: security, connectivity, lighting and essential business equipment.',
      image: MEDIA.solar,
      items: [
        {
          title: 'Load assessment',
          body: 'A clear power budget before any panel or battery is specified.',
        },
        {
          title: 'Panels & batteries',
          body: 'Right-sized solar arrays and storage for your daily energy needs.',
        },
        {
          title: 'Clean changeover',
          body: 'Safe, tidy wiring with essential circuits prioritised during outages.',
        },
      ],
      buttons: [
        { title: 'Plan your project', href: '/contact' },
        { title: 'Get a quote', href: WHATSAPP_LINK },
      ],
    },
    networking: {
      overline: '05',
      title: 'Networking & Starlink',
      subtitle:
        'Fast, dependable connectivity—from one room to every floor and remote site.',
      body: 'Every connected system depends on the network underneath it. We plan cabling, access points, routers and Starlink installation so coverage is strong where it is needed, with clean cable management and documentation you can hand to any technician.',
      image: MEDIA.networking,
      items: [
        {
          title: 'Structured cabling',
          body: 'Neat, labelled cabling for data, cameras and access points.',
        },
        {
          title: 'Whole-space Wi-Fi',
          body: 'Access points placed for real coverage, not just one strong room.',
        },
        {
          title: 'Starlink setup',
          body: 'Professional mounting, alignment and network integration.',
        },
      ],
      buttons: [
        { title: 'Plan your project', href: '/contact' },
        { title: 'Get a quote', href: WHATSAPP_LINK },
      ],
    },
  },
  about: {
    section1: {
      overline: 'About 8Bits',
      title: 'We make intelligent spaces feel effortless.',
      body: '8Bits Automations designs, installs and supports connected systems for homes, estates and businesses across Nigeria — from the first cable to the final handover.',
      buttons: [{ title: 'Work with us', href: '/contact' }],
    },
    story: {
      overline: 'Who we are',
      title: 'Built on engineering, not guesswork.',
      subtitle:
        '“We treat automation as infrastructure. It should be planned, documented and dependable.”',
      body: 'We started in Abuja with a simple frustration: too many smart installations were a collection of apps and devices that did not speak to each other. So we built a team that plans power, security, automation and connectivity together — with one blueprint, one installation standard and one point of support.',
      image: MEDIA.story,
      items: [{ title: 'Abuja based', body: 'Deployed nationwide.' }],
    },
    values: {
      overline: 'What guides us',
      title: 'Secure. Convenient. Connected.',
      body: 'The same three ideas shape every system we design and every handover we make.',
      items: [
        {
          title: 'One partner',
          body: 'Power, security, automation and network planned and supported by one accountable team.',
        },
        {
          title: 'Designed for the people',
          body: 'Technology that fits routines and disappears into daily life instead of adding complexity.',
        },
        {
          title: 'Built for Nigeria',
          body: 'Systems engineered to stay useful through power cuts, heat and unpredictable connectivity.',
        },
      ],
    },
    audience: {
      overline: 'Who we serve',
      title: 'Spaces we make smarter.',
      body: 'From a single apartment to a multi-building estate, the scope changes but the standard does not.',
      items: [
        { title: 'Private residences', body: '' },
        { title: 'Luxury duplexes', body: '' },
        { title: 'Estates & gated communities', body: '' },
        { title: 'Offices & retail', body: '' },
        { title: 'Short-let apartments', body: '' },
        { title: 'New build projects', body: '' },
      ],
    },
  },
  contact: {
    section1: {
      overline: 'Contact',
      title: 'Let’s plan your smart space.',
      body: 'Tell us about your property and what you want to achieve. We will come back with a clear next step — usually a short call or a site visit.',
    },
    intro: {
      overline: 'Start here',
      title: 'A short conversation is enough to begin.',
      body: 'Share your location, the systems you are considering and any timeline you have in mind. If you already have drawings or a contractor on site, even better.',
    },
    faq: {
      overline: 'FAQ',
      title: 'Questions, answered.',
      body: 'If your question is not here, send it through the form and we will reply directly.',
      items: [
        {
          title: 'How long does an installation take?',
          body: 'Most homes take between one and five working days depending on scope. Larger estates and commercial projects are scheduled after a site assessment.',
        },
        {
          title: 'Can you work with my existing devices?',
          body: 'Often, yes. We assess what you already own and keep what is reliable rather than replacing everything by default.',
        },
        {
          title: 'Do you support the system after handover?',
          body: 'Yes. We document every installation and offer ongoing support, maintenance and upgrades.',
        },
        {
          title: 'Do you work outside Abuja?',
          body: 'We are based in Abuja and deploy nationwide for projects that fit our scope.',
        },
      ],
    },
  },
  blog: {
    section1: {
      overline: 'Blog',
      title: 'Ideas for smarter, safer spaces.',
      body: 'Practical guidance on automation, security, power and connectivity — written for people making real decisions about their property.',
    },
  },
  termsOfService: {
    section1: {
      overline: 'Legal',
      title: 'Terms of Service',
      body: 'These terms govern your use of the 8Bits Automations website and any information or enquiries submitted through it.',
    },
    policies: {
      title: 'Using this website',
      body: 'By browsing this site you agree to the terms below.',
      items: [
        {
          title: 'Website content',
          body: 'Content is provided for general information about our services. Packages, prices and specifications are indicative and are confirmed only in a written quotation.',
        },
        {
          title: 'Enquiries and quotations',
          body: 'Submitting an enquiry does not create a contract. A project begins only after scope, pricing and timelines are agreed in writing.',
        },
        {
          title: 'Intellectual property',
          body: 'The 8Bits Automations name, logo and site content may not be copied or reused without permission.',
        },
        {
          title: 'Limitation of liability',
          body: 'We aim to keep the site accurate and available, but we do not guarantee uninterrupted access or that all information is error-free.',
        },
      ],
    },
  },
  privacyPolicy: {
    section1: {
      overline: 'Legal',
      title: 'Privacy Policy',
      body: 'How 8Bits Automations collects, uses and protects the information you share with us.',
    },
    policies: {
      title: 'Your information',
      body: 'We keep this simple: we collect what we need to respond to you and deliver our services.',
      items: [
        {
          title: 'What we collect',
          body: 'When you contact us we may collect your name, email address, phone number, property location and the details of your enquiry.',
        },
        {
          title: 'How we use it',
          body: 'Your information is used to respond to enquiries, prepare quotations and deliver or support installations. We do not sell your data.',
        },
        {
          title: 'Who can see it',
          body: 'Only team members who need the information to serve you can access it. We may use trusted service providers for hosting and communications.',
        },
        {
          title: 'Your choices',
          body: 'You can ask us to update or delete the information you have shared by contacting us using the details on this site.',
        },
      ],
    },
  },
};

const SITE_URL = `https://${WEBSITE_DOMAIN}`;

export const SYSTEM_SETTINGS: SystemSettings = {
  siteName: '8Bits Automations',
  siteDescription:
    'Smart home automation, CCTV surveillance, access control, solar and inverter systems, networking and Starlink installation in Abuja, Nigeria.',
  siteLogo: `${SITE_URL}/images/logo.svg`,
  siteIcon: `${SITE_URL}/images/icon.svg`,
  siteUrl: SITE_URL,
  siteSlogan: 'Intelligent Spaces. Effortless Living.',
  siteGraphImage: `${SITE_URL}/images/8bits_automations-logo.jpg`,
  siteKeywords: [
    '8Bits Automations',
    'smart home automation Abuja',
    'CCTV installation Abuja',
    'access control Nigeria',
    'solar and inverter systems',
    'Starlink installation Abuja',
    'home networking Nigeria',
    'smart security',
    'Abuja automation company',
  ],
  siteAuthor: '8Bits Automations',
  siteLocale: 'en_NG',
  siteType: 'website',
  ogTitle: '8Bits Automations | Intelligent Spaces, Effortless Living',
  ogDescription:
    'Smart automation, security, reliable power and high-speed connectivity — thoughtfully engineered for Nigerian homes and businesses.',
  ogImage: `${SITE_URL}/images/8bits_automations-logo.jpg`,
  ogImageAlt: '8Bits Automations',
  twitterCard: 'summary_large_image',
  twitterSite: '',
  twitterCreator: '',
  twitterTitle: '8Bits Automations | Intelligent Spaces, Effortless Living',
  twitterDescription:
    'Smart automation, security, reliable power and high-speed connectivity for Nigerian homes and businesses.',
  twitterImage: `${SITE_URL}/images/8bits_automations-logo.jpg`,
  maintenanceMode: false,
  headerLinks: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    {
      label: 'Services',
      href: '/services',
      dropdown: [
        { label: 'Smart Home Automation', href: '/services/smart-home' },
        { label: 'CCTV & Surveillance', href: '/services/surveillance' },
        { label: 'Smart Access Control', href: '/services/access-control' },
        { label: 'Solar & Inverter Systems', href: '/services/solar' },
        { label: 'Networking & Starlink', href: '/services/networking' },
      ],
    },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
    { label: 'Get a quote', href: WHATSAPP_LINK, isButton: true },
  ],
  footerLinks: [
    {
      section: 'Solutions',
      links: [
        { label: 'Smart Home Automation', href: '/services/smart-home' },
        { label: 'CCTV & Surveillance', href: '/services/surveillance' },
        { label: 'Smart Access Control', href: '/services/access-control' },
        { label: 'Solar & Inverter Systems', href: '/services/solar' },
        { label: 'Networking & Starlink', href: '/services/networking' },
      ],
    },
    {
      section: 'Company',
      links: [
        { label: 'About us', href: '/about' },
        { label: 'Our services', href: '/services' },
        { label: 'Blog', href: '/blog' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      section: 'Contact Us',
      links: [],
    },
  ],
  socialLinks: [
    {
      label: 'Instagram',
      href: 'https://instagram.com/8bits_automations',
      target: '_blank',
    },
    {
      label: 'WhatsApp',
      href: WHATSAPP_LINK,
      target: '_blank',
    },
  ],
  contact: {
    email: '8bitsautomations@gmail.com',
    phones: ['+234 902 678 1111'],
    whatsappPhone: '2349026781111',
    addresses: [
      {
        country: 'Nigeria',
        phone: '+234 902 678 1111',
        address:
          'Suite B1, DBF Plaza, 132 First Avenue, FHA Lugbe, Abuja, Nigeria',
      },
    ],
    map: '',
  },
};
