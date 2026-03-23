export interface HostingPlan {
  name: string;
  tagline: string;
  priceMonthly: number | null;
  priceAnnual: number | null;
  highlight: boolean;
  features: string[];
  cta: string;
  link: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  initials: string;
  text: string;
}

export interface FooterLink {
  text: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface TLDItem {
  ext: string;
  register: number;
  renew: number;
  transfer: number;
}

export interface SiteContent {
  topbar: {
    promoText: string;
    promoCode: string;
    phone: string;
    email: string;
  };
  navbar: {
    ctaText: string;
    ctaLink: string;
    loginText: string;
    loginLink: string;
  };
  hero: {
    badgeText: string;
    headline1: string;
    headline2: string;
    headline3: string;
    subtitle: string;
    ctaPrimaryText: string;
    ctaPrimaryLink: string;
    ctaSecondaryText: string;
    ctaSecondaryLink: string;
    uptimeBadge: string;
    speedBadge: string;
    featureItems: string[];
  };
  hostingPlans: {
    sectionTitle: string;
    sectionSubtitle: string;
    plans: HostingPlan[];
  };
  cta: {
    title: string;
    subtitle: string;
    ctaPrimaryText: string;
    ctaPrimaryLink: string;
    ctaSecondaryText: string;
    ctaSecondaryLink: string;
  };
  testimonials: {
    sectionTitle: string;
    sectionSubtitle: string;
    statRating: string;
    statCustomers: string;
    statRenewal: string;
    items: TestimonialItem[];
  };
  footer: {
    tagline: string;
    twitterLink: string;
    facebookLink: string;
    instagramLink: string;
    linkedinLink: string;
    githubLink: string;
    copyright: string;
    columns: FooterColumn[];
  };
  contact: {
    phone: string;
    email: string;
    liveChat: string;
    ticketLink: string;
  };
  domains: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      primaryText: string;
      primaryLink: string;
      secondaryText: string;
      secondaryLink: string;
    };
    tldSection: { title: string; subtitle: string };
    tlds: TLDItem[];
    featuresSection: { title: string; subtitle: string };
    featureItems: { title: string; desc: string }[];
    whySection: { title: string; subtitle: string; items: string[] };
    ctaSection: {
      title: string;
      subtitle: string;
      primaryText: string;
      primaryLink: string;
      secondaryText: string;
      secondaryLink: string;
    };
  };
  sharedHosting: {
    hero: {
      badge: string;
      title1: string;
      title2: string;
      subtitle: string;
      primaryText: string;
      primaryLink: string;
      secondaryText: string;
      secondaryLink: string;
      features: string[];
    };
    plansSection: { title: string; subtitle: string };
    plans: HostingPlan[];
    cta: {
      title: string;
      subtitle: string;
      primaryText: string;
      primaryLink: string;
      secondaryText: string;
      secondaryLink: string;
    };
  };
  vpsHosting: {
    hero: {
      badge: string;
      title1: string;
      title2: string;
      subtitle: string;
      primaryText: string;
      primaryLink: string;
      secondaryText: string;
      secondaryLink: string;
      features: string[];
    };
    plansSection: { title: string; subtitle: string };
    plans: HostingPlan[];
    cta: {
      title: string;
      subtitle: string;
      primaryText: string;
      primaryLink: string;
      secondaryText: string;
      secondaryLink: string;
    };
  };
  wordpressHosting: {
    hero: {
      badge: string;
      title1: string;
      title2: string;
      subtitle: string;
      primaryText: string;
      primaryLink: string;
      secondaryText: string;
      secondaryLink: string;
      features: string[];
    };
    plansSection: { title: string; subtitle: string };
    plans: HostingPlan[];
    cta: {
      title: string;
      subtitle: string;
      primaryText: string;
      primaryLink: string;
      secondaryText: string;
      secondaryLink: string;
    };
  };
  resellerHosting: {
    hero: {
      badge: string;
      title1: string;
      title2: string;
      subtitle: string;
      primaryText: string;
      primaryLink: string;
      secondaryText: string;
      secondaryLink: string;
      features: string[];
    };
    plansSection: { title: string; subtitle: string };
    plans: HostingPlan[];
    cta: {
      title: string;
      subtitle: string;
      primaryText: string;
      primaryLink: string;
      secondaryText: string;
      secondaryLink: string;
    };
  };
  pages: {
    about: { heroTitle: string; heroSubtitle: string; mission: string };
    contact: { heroTitle: string; heroSubtitle: string };
  };
  adminPassword: string;
}

