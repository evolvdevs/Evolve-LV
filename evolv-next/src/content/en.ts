import type { Content } from './types';

export const en: Content = {
  lang: 'en',
  dir: 'ltr',
  locale: 'en_US',
  meta: {
    home: {
      title: 'EVOLV Software Studio | Website Development for Businesses',
      description:
        'EVOLV Software Studio builds business websites, custom websites, landing pages and redesigns for companies in Egypt, Saudi Arabia, the UAE and international markets.',
    },
    services: {
      title: 'Web Development Services | EVOLV Software Studio',
      description:
        'Business websites, custom websites, landing pages, website redesign and responsive development. What each involves, the problem it solves and what you receive.',
    },
    work: {
      title: 'Selected Work | EVOLV Software Studio',
      description:
        'Projects by EVOLV Software Studio, clearly labeled as client work or concept projects.',
    },
    about: {
      title: 'About | EVOLV Software Studio',
      description:
        'EVOLV is a founder-led studio specializing in professional website development for businesses. Read about its approach and working principles.',
    },
    contact: {
      title: 'Contact | Start a Project | EVOLV Software Studio',
      description:
        'Send your project details to EVOLV Software Studio, or contact the studio directly by email or WhatsApp.',
    },
  },
  nav: {
    items: {
      home: 'Home',
      services: 'Services',
      work: 'Work',
      about: 'About',
      contact: 'Contact',
    },
    cta: 'Start a project',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    mainNav: 'Main navigation',
    switchLabel: 'العربية',
    switchAria: 'Switch to Arabic',
    skip: 'Skip to content',
  },
  brand: {
    descriptor: 'Website development studio',
    description:
      'EVOLV Software Studio designs and develops websites for businesses.',
  },
  hero: {
    headline: 'Websites built to bring you clients.',
    primaryCta: 'Start your project',
    secondaryCta: 'View work',
  },
  intro: {
    text: 'EVOLV Software Studio designs and develops websites for business owners in Egypt, Saudi Arabia, the UAE and international markets.',
    note: 'Founder-led. You work directly with the developer building your website.',
  },
  servicesOverview: {
    eyebrow: 'Services',
    title: 'Web development for businesses',
    items: [
      {
        id: 'business-websites',
        title: 'Business Websites',
        summary:
          'A professional website that presents your business and makes you easy to contact.',
      },
      {
        id: 'custom-websites',
        title: 'Custom Websites',
        summary:
          'A website designed and built around your requirements, not a template.',
      },
      {
        id: 'landing-pages',
        title: 'Landing Pages',
        summary: 'One focused page for a single service, offer or campaign.',
      },
      {
        id: 'website-redesign',
        title: 'Website Redesign',
        summary:
          'A new design and build for a website that no longer fits your business.',
      },
      {
        id: 'responsive-development',
        title: 'Responsive Development',
        summary:
          'Layouts that work properly on phones, tablets and desktops.',
      },
    ],
    cta: 'All services',
  },
  work: {
    eyebrow: 'Selected work',
    title: 'Projects',
    homeCta: 'All work',
    conceptTag: 'Concept project',
    project: {
      name: 'IRON HOUSE',
      type: 'Business website · Fitness center',
      description:
        'A self-initiated website concept for a fitness center. It demonstrates how EVOLV structures and builds a business website. It is not a client project.',
      cta: 'View live project',
    },
  },
  why: {
    eyebrow: 'Why EVOLV',
    title: 'What you get when you work with EVOLV',
    items: [
      {
        title: 'Direct communication',
        text: 'You talk to the developer building your website, from the first message to launch.',
      },
      {
        title: 'Planned around your business',
        text: 'Pages and content are structured around what you offer and how customers should contact you.',
      },
      {
        title: 'Built to be found and used',
        text: 'Responsive layouts, clean semantic code and SEO metadata are part of every build.',
      },
    ],
  },
  process: {
    eyebrow: 'Process',
    title: 'How a project works',
    steps: [
      {
        title: 'Discuss',
        text: 'You describe your business, your audience and what the website needs to do.',
      },
      {
        title: 'Plan',
        text: 'Pages, content and features are agreed before design starts.',
      },
      {
        title: 'Build',
        text: 'The website is designed and developed, and you review it as it progresses.',
      },
      {
        title: 'Launch',
        text: 'The website is tested on all screen sizes, deployed and handed over.',
      },
    ],
  },
  cta: {
    title: 'Tell us about your project.',
    button: 'Start a project',
    whatsapp: 'Message on WhatsApp',
    whatsappMessage: 'Hello EVOLV, I would like to discuss a website project.',
  },
  servicesPage: {
    eyebrow: 'Services',
    title: 'Web development',
    lead: 'EVOLV specializes in one thing: professional websites for businesses. These are the five kinds of website project it covers.',
    exampleLabel: 'Example',
    cta: 'Start a project',
    items: [
      {
        id: 'business-websites',
        title: 'Business Websites',
        summary: '',
        involvesLabel: 'What it involves',
        involves: [
          'Planning the pages around your services',
          'Design and development of the full website',
          'Contact routes: form, WhatsApp and email',
        ],
        problemLabel: 'Problem it addresses',
        problem:
          'Your business needs a professional online presence that explains what you offer and makes it easy to get in touch.',
        receiveLabel: 'What you receive',
        receive: [
          'A multi-page responsive website',
          'A contact form that delivers inquiries to your inbox',
          'On-page SEO setup',
          'Deployment and handover',
        ],
        example: 'IRON HOUSE (concept project)',
      },
      {
        id: 'custom-websites',
        title: 'Custom Websites',
        summary: '',
        involvesLabel: 'What it involves',
        involves: [
          'Defining your requirements and structure',
          'Design and code built for your brand, not adapted from a template',
        ],
        problemLabel: 'Problem it addresses',
        problem:
          'Template websites do not always fit your structure, your brand or the features you need.',
        receiveLabel: 'What you receive',
        receive: [
          'A custom design',
          'A website built with a modern framework',
          'A structure that is ready for new content',
        ],
      },
      {
        id: 'landing-pages',
        title: 'Landing Pages',
        summary: '',
        involvesLabel: 'What it involves',
        involves: [
          'One page built around one service, offer or campaign',
          'One clear action for the visitor',
        ],
        problemLabel: 'Problem it addresses',
        problem:
          'A general website can dilute a single message. A landing page gives visitors one thing to read and one thing to do.',
        receiveLabel: 'What you receive',
        receive: [
          'A single responsive page',
          'A contact or WhatsApp action',
          'Page metadata for search and sharing',
        ],
      },
      {
        id: 'website-redesign',
        title: 'Website Redesign',
        summary: '',
        involvesLabel: 'What it involves',
        involves: [
          'Reviewing your current website',
          'Restructuring content, then rebuilding the design and code',
        ],
        problemLabel: 'Problem it addresses',
        problem:
          'Your current website looks outdated, is hard to use on phones or no longer reflects your business.',
        receiveLabel: 'What you receive',
        receive: [
          'A new design and page structure',
          'A responsive rebuild',
          'Your existing content moved over',
        ],
      },
      {
        id: 'responsive-development',
        title: 'Responsive Development',
        summary: '',
        involvesLabel: 'What it involves',
        involves: [
          'Building layouts for phones, tablets, laptops and desktops',
          'Testing navigation, forms and text on each screen size',
        ],
        problemLabel: 'Problem it addresses',
        problem:
          'Visitors cannot use your website comfortably on some devices.',
        receiveLabel: 'What you receive',
        receive: [
          'Layouts tested across common screen sizes',
          'Touch-friendly navigation and forms',
          'Readable typography on small screens',
        ],
      },
    ],
  },
  workPage: {
    eyebrow: 'Work',
    title: 'Selected work',
    lead: 'Every project is labeled as client work or as a concept project.',
  },
  aboutPage: {
    eyebrow: 'About',
    title: 'About EVOLV Software Studio',
    lead: 'EVOLV is a founder-led studio specializing in professional website development for businesses.',
    sections: [
      {
        title: 'What EVOLV stands for',
        text: 'EVOLV builds one thing: business websites. A single specialization keeps the work consistent and the communication simple.',
      },
      {
        title: 'Approach',
        text: 'Each project starts with the business: what it sells, who it serves and how customers should reach it. The design and code follow from those answers.',
      },
      {
        title: 'Business requirements',
        text: 'A website has practical requirements: clear information, easy contact, correct display on every device and visibility in search. EVOLV treats these as requirements, not extras.',
      },
    ],
    principlesTitle: 'Working principles',
    principles: [
      {
        title: 'Clear scope',
        text: 'Pages and features are agreed before the build starts.',
      },
      {
        title: 'Direct communication',
        text: 'You speak to the person doing the work.',
      },
      {
        title: 'Careful execution',
        text: 'Every page is checked on phones, tablets and desktops.',
      },
      {
        title: 'Maintainable code',
        text: 'The website is built so it can be updated later.',
      },
    ],
    cta: 'Start a project',
  },
  contactPage: {
    eyebrow: 'Contact',
    title: 'Start a project',
    lead: 'Send the details below, or contact the studio directly.',
    detailsTitle: 'Direct contact',
    emailLabel: 'Email',
    whatsappLabel: 'WhatsApp',
    locationLabel: 'Location',
    location: 'Egypt',
    socialLabel: 'Follow',
    whatsappMessage: 'Hello EVOLV, I would like to discuss a website project.',
  },
  form: {
    name: 'Name',
    namePh: 'Your name',
    email: 'Email',
    emailPh: 'you@company.com',
    company: 'Company',
    companyPh: 'Company name',
    optional: 'optional',
    service: 'Service of interest',
    servicePh: 'Select a service',
    serviceOptions: [
      'Business Website',
      'Custom Website',
      'Landing Page',
      'Website Redesign',
      'Responsive Development',
      'Not sure yet',
    ],
    message: 'Project details',
    messagePh: 'What do you need, and what should the website do for your business?',
    submit: 'Send inquiry',
    sending: 'Sending…',
    successTitle: 'Message sent',
    success: "Your message has been sent successfully. We'll be in touch soon.",
    sendAnother: 'Send another message',
    errorTitle: 'Message not sent',
    error:
      'Your message could not be sent. Please try again, or contact us directly by email or WhatsApp.',
    notConfigured:
      'The contact form is not available right now. Please contact us directly by email or WhatsApp.',
    retry: 'Try again',
    tooFast: 'Please wait a moment before sending again.',
    errors: {
      name: 'Enter your name.',
      email: 'Enter a valid email address.',
      service: 'Select a service.',
      message: 'Describe your project in at least 10 characters.',
    },
    emailSubject: 'New Project Inquiry — EVOLV',
  },
  footer: {
    explore: 'Explore',
    contact: 'Contact',
    follow: 'Follow',
    rights: 'EVOLV Software Studio. All rights reserved.',
    linkedin: 'LinkedIn',
    instagram: 'Instagram',
  },
  whatsappFloat: {
    label: 'WhatsApp',
    aria: 'Chat with EVOLV on WhatsApp',
    message: 'Hello EVOLV, I would like to discuss a website project.',
  },
  notFound: {
    title: 'Page not found',
    text: 'This page does not exist or has moved.',
    home: 'Back to home',
  },
};
