export const services = [
  {
    id: 'web-apps',
    title: 'Web apps and marketplaces',
    pitch: 'Platforms where people sign up, list things, book, order or hire each other.',
    goodFor: 'Startups, directories, marketplaces, booking and order platforms.',
    includes: [
      'Accounts, roles and secure sign-in',
      'Database design and row-level security',
      'Admin dashboard to manage users, orders and payments',
      'Mobile-first interface that can be installed as an app',
    ],
    proof: ['mulimo', 'tradehub-zm', 'autozambia'],
  },
  {
    id: 'business-sites',
    title: 'Business websites and order systems',
    pitch: 'A fast, professional site that also takes enquiries, orders and payments.',
    goodFor: 'Service businesses, agencies, schools and shops that run on chat and spreadsheets today.',
    includes: [
      'Fast, search-friendly pages that look right on any phone',
      'Order forms with status tracking and messaging',
      'Admin area to update orders and content yourself',
      'Contact and WhatsApp links wired in',
    ],
    proof: ['proword-services'],
  },
  {
    id: 'payments',
    title: 'Payments and integrations',
    pitch: 'Get paid by mobile money and card, and connect your product to other services.',
    goodFor: 'Anything that charges for subscriptions, credits, bookings or listings.',
    includes: [
      'Mobile money and card checkout (Lipila, Flutterwave, PawaPay, Stripe)',
      'Webhooks that update accounts the moment a payment lands',
      'AI features through the OpenAI API',
      'Live data feeds from third-party APIs',
    ],
    proof: ['document-studio', 'yoursportshub'],
  },
  {
    id: 'resilient-systems',
    title: 'Systems for branches and low connectivity',
    pitch: 'Software that keeps working through poor internet and loadshedding.',
    goodFor: 'Microfinance, schools, universities and companies with several branches.',
    includes: [
      'Offline-first design with local databases that sync when the connection returns',
      'Teller, admin and reporting screens with role-based access',
      'Receipts that work offline and can be sent on WhatsApp',
      'Installs on a new server or connects to your existing PostgreSQL',
    ],
    proof: ['ledgersync'],
  },
]
