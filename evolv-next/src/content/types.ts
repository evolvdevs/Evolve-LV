import type { Lang, RouteKey } from '@/lib/site';

export interface ServiceDetail {
  id: string;
  title: string;
  summary: string;
  involvesLabel: string;
  involves: string[];
  problemLabel: string;
  problem: string;
  receiveLabel: string;
  receive: string[];
  example?: string;
}

export interface Content {
  lang: Lang;
  dir: 'ltr' | 'rtl';
  locale: string;
  meta: Record<RouteKey, { title: string; description: string }>;
  nav: {
    items: Record<RouteKey, string>;
    cta: string;
    openMenu: string;
    closeMenu: string;
    mainNav: string;
    switchLabel: string;
    switchAria: string;
    skip: string;
  };
  brand: { descriptor: string; description: string };
  hero: { headline: string; primaryCta: string; secondaryCta: string };
  intro: { text: string; note: string };
  servicesOverview: {
    eyebrow: string;
    title: string;
    items: { id: string; title: string; summary: string }[];
    cta: string;
  };
  work: {
    eyebrow: string;
    title: string;
    homeCta: string;
    conceptTag: string;
    project: {
      name: string;
      type: string;
      description: string;
      cta: string;
    };
  };
  why: {
    eyebrow: string;
    title: string;
    items: { title: string; text: string }[];
  };
  process: {
    eyebrow: string;
    title: string;
    steps: { title: string; text: string }[];
  };
  faq: {
    eyebrow: string;
    title: string;
    items: { question: string; answer: string }[];
  };
  cta: { title: string; button: string; whatsapp: string; whatsappMessage: string };
  servicesPage: {
    eyebrow: string;
    title: string;
    lead: string;
    items: ServiceDetail[];
    exampleLabel: string;
    cta: string;
  };
  workPage: { eyebrow: string; title: string; lead: string };
  aboutPage: {
    eyebrow: string;
    title: string;
    lead: string;
    sections: { title: string; text: string }[];
    principlesTitle: string;
    principles: { title: string; text: string }[];
    cta: string;
  };
  contactPage: {
    eyebrow: string;
    title: string;
    lead: string;
    detailsTitle: string;
    emailLabel: string;
    whatsappLabel: string;
    locationLabel: string;
    location: string;
    socialLabel: string;
    whatsappMessage: string;
  };
  form: {
    name: string;
    namePh: string;
    email: string;
    emailPh: string;
    company: string;
    companyPh: string;
    optional: string;
    service: string;
    servicePh: string;
    serviceOptions: string[];
    message: string;
    messagePh: string;
    submit: string;
    sending: string;
    successTitle: string;
    success: string;
    sendAnother: string;
    errorTitle: string;
    error: string;
    notConfigured: string;
    retry: string;
    tooFast: string;
    errors: { name: string; email: string; service: string; message: string };
    emailSubject: string;
  };
  footer: {
    explore: string;
    contact: string;
    follow: string;
    rights: string;
    linkedin: string;
    instagram: string;
    x: string;
  };
  whatsappFloat: { label: string; aria: string; message: string };
  notFound: { title: string; text: string; home: string };
}