export const defaultContent: SiteContent = {
  topbar: {
    promoText: "🚀 Get 50% OFF Shared Hosting this month! Use code HOST50 at checkout.",
    promoCode: "HOST50",
    phone: "+92 3354515891",
    email: "technical@ajhoster.com",
  },
  navbar: {
    ctaText: "Get Started",
    ctaLink: "https://clientarea.ajhoster.com",
    loginText: "Login",
    loginLink: "https://clientarea.ajhoster.com",
  },
  hero: {
    badgeText: "All Systems Operational",
    headline1: "Launch Your",
    headline2: "Website on the",
    headline3: "World's Fastest Grid",
    subtitle: "Enterprise-grade LiteSpeed servers across 6 global data centers. NVMe SSD, free SSL, and 99.9% uptime — all starting from ₨829/mo.",
    ctaPrimaryText: "Get Started Today",
    ctaPrimaryLink: "#hosting-plans",
    ctaSecondaryText: "View All Plans",
    ctaSecondaryLink: "#hosting-plans",
    uptimeBadge: "99.98% Uptime",
    speedBadge: "5× Faster Loading",
    featureItems: [
      "Enterprise LiteSpeed Servers",
      "NVMe SSD Storage",
      "99.9% Uptime SLA",
      "Free SSL Certificate",
      "Daily Auto Backups",
      "One-Click WordPress",
    ],
  },
  hostingPlans: {
    sectionTitle: "Simple, Transparent Pricing",
    sectionSubtitle: "No hidden fees. No price hikes. Pick the plan that grows with you — all backed by our 30-day money-back guarantee.",
    plans: [
      { name: "Starter", tagline: "Personal sites & blogs", priceMonthly: 829, priceAnnual: 580, highlight: false, features: ["1 Website", "5 GB NVMe SSD", "Unlimited Bandwidth", "Free SSL Certificate", "5 Email Accounts", "cPanel Included"], cta: "Get Started", link: "https://clientarea.ajhoster.com/index.php?rp=/store/shared-hosting" },
      { name: "Business", tagline: "Ideal for growing businesses", priceMonthly: 1665, priceAnnual: 1165, highlight: true, features: ["10 Websites", "50 GB NVMe SSD", "Unlimited Bandwidth", "Free SSL + Free Domain", "Unlimited Emails", "Daily Backups"], cta: "Get Started", link: "https://clientarea.ajhoster.com/index.php?rp=/store/shared-hosting" },
      { name: "Pro", tagline: "Agencies & power users", priceMonthly: 2775, priceAnnual: 1942, highlight: false, features: ["Unlimited Websites", "200 GB NVMe SSD", "Unlimited Bandwidth", "Free SSL + Free Domain", "Priority Support", "Advanced Backups"], cta: "Get Started", link: "https://clientarea.ajhoster.com/index.php?rp=/store/shared-hosting" },
      { name: "Enterprise", tagline: "Custom solutions at scale", priceMonthly: null, priceAnnual: null, highlight: false, features: ["Unlimited Websites", "Unlimited Storage", "Unlimited Bandwidth", "Wildcard SSL", "Dedicated Account Manager", "Custom SLA & Solutions"], cta: "Contact Sales", link: "https://clientarea.ajhoster.com/contact.php" },
    ],
  },
  cta: {
    title: "Ready to Launch?",
    subtitle: "Join 100,000+ websites powered by Ajhoster. Get started in minutes with our high-performance infrastructure.",
    ctaPrimaryText: "Start Hosting Today",
    ctaPrimaryLink: "#hosting-plans",
    ctaSecondaryText: "Talk to an Expert",
    ctaSecondaryLink: "/contact",
  },
  testimonials: {
    sectionTitle: "What Our Customers Say",
    sectionSubtitle: "Don't just take our word for it. Hear from people who use Ajhoster every day.",
    statRating: "4.9★",
    statCustomers: "10,000+",
    statRenewal: "98%",
    items: [
      { name: "Sarah Johnson", role: "E-commerce Founder", initials: "SJ", text: "Moving our store to Ajhoster was the best decision. Pages load in under 1 second now. LiteSpeed dropped our page load times from 3.2s to under 1s. Sales increased naturally." },
      { name: "Michael Chen", role: "Web Developer", initials: "MC", text: "As an agency owner, I host over 40 client sites here. The cPanel, daily backups, and stellar 24/7 support team make my life so much easier. Can't recommend enough." },
      { name: "Ayesha Khan", role: "Tech Blogger", initials: "AK", text: "I experienced frequent downtimes with my previous host. Since switching to Ajhoster 2 years ago, I haven't seen a single minute of downtime. Absolutely brilliant service." },
      { name: "Ali Hassan", role: "WordPress Developer", initials: "AH", text: "I manage 30+ client sites on Ajhoster. cPanel, daily backups, and the fact I can contact a real human at 3am makes my work so much easier. Migration was flawless." },
    ],
  },
  footer: {
    tagline: "Enterprise-grade web hosting solutions for businesses of all sizes. Built on next-generation infrastructure, delivering lightning-fast speeds and 24/7 expert support.",
    twitterLink: "#",
    facebookLink: "#",
    instagramLink: "#",
    linkedinLink: "#",
    githubLink: "#",
    copyright: "Ajhoster.com",
    columns: [
      {
        title: "Hosting",
        links: [
          { text: "Shared Hosting", href: "/hosting/shared" },
          { text: "VPS Hosting", href: "/hosting/vps" },
          { text: "WordPress Hosting", href: "/hosting/wordpress" },
          { text: "Reseller Hosting", href: "/hosting/reseller" },
        ],
      },
      {
        title: "Domains",
        links: [
          { text: "Domain Registration", href: "/domains" },
          { text: "Domain Transfer", href: "/domains" },
          { text: "Domain Pricing", href: "/domains" },
          { text: "Top-Level Domains", href: "/domains" },
        ],
      },
      {
        title: "Company",
        links: [
          { text: "About Us", href: "/about" },
          { text: "Contact Support", href: "/contact" },
          { text: "Privacy Policy", href: "/privacy" },
          { text: "Terms of Service", href: "/terms" },
        ],
      },
    ],
  },
  contact: {
    phone: "+92 335 4515891",
    email: "technical@ajhoster.com",
    liveChat: "https://clientarea.ajhoster.com",
    ticketLink: "https://clientarea.ajhoster.com/submitticket.php",
  },
  domains: {
    hero: {
      badge: "Register in 60 Seconds",
      title: "Find Your Perfect\nDomain Name",
      subtitle: "Search from hundreds of domain extensions. Free WHOIS privacy, DNS management, and auto-renewal on every domain.",
      primaryText: "Search Domains",
      primaryLink: "https://clientarea.ajhoster.com/cart.php?a=add&domain=register",
      secondaryText: "Transfer a Domain",
      secondaryLink: "https://clientarea.ajhoster.com/cart.php?a=add&domain=transfer",
    },
    tldSection: {
      title: "Competitive Domain Pricing",
      subtitle: "Transparent pricing with no hidden renewal hikes. All prices include free WHOIS privacy.",
    },
    tlds: [
      { ext: ".com", register: 2775, renew: 3610, transfer: 2775 },
      { ext: ".net", register: 3333, renew: 3889, transfer: 3333 },
      { ext: ".org", register: 3055, renew: 3610, transfer: 3055 },
      { ext: ".pk", register: 1387, renew: 1664, transfer: 1387 },
      { ext: ".store", register: 831, renew: 8330, transfer: 831 },
      { ext: ".online", register: 553, renew: 6942, transfer: 553 },
      { ext: ".io", register: 11110, renew: 12497, transfer: 11110 },
      { ext: ".co", register: 5555, renew: 6942, transfer: 5555 },
    ],
    featuresSection: {
      title: "Everything Included with Every Domain",
      subtitle: "No extra charges. No surprise fees. Just a domain with all the tools you need.",
    },
    featureItems: [
      { title: "Free WHOIS Privacy", desc: "Your personal information stays hidden from public WHOIS lookups at no extra cost." },
      { title: "DNS Management", desc: "Full control over your DNS records — A, CNAME, MX, TXT, SRV and more via an intuitive dashboard." },
      { title: "Auto-Renewal", desc: "Never lose your domain by accident. Enable auto-renewal and we'll take care of the rest." },
      { title: "Domain Forwarding", desc: "Redirect your domain to any URL — with or without path forwarding, masked or unmasked." },
      { title: "Email Forwarding", desc: "Create unlimited email aliases for your domain and forward them to any mailbox." },
      { title: "Domain Lock", desc: "Protect your domain from unauthorized transfers with a one-click registrar lock." },
    ],
    whySection: {
      title: "Why Register with Ajhoster?",
      subtitle: "We're a trusted registrar with thousands of domains under management.",
      items: [
        "Transparent pricing — no surprise renewal increases",
        "Free WHOIS privacy on every domain",
        "Manage domains & hosting in one place",
        "24/7 support from real domain experts",
        "Instant registration — your domain is live in seconds",
        "Easy domain transfers with zero downtime",
        "All major TLDs and hundreds of new extensions",
        "30-day money-back guarantee on new registrations",
      ],
    },
    ctaSection: {
      title: "Register Your Domain Today",
      subtitle: "Start with a .com from ₨2,775/year. No hidden fees, no price hikes at renewal.",
      primaryText: "Search Available Domains",
      primaryLink: "https://clientarea.ajhoster.com/cart.php?a=add&domain=register",
      secondaryText: "Transfer Your Domain",
      secondaryLink: "https://clientarea.ajhoster.com/cart.php?a=add&domain=transfer",
    },
  },
  sharedHosting: {
    hero: {
      badge: "LiteSpeed Powered",
      title1: "Blazing-Fast",
      title2: "Shared Hosting",
      subtitle: "Enterprise-grade LiteSpeed servers, NVMe SSD storage, free SSL & cPanel — everything you need to launch and grow.",
      primaryText: "Get Started Now",
      primaryLink: "https://clientarea.ajhoster.com/index.php?rp=/store/shared-hosting",
      secondaryText: "View All Plans",
      secondaryLink: "#shared-plans",
      features: ["Free SSL Certificate", "cPanel Included", "99.9% Uptime SLA", "24/7 Live Support", "Daily Backups", "30-Day Refund"],
    },
    plansSection: { title: "Shared Hosting Plans", subtitle: "All plans include cPanel, free SSL, LiteSpeed web server, and 30-day money-back guarantee." },
    plans: [
      { name: "Starter", tagline: "Personal sites & blogs", priceMonthly: 829, priceAnnual: 580, highlight: false, features: ["1 Website", "5 GB NVMe SSD", "Unlimited Bandwidth", "Free SSL", "5 Email Accounts", "1 MySQL Database", "cPanel Included"], cta: "Get Started", link: "https://clientarea.ajhoster.com/index.php?rp=/store/shared-hosting" },
      { name: "Business", tagline: "Growing businesses", priceMonthly: 1665, priceAnnual: 1165, highlight: true, features: ["10 Websites", "50 GB NVMe SSD", "Unlimited Bandwidth", "Free SSL + Domain", "Unlimited Emails", "10 MySQL Databases", "Daily Backups"], cta: "Get Started", link: "https://clientarea.ajhoster.com/index.php?rp=/store/shared-hosting" },
      { name: "Pro", tagline: "Agencies & power users", priceMonthly: 2775, priceAnnual: 1942, highlight: false, features: ["Unlimited Websites", "200 GB NVMe SSD", "Unlimited Bandwidth", "Free SSL + Domain", "Unlimited Emails", "Unlimited Databases", "Priority Support"], cta: "Get Started", link: "https://clientarea.ajhoster.com/index.php?rp=/store/shared-hosting" },
      { name: "Enterprise", tagline: "Custom solutions at scale", priceMonthly: null, priceAnnual: null, highlight: false, features: ["Unlimited Everything", "Dedicated Resources", "Wildcard SSL", "Dedicated IP", "Custom Solutions", "Dedicated Account Mgr"], cta: "Contact Sales", link: "https://clientarea.ajhoster.com/contact.php" },
    ],
    cta: { title: "Launch Your Website Today", subtitle: "Join 500,000+ websites powered by Ajhoster's LiteSpeed infrastructure. Setup in under 5 minutes.", primaryText: "Start Hosting Today", primaryLink: "https://clientarea.ajhoster.com/index.php?rp=/store/shared-hosting", secondaryText: "Talk to an Expert", secondaryLink: "https://clientarea.ajhoster.com/contact.php" },
  },
  vpsHosting: {
    hero: {
      badge: "Full Root Access",
      title1: "Powerful VPS",
      title2: "Cloud Servers",
      subtitle: "Dedicated vCPUs, guaranteed RAM, NVMe SSD storage, and full root access. Scale instantly as your traffic grows.",
      primaryText: "Deploy VPS Now",
      primaryLink: "https://clientarea.ajhoster.com/index.php?rp=/store/vps-hosting",
      secondaryText: "View Plans",
      secondaryLink: "#vps-plans",
      features: ["Full Root Access", "NVMe SSD Storage", "Dedicated vCPUs", "Guaranteed RAM", "Custom OS Images", "1 Gbps Network"],
    },
    plansSection: { title: "VPS Hosting Plans", subtitle: "Fully managed or self-managed VPS with AMD EPYC CPUs, DDR5 RAM, and pure NVMe SSD storage." },
    plans: [
      { name: "VPS-1", tagline: "Entry level VPS", priceMonthly: 2775, priceAnnual: 1942, highlight: false, features: ["1 vCPU", "2 GB RAM", "50 GB NVMe", "2 TB Bandwidth", "1 IPv4 Address", "Full Root Access"], cta: "Deploy Now", link: "https://clientarea.ajhoster.com/index.php?rp=/store/vps-hosting" },
      { name: "VPS-2", tagline: "Most popular VPS", priceMonthly: 5555, priceAnnual: 3888, highlight: true, features: ["2 vCPU", "4 GB RAM", "100 GB NVMe", "4 TB Bandwidth", "1 IPv4 Address", "Full Root Access"], cta: "Deploy Now", link: "https://clientarea.ajhoster.com/index.php?rp=/store/vps-hosting" },
      { name: "VPS-3", tagline: "High performance", priceMonthly: 11110, priceAnnual: 7778, highlight: false, features: ["4 vCPU", "8 GB RAM", "200 GB NVMe", "8 TB Bandwidth", "1 IPv4 Address", "Dedicated Support"], cta: "Deploy Now", link: "https://clientarea.ajhoster.com/index.php?rp=/store/vps-hosting" },
      { name: "VPS-4", tagline: "Maximum power", priceMonthly: 22220, priceAnnual: 15554, highlight: false, features: ["8 vCPU", "16 GB RAM", "400 GB NVMe", "16 TB Bandwidth", "2 IPv4 Addresses", "Priority Support"], cta: "Deploy Now", link: "https://clientarea.ajhoster.com/index.php?rp=/store/vps-hosting" },
    ],
    cta: { title: "Deploy Your VPS in Seconds", subtitle: "Full root access, AMD EPYC CPU, DDR5 RAM and NVMe SSD — all in one click.", primaryText: "Deploy VPS Now", primaryLink: "https://clientarea.ajhoster.com/index.php?rp=/store/vps-hosting", secondaryText: "Talk to an Expert", secondaryLink: "https://clientarea.ajhoster.com/contact.php" },
  },
  wordpressHosting: {
    hero: {
      badge: "WordPress Optimized",
      title1: "Managed",
      title2: "WordPress Hosting",
      subtitle: "Pre-configured for WordPress with LiteSpeed Cache, auto-updates, staging environments, and one-click installs. Blazing-fast from day one.",
      primaryText: "Start WordPress Site",
      primaryLink: "https://clientarea.ajhoster.com/index.php?rp=/store/wordpress-hosting",
      secondaryText: "View Plans",
      secondaryLink: "#wp-plans",
      features: ["1-Click WordPress Install", "LiteSpeed Cache Plugin", "Staging Environment", "Auto WordPress Updates", "Free SSL + CDN", "Daily Backups"],
    },
    plansSection: { title: "WordPress Plans Built for Speed", subtitle: "All plans pre-configured with LiteSpeed Cache, object caching, and WordPress-optimized PHP settings." },
    plans: [
      { name: "WP Starter", tagline: "Single WordPress site", priceMonthly: 1110, priceAnnual: 776, highlight: false, features: ["1 WP Site", "10 GB NVMe", "Free SSL", "1-Click Install", "LiteSpeed Cache", "Auto Updates"], cta: "Get Started", link: "https://clientarea.ajhoster.com/index.php?rp=/store/wordpress-hosting" },
      { name: "WP Business", tagline: "Multiple sites & staging", priceMonthly: 1942, priceAnnual: 1359, highlight: true, features: ["5 WP Sites", "50 GB NVMe", "Free SSL + Domain", "Staging Environment", "Daily Backups", "Advanced Cache"], cta: "Get Started", link: "https://clientarea.ajhoster.com/index.php?rp=/store/wordpress-hosting" },
      { name: "WP Agency", tagline: "Agencies & developers", priceMonthly: 4167, priceAnnual: 2917, highlight: false, features: ["Unlimited WP Sites", "200 GB NVMe", "Free SSL + Domain", "Staging + Dev", "Priority Support", "WP-CLI Access"], cta: "Get Started", link: "https://clientarea.ajhoster.com/index.php?rp=/store/wordpress-hosting" },
      { name: "WP Managed", tagline: "Full managed service", priceMonthly: 8330, priceAnnual: 5830, highlight: false, features: ["Unlimited WP Sites", "500 GB NVMe", "Wildcard SSL", "Full Management", "Malware Removal", "Dedicated Support"], cta: "Get Started", link: "https://clientarea.ajhoster.com/index.php?rp=/store/wordpress-hosting" },
    ],
    cta: { title: "Launch Your WordPress Site Today", subtitle: "Pre-optimized WordPress hosting with LiteSpeed Cache. Your site will load in under 1 second.", primaryText: "Start WordPress Today", primaryLink: "https://clientarea.ajhoster.com/index.php?rp=/store/wordpress-hosting", secondaryText: "Talk to an Expert", secondaryLink: "https://clientarea.ajhoster.com/contact.php" },
  },
  resellerHosting: {
    hero: {
      badge: "White Label Hosting",
      title1: "Start Your Own",
      title2: "Hosting Business",
      subtitle: "Resell LiteSpeed-powered hosting under your own brand. White-label cPanel/WHM, your logo, your pricing — we handle the infrastructure.",
      primaryText: "Start Reselling Today",
      primaryLink: "https://clientarea.ajhoster.com/index.php?rp=/store/reseller-hosting",
      secondaryText: "View Plans",
      secondaryLink: "#reseller-plans",
      features: ["White Label cPanel/WHM", "Your Own Brand & Logo", "WHMCS Billing Included", "100% Private Label", "Unlimited Sub-domains", "Free SSL for All Clients"],
    },
    plansSection: { title: "Reseller Plans Built for Profit", subtitle: "All plans include white-label branding. You set your own prices and keep 100% of the profit." },
    plans: [
      { name: "Bronze", tagline: "Start your hosting business", priceMonthly: 5555, priceAnnual: 3888, highlight: false, features: ["20 cPanel Accounts", "50 GB NVMe", "500 GB Bandwidth", "White Label cPanel", "Free SSL for Clients", "Email Hosting"], cta: "Start Reselling", link: "https://clientarea.ajhoster.com/index.php?rp=/store/reseller-hosting" },
      { name: "Silver", tagline: "Growing reseller business", priceMonthly: 8330, priceAnnual: 5830, highlight: true, features: ["50 cPanel Accounts", "100 GB NVMe", "1 TB Bandwidth", "White Label cPanel/WHM", "Free SSL for Clients", "WHMCS Integration"], cta: "Start Reselling", link: "https://clientarea.ajhoster.com/index.php?rp=/store/reseller-hosting" },
      { name: "Gold", tagline: "Established resellers", priceMonthly: 13888, priceAnnual: 9722, highlight: false, features: ["100 cPanel Accounts", "250 GB NVMe", "3 TB Bandwidth", "White Label cPanel/WHM", "Free SSL for All", "WHMCS + Billing"], cta: "Start Reselling", link: "https://clientarea.ajhoster.com/index.php?rp=/store/reseller-hosting" },
      { name: "Platinum", tagline: "Maximum scale", priceMonthly: 27775, priceAnnual: 19442, highlight: false, features: ["Unlimited Accounts", "Unlimited NVMe", "Unlimited Bandwidth", "Full White Label", "Free SSL + Domain", "Custom WHMCS Theme"], cta: "Start Reselling", link: "https://clientarea.ajhoster.com/index.php?rp=/store/reseller-hosting" },
    ],
    cta: { title: "Start Your Hosting Business Today", subtitle: "White-label hosting infrastructure ready in minutes. Your brand, your clients, your profits.", primaryText: "Start Reselling Today", primaryLink: "https://clientarea.ajhoster.com/index.php?rp=/store/reseller-hosting", secondaryText: "Talk to an Expert", secondaryLink: "https://clientarea.ajhoster.com/contact.php" },
  },
  pages: {
    about: {
      heroTitle: "The Team Behind Your Uptime",
      heroSubtitle: "We're a passionate team of hosting engineers, developers, and support specialists committed to making the web faster.",
      mission: "Our mission is to provide reliable, affordable, and fast web hosting to businesses worldwide.",
    },
    contact: {
      heroTitle: "We're Here to Help You",
      heroSubtitle: "Our expert support team is online around the clock. Choose how you'd like to reach us.",
    },
  },
  adminPassword: "ajhoster@admin",
};
