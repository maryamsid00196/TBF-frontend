export type Feature = { title: string; text: string }
export type Block = {
  id: string
  label: string
  title: string
  description: string
  features: Feature[]
  idealFor: string
  serviceInterest: string
  /** Optional link to a dedicated page that covers this block in depth. */
  more?: { to: string; label: string }
}

export type Faq = { q: string; a: string }
export type Step = { title: string; text: string }

export type ServiceContent = {
  name: string
  label: string
  title: string
  highlight: string
  description: string
  accent: string
  stats: [string, string][]
  blocks: Block[]
  cta: string
  /** SEO title tag and meta description for this page. */
  seoTitle: string
  seoDescription: string
  /** schema.org Service name and type. */
  serviceType: string
  /** Long-form intro under the hero: the main keyword-bearing copy. */
  intro: { heading: string; paragraphs: string[] }
  process?: { heading: string; steps: Step[] }
  faqs: Faq[]
  /** Slugs of related service pages to link at the bottom. */
  related: string[]
}

/** Order used in navigation, the sitemap and the services index. */
export const SERVICE_SLUGS = ['ai-automation', 'website-development', 'media', 'software-development'] as const

export const CONTENT: Record<string, ServiceContent> = {
  'software-development': {
    name: 'Software & AI',
    label: 'Software & AI',
    title: 'Software that',
    highlight: 'works while you sleep.',
    description:
      'AI pipelines, web platforms and mobile apps built around how your business actually runs. We design, build, launch and keep improving them.',
    accent: '#22d3ee',
    stats: [
      ['7/7', 'pipelines running daily'],
      ['4+', 'channels automated'],
      ['End-to-end', 'design to launch'],
    ],
    cta: 'Have a process that should run itself?',
    seoTitle: 'Software Development Company in Dubai | AI, Web & Mobile Apps | TBG',
    seoDescription:
      'Custom software development in Dubai: AI automation, websites, web apps and iOS/Android apps. Time Business Group designs, builds, launches and supports them.',
    serviceType: 'Software development',
    intro: {
      heading: 'A software development company in Dubai that builds for how you actually work',
      paragraphs: [
        'Time Business Group (TBG) is a software development company in Dubai. Our engineers build AI automation, websites, web apps and mobile apps for businesses in the UAE, the USA and Asia, and we have been delivering software for clients since 2010.',
        'Off-the-shelf tools rarely fit a growing business. We start from your real process, the steps your team repeats every day, then design software that removes the manual work around it. That can be an AI pipeline that publishes your content, a quote builder your sales team uses on site, a client portal, or an app your customers install.',
        'Every project is delivered by one team, from design to launch, and you own the code, the accounts and the data when we hand it over.',
      ],
    },
    faqs: [
      {
        q: 'What kind of software does Time Business Group build?',
        a: 'We build AI automation and agents, marketing websites, e-commerce stores, web apps such as booking systems, quote builders, client portals and admin dashboards, and iOS and Android mobile apps.',
      },
      {
        q: 'Do you only work with businesses in Dubai?',
        a: 'No. We are based in Dubai and work with many UAE businesses, and we also deliver projects for clients in the USA and Asia. Most of the work runs remotely with regular video check-ins.',
      },
      {
        q: 'Who owns the code and the data?',
        a: 'You do. At handover you receive the source code, admin access to every account and documentation for how the system works.',
      },
      {
        q: 'Do you support the software after launch?',
        a: 'Yes. We offer ongoing support and improvement after launch, including monitoring, fixes, updates and new features as your business grows.',
      },
    ],
    related: ['ai-automation', 'website-development', 'media'],
    blocks: [
      {
        id: 'ai',
        label: 'AI & Automation',
        title: 'AI Pipelines & Automation',
        description:
          'Turn repetitive work into systems that run themselves, from content production to reporting to customer replies.',
        features: [
          { title: 'Content & marketing pipelines', text: 'Footage in, branded posts out, published daily across every channel.' },
          { title: 'Process automation', text: 'Bots that fill sheets, post updates, chase follow-ups and log every run.' },
          { title: 'AI agents & assistants', text: 'Chat and WhatsApp assistants trained on your services, prices and tone.' },
          { title: 'Document & data AI', text: 'Invoices, receipts and forms read automatically and turned into clean data.' },
          { title: 'Analytics & scorecards', text: 'Weekly dashboards that pull rankings, reviews and sales into one view.' },
        ],
        idealFor: 'Teams losing hours every week to manual, repeatable work.',
        serviceInterest: 'Software Development - AI',
        more: { to: '/services/ai-automation', label: 'Explore AI automation' },
      },
      {
        id: 'web',
        label: 'Web',
        title: 'Web Platforms',
        description: 'Fast, design-led websites and web apps that convert visitors and run your operations.',
        features: [
          { title: 'Marketing websites', text: 'Sites built to load fast, rank well and turn visitors into enquiries.' },
          { title: 'Web apps & portals', text: 'Client portals, booking systems, quote builders and internal tools.' },
          { title: 'Dashboards & admin panels', text: 'Live data, role-based access and reports your team will actually use.' },
          { title: 'E-commerce', text: 'Online stores with payments, inventory and delivery integrations.' },
          { title: 'APIs & integrations', text: 'Connect your CRM, accounting, WhatsApp and Google tools.' },
        ],
        idealFor: 'Businesses that have outgrown spreadsheets and template websites.',
        serviceInterest: 'Software Development - Web',
        more: { to: '/services/website-development', label: 'Explore website development' },
      },
      {
        id: 'mobile',
        label: 'Mobile',
        title: 'Mobile Apps',
        description: 'iOS and Android apps with a native feel, from first prototype to App Store launch.',
        features: [
          { title: 'Cross-platform & native', text: 'One codebase for iOS and Android, or fully native when performance demands it.' },
          { title: 'UX & product design', text: 'Clickable prototypes tested with real users before development starts.' },
          { title: 'Offline & performance', text: 'Apps that stay fast on slow networks and keep working offline.' },
          { title: 'Launch & growth', text: 'Store submission, analytics, push notifications and ongoing updates.' },
        ],
        idealFor: 'Startups launching a product and brands building customer apps.',
        serviceInterest: 'Software Development - Mobile',
      },
    ],
  },
  media: {
    name: 'Media Production',
    label: 'Media Production · Dubai',
    title: 'Media production that',
    highlight: 'people stop for.',
    description:
      'Time Business Group is a media production company in Dubai. We make commercials, brand films, CGI and AI video, photography and social media content in-house, from the first idea to the final post.',
    accent: '#c084fc',
    stats: [
      ['In-house', 'crew & editors'],
      ['CGI + AI', 'production'],
      ['Daily', 'social content'],
    ],
    cta: 'Ready for content that performs?',
    seoTitle: 'Media Production Company in Dubai | Video, CGI & Social Content | TBG',
    seoDescription:
      'Video and media production in Dubai: commercials, brand films, CGI and AI video, photography, editing and social media management, all in-house at Time Business Group.',
    serviceType: 'Video production',
    intro: {
      heading: 'Video and media production in Dubai, from concept to the final post',
      paragraphs: [
        'Time Business Group is a full-service media production company in Dubai. One in-house team handles the whole job: the idea and script, the shoot, editing and colour, CGI and visual effects, and the social media posts that put the finished work in front of your audience.',
        'We have produced campaign films, commercials and broadcast content for broadcasters, studios and nonprofits including Neo TV, Muslim Network TV, Artal Productions, Invar Studios, ICNA Relief and Justice For All. Our showreel includes commercials such as Power Horse: Car Chase, CGI product films and AI-generated content.',
        'Because we also build software, our media work does not stop at delivery. Our AI content pipeline turns one shoot into weeks of platform-ready reels, captions and posts, each checked before it goes live, so your production budget keeps working long after the shoot day.',
      ],
    },
    process: {
      heading: 'How a media production project runs',
      steps: [
        { title: 'Brief & concept', text: 'We learn your goal and audience, then pitch concepts, scripts and references.' },
        { title: 'Pre-production', text: 'Storyboards, shot lists, casting, locations and scheduling, all planned before a camera rolls.' },
        { title: 'Shoot', text: 'Our crew films with cinema cameras, lighting and sound, plus AI tools where they add value.' },
        { title: 'Post-production', text: 'Editing, colour grading, sound, motion graphics, CGI and VFX, with review rounds built in.' },
        { title: 'Delivery & distribution', text: 'Cut-downs for every platform, then posting and reporting if we manage your social media.' },
      ],
    },
    faqs: [
      {
        q: 'How much does video production cost in Dubai?',
        a: 'It depends on the length, crew size, locations, talent and how much post-production, CGI or animation is involved. A short social video costs far less than a multi-day commercial shoot. We give you a fixed, itemised quote after a free consultation, so you know the cost before anything starts.',
      },
      {
        q: 'How long does it take to produce a commercial?',
        a: 'Most of the time goes into planning and post-production rather than the shoot itself. Simple social content can be turned around quickly, while a commercial with CGI or several locations takes longer. We agree a timeline with you during pre-production and share progress at every stage.',
      },
      {
        q: 'Do you provide the crew and equipment?',
        a: 'Yes. Our in-house crew covers directing, cinematography, lighting, sound and editing, and we bring the cameras and equipment the shoot needs.',
      },
      {
        q: 'Do you produce CGI and AI-generated video?',
        a: 'Yes. We create 3D product renders, CGI ads, motion graphics and AI-generated scenes, either as stand-alone films or combined with live-action footage.',
      },
      {
        q: 'Can you manage our social media after the shoot?',
        a: 'Yes. We plan, edit and post content across Instagram, TikTok, YouTube and Google, using our AI content pipeline to keep a steady flow of posts from your footage library.',
      },
      {
        q: 'Do you work with brands outside Dubai?',
        a: 'Yes. We are based in Dubai and also work with clients in the USA and Asia. Post-production, CGI and social media work can be delivered fully remotely.',
      },
    ],
    related: ['ai-automation', 'website-development', 'software-development'],
    blocks: [
      {
        id: 'pre-production',
        label: 'Pre-production',
        title: 'Concept & Pre-production',
        description: 'Every great piece starts on paper. We shape the idea before a camera rolls.',
        features: [
          { title: 'Creative concepts', text: 'Campaign ideas built around your audience and your goal.' },
          { title: 'Scriptwriting', text: 'Scripts, voice-overs and hooks written for each platform.' },
          { title: 'Storyboards & shot lists', text: 'Every frame planned so shoot days run on time and on budget.' },
        ],
        idealFor: 'Brand launches, campaigns and product films.',
        serviceInterest: 'Media - Pre-production',
      },
      {
        id: 'production',
        label: 'Production',
        title: 'Production',
        description: 'Professional crews, cinema cameras and AI tools where they add real value.',
        features: [
          { title: 'Cinematography', text: 'Commercials, brand films and short-form content shot to broadcast standard.' },
          { title: 'Photography', text: 'Product, property, food and portrait photography.' },
          { title: 'AI video & imagery', text: 'AI-generated scenes and visuals that would be impossible or costly to film.' },
          { title: 'Sound recording', text: 'Clean on-set audio, voice-over recording and podcasts.' },
        ],
        idealFor: 'Brands that need premium footage without agency overheads.',
        serviceInterest: 'Media - Production',
      },
      {
        id: 'post-production',
        label: 'Post-production',
        title: 'Post-production, CGI & VFX',
        description: 'Where raw footage becomes a finished film.',
        features: [
          { title: 'Editing', text: 'Pacing, story and platform-specific cuts from a single shoot.' },
          { title: 'Colour grading', text: 'A consistent cinematic look across every deliverable.' },
          { title: 'CGI & 3D', text: 'Product renders, 3D animation and CGI ads like the ones in our showreel.' },
          { title: 'Motion graphics & VFX', text: 'Animated titles, effects and compositing.' },
        ],
        idealFor: 'Ads, product launches and anything that needs to look world-class.',
        serviceInterest: 'Media - Post-production',
      },
      {
        id: 'graphic-design',
        label: 'Design',
        title: 'Brand & Graphic Design',
        description: 'Visual identities that look consistent everywhere your brand appears.',
        features: [
          { title: 'Brand identity', text: 'Logos, colour, typography and brand guidelines.' },
          { title: 'Marketing creative', text: 'Campaign key visuals, ads and print.' },
          { title: 'Social templates', text: 'Branded templates your team can reuse every week.' },
        ],
        idealFor: 'New businesses and brands ready for a refresh.',
        serviceInterest: 'Media - Graphic Design',
      },
      {
        id: 'social-media',
        label: 'Social',
        title: 'Social Media Management',
        description:
          'Daily content and growth across Instagram, TikTok, YouTube and Google, powered by our AI content pipeline.',
        features: [
          { title: 'Daily posting', text: 'A steady stream of reels and posts, each checked before it goes live.' },
          { title: 'Paid ads', text: 'Meta, TikTok and Google campaigns tracked to leads and sales.' },
          { title: 'SEO & Google Business', text: 'Local search and Maps visibility so customers find you first.' },
          { title: 'Influencer partnerships', text: 'Creator outreach, briefs and collaboration management.' },
        ],
        idealFor: 'Local businesses that want to be visible every day without the effort.',
        serviceInterest: 'Media - Social Media Management',
      },
    ],
  },
  'ai-automation': {
    name: 'AI Automation',
    label: 'AI Automation Agency · Dubai',
    title: 'AI automation that',
    highlight: 'runs your business.',
    description:
      'Time Business Group is an AI automation agency in Dubai. We build AI pipelines, agents and workflow automations that take repetitive work off your team: content, reporting, customer replies and data entry.',
    accent: '#22d3ee',
    stats: [
      ['7/7', 'days our pipelines run'],
      ['4+', 'channels published automatically'],
      ['100%', 'of outputs checked before going live'],
    ],
    cta: 'Have a process that should run itself?',
    seoTitle: 'AI Automation Agency in Dubai | AI Agents & Workflow Automation | TBG',
    seoDescription:
      'AI automation in Dubai and the UAE: AI content pipelines, WhatsApp and customer-reply agents, document AI and workflow automation, built and run by Time Business Group.',
    serviceType: 'AI automation',
    intro: {
      heading: 'AI automation for businesses in Dubai and the UAE',
      paragraphs: [
        'Most businesses lose hours every week to work that follows the same steps every time: copying data between tools, posting content, chasing follow-ups, answering the same customer questions and building the same weekly report. AI automation turns those steps into a system that runs on its own, with checks built in so nothing goes out wrong.',
        'Time Business Group builds and runs these systems in production. Our own content pipeline pulls in real footage, cuts branded reels with AI, writes captions in the brand\'s voice, checks every file, publishes to Instagram, TikTok, YouTube and Google every day, and logs every live link to a tracking sheet. We bring the same approach to your operations.',
        'Every automation is built around how your team already works and connected to the tools you already use, such as Google Sheets, WhatsApp, your CRM and your accounting software. You get monitoring and alerts if anything fails, documentation, and full ownership of the system.',
      ],
    },
    process: {
      heading: 'How we build an AI automation',
      steps: [
        { title: 'Process audit', text: 'We map the repetitive work in your business and pick the automations with the biggest time savings.' },
        { title: 'Prototype', text: 'A working version on your real data, so you can see the result before committing to the full build.' },
        { title: 'Build & connect', text: 'We connect the automation to your tools, add quality checks and test it against real cases.' },
        { title: 'Launch & monitor', text: 'It goes live with logging and alerts, so you know every run succeeded or why it did not.' },
        { title: 'Improve', text: 'We review results with you and extend the automation as your needs grow.' },
      ],
    },
    faqs: [
      {
        q: 'What is AI automation?',
        a: 'AI automation uses software and AI models to complete tasks that would normally need a person, such as reading documents, writing replies, editing content or moving data between systems. Unlike simple rule-based automation, AI can handle unstructured inputs like emails, images, videos and chat messages.',
      },
      {
        q: 'Which business processes can be automated with AI?',
        a: 'Common examples are social media content production and posting, replying to customer enquiries on WhatsApp and email, responding to reviews, reading invoices and receipts into your accounting system, qualifying leads, updating spreadsheets and CRMs, and producing weekly performance reports.',
      },
      {
        q: 'How much does AI automation cost in Dubai?',
        a: 'Cost depends on how many steps and systems are involved. Automating a single workflow costs far less than a multi-channel content pipeline. We start with a free consultation, then give you a fixed quote for a clearly scoped first automation, so you can see the return before expanding.',
      },
      {
        q: 'How long does it take to build an AI automation?',
        a: 'A focused, single-workflow automation is much quicker to deliver than a multi-step pipeline. We build in stages, starting with a prototype on your real data, so you see working results early rather than waiting for one big launch.',
      },
      {
        q: 'Will AI automation replace my staff?',
        a: 'Usually it removes the repetitive part of their job, not the job. Your team keeps control of decisions and approvals while the automation handles the copying, formatting, posting and chasing.',
      },
      {
        q: 'Can you automate WhatsApp, Instagram and Google Business Profile?',
        a: 'Yes. We build WhatsApp reply assistants and automate publishing to Instagram, TikTok, YouTube and Google Business Profile, within each platform\'s rules.',
      },
      {
        q: 'Who owns the automation and the data?',
        a: 'You do. We build on accounts you own wherever possible and hand over access, documentation and code at the end of the project.',
      },
    ],
    related: ['website-development', 'media', 'software-development'],
    blocks: [
      {
        id: 'pipelines',
        label: 'Content',
        title: 'AI Content & Marketing Pipelines',
        description: 'Footage in, branded posts out. A production line that creates, checks and publishes your content every day.',
        features: [
          { title: 'Reels from real footage', text: 'AI cuts branded reels and photo posts from your shoot library.' },
          { title: 'Captions in your voice', text: 'Platform-ready captions and hashtags written in your brand tone.' },
          { title: 'Multi-channel publishing', text: 'Posted to Instagram, TikTok, YouTube and Google on schedule.' },
          { title: 'Quality checks', text: 'Every file reviewed against your rules before it can go live.' },
        ],
        idealFor: 'Brands that need daily content without a full in-house content team.',
        serviceInterest: 'AI Automation - Content pipeline',
      },
      {
        id: 'agents',
        label: 'Agents',
        title: 'AI Agents & WhatsApp Assistants',
        description: 'Assistants trained on your services, prices and tone that answer customers and qualify leads around the clock.',
        features: [
          { title: 'Customer reply agents', text: 'Instant answers on WhatsApp, Instagram and email, handed to your team when needed.' },
          { title: 'Lead qualification', text: 'Collects the details your sales team needs and logs every lead.' },
          { title: 'Review responders', text: 'On-brand replies to Google and social reviews.' },
          { title: 'Internal assistants', text: 'Answers your team\'s questions from your own documents and data.' },
        ],
        idealFor: 'Businesses that get more messages than their team can answer quickly.',
        serviceInterest: 'AI Automation - Agents',
      },
      {
        id: 'workflows',
        label: 'Workflows',
        title: 'Workflow & Process Automation',
        description: 'The back-office work that eats your week, done automatically and logged.',
        features: [
          { title: 'Document AI', text: 'Invoices, receipts and forms read automatically into clean data.' },
          { title: 'Reporting & scorecards', text: 'Weekly dashboards that pull rankings, reviews and sales into one view.' },
          { title: 'Data sync', text: 'Sheets, CRM and accounting kept in step without copy and paste.' },
          { title: 'Follow-ups & reminders', text: 'Bots that chase, remind and update so nothing slips.' },
          { title: 'Integrations & APIs', text: 'Connects WhatsApp, Google Workspace, CRMs, accounting tools and custom systems.' },
        ],
        idealFor: 'Operations and finance teams stuck in spreadsheets.',
        serviceInterest: 'AI Automation - Workflows',
      },
    ],
  },
  'website-development': {
    name: 'Website Development',
    label: 'Website Design & Development · Dubai',
    title: 'Websites built to',
    highlight: 'rank, load fast and convert.',
    description:
      'Time Business Group designs and develops websites and web apps for businesses in Dubai and the UAE: fast marketing sites, e-commerce stores, booking systems, client portals and dashboards.',
    accent: '#818cf8',
    stats: [
      ['Custom', 'design, no templates'],
      ['SEO', 'built in from day one'],
      ['End-to-end', 'design to launch'],
    ],
    cta: 'Ready for a website that brings in business?',
    seoTitle: 'Website Design & Development in Dubai | Web Apps & E-commerce | TBG',
    seoDescription:
      'Website design and development in Dubai: custom business websites, e-commerce, web apps, portals and dashboards, built fast and SEO-ready by Time Business Group.',
    serviceType: 'Website development',
    intro: {
      heading: 'Website design and development in Dubai',
      paragraphs: [
        'For most customers, your website is the first real impression of your business. Time Business Group designs and develops custom websites for businesses in Dubai and across the UAE, built to load fast, rank on Google and turn visitors into enquiries.',
        'We design every site around your customers and your offer rather than a theme, then build it with search in mind from the first line of code: clean page structure, unique titles and descriptions, structured data, a sitemap and fast loading on mobile. Enquiries go straight to WhatsApp, email or your CRM.',
        'When a website is not enough, we build web apps: booking systems, quote builders, client portals, admin panels and dashboards that replace spreadsheets and run part of your operations. Our media team can shoot the photos and video your site needs, so everything is produced in-house.',
      ],
    },
    process: {
      heading: 'How we build your website',
      steps: [
        { title: 'Discovery', text: 'Goals, audience, competitors and the pages and features your site needs.' },
        { title: 'Design', text: 'Page designs you review and approve before development starts.' },
        { title: 'Development', text: 'A fast, responsive build with a staging link so you can follow progress.' },
        { title: 'SEO & launch', text: 'Titles, schema, sitemap, analytics and Search Console set up before go-live.' },
        { title: 'Support', text: 'Updates, fixes and improvements after launch as your business grows.' },
      ],
    },
    faqs: [
      {
        q: 'How much does a website cost in Dubai?',
        a: 'It depends on the number of pages, custom features and integrations. A focused business website costs much less than an e-commerce store or a custom web app. We give you a fixed quote after a free consultation, with the scope written down so there are no surprises.',
      },
      {
        q: 'How long does it take to build a website?',
        a: 'A business website is far quicker than an e-commerce store or web app with custom features. We agree a timeline in discovery and share a staging link so you can see progress throughout.',
      },
      {
        q: 'Will my website be SEO-friendly?',
        a: 'Yes. Every site we build has unique page titles and descriptions, structured data, a sitemap, clean headings and fast mobile loading, and we connect Google Search Console and analytics at launch.',
      },
      {
        q: 'Do you build e-commerce websites?',
        a: 'Yes. We build online stores with product catalogues, online payments, inventory and delivery integrations.',
      },
      {
        q: 'Can I update the website myself?',
        a: 'Yes. Where you need to edit content regularly, we set up an easy admin area and show your team how to use it.',
      },
      {
        q: 'Do you offer website maintenance?',
        a: 'Yes. We offer ongoing support covering updates, fixes, new pages and features, and performance and SEO improvements.',
      },
      {
        q: 'Do you build web apps as well as websites?',
        a: 'Yes. We build booking systems, quote builders, client portals, admin panels and dashboards, and connect them to tools such as WhatsApp, Google Workspace and your CRM.',
      },
    ],
    related: ['ai-automation', 'media', 'software-development'],
    blocks: [
      {
        id: 'websites',
        label: 'Websites',
        title: 'Business & Marketing Websites',
        description: 'Custom-designed sites that explain what you do clearly and turn visitors into enquiries.',
        features: [
          { title: 'Custom design', text: 'Designed around your brand and customers, not a theme.' },
          { title: 'Mobile first', text: 'Fast and easy to use on the phones your customers browse on.' },
          { title: 'Lead capture', text: 'Enquiries routed to WhatsApp, email or your CRM.' },
          { title: 'Landing pages', text: 'Campaign pages built to convert paid traffic.' },
        ],
        idealFor: 'Service businesses that want more enquiries from their website.',
        serviceInterest: 'Website - Business website',
      },
      {
        id: 'ecommerce',
        label: 'E-commerce',
        title: 'E-commerce Websites',
        description: 'Online stores that are easy to shop and easy to run.',
        features: [
          { title: 'Product catalogues', text: 'Clear product pages with photos and video from our media team.' },
          { title: 'Payments', text: 'Online card payments and checkout built for conversion.' },
          { title: 'Inventory & orders', text: 'Stock, orders and customers managed in one place.' },
          { title: 'Delivery integrations', text: 'Shipping and delivery connected to your store.' },
        ],
        idealFor: 'Retail brands selling online in the UAE and beyond.',
        serviceInterest: 'Website - E-commerce',
      },
      {
        id: 'web-apps',
        label: 'Web apps',
        title: 'Web Apps, Portals & Dashboards',
        description: 'Custom tools that replace spreadsheets and run part of your operations.',
        features: [
          { title: 'Booking systems', text: 'Online booking and scheduling tied to your team\'s calendar.' },
          { title: 'Quote builders', text: 'Fast, consistent quotes your team can send from anywhere.' },
          { title: 'Client portals', text: 'Secure areas where clients see their projects, files and invoices.' },
          { title: 'Dashboards & admin panels', text: 'Live data and reports with role-based access.' },
        ],
        idealFor: 'Businesses that have outgrown spreadsheets and template tools.',
        serviceInterest: 'Website - Web app',
      },
      {
        id: 'seo',
        label: 'SEO',
        title: 'SEO & Performance Built In',
        description: 'A site that search engines and AI assistants can read, understand and recommend.',
        features: [
          { title: 'Technical SEO', text: 'Unique titles, clean headings, sitemaps and canonical URLs.' },
          { title: 'Structured data', text: 'Schema markup that tells Google and AI tools what your business does.' },
          { title: 'Speed', text: 'Optimised images and code for fast loading on mobile.' },
          { title: 'Local SEO', text: 'Google Business Profile and local signals so nearby customers find you.' },
        ],
        idealFor: 'Anyone who wants their website to be found, not just look good.',
        serviceInterest: 'Website - SEO',
      },
    ],
  },
}
