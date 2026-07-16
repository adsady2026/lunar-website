export interface NavLink {
  label: string;
  href: string;
}

export const primaryNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "About", href: "/about" },
  { label: "Download", href: "/download" },
  { label: "Support", href: "/support" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Contact", href: "/contact" },
];

export const footerLinks: { title: string; links: NavLink[] }[] = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Features", href: "/features" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Product",
    links: [
      { label: "Download App", href: "/download" },
      { label: "How It Works", href: "/features#how-it-works" },
      { label: "FAQ", href: "/faq" },
      { label: "Support", href: "/support" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Refund Policy", href: "/refund-policy" },
      { label: "Shipping Policy", href: "/shipping-policy" },
      { label: "Cookies Policy", href: "/cookies-policy" },
      { label: "Data Deletion", href: "/data-deletion" },
    ],
  },
];

export interface Stat {
  value: string;
  label: string;
}

export const trustStats: Stat[] = [
  { value: "500+", label: "Retailers Onboard" },
  { value: "10,000+", label: "Catalogue Products" },
  { value: "99.9%", label: "Platform Uptime" },
  { value: "24/7", label: "Business Support" },
];

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export const features: Feature[] = [
  {
    icon: "LayoutGrid",
    title: "Digital Jewellery Catalogue",
    description:
      "Replace paper catalogues with a living digital showcase your buyers can browse anytime, from anywhere.",
  },
  {
    icon: "ImagePlus",
    title: "High Resolution Imagery",
    description:
      "Every piece presented in stunning detail, so buyers can evaluate craftsmanship before they order.",
  },
  {
    icon: "FolderTree",
    title: "Category Management",
    description:
      "Organise thousands of SKUs into structured collections, categories and sub-categories effortlessly.",
  },
  {
    icon: "Search",
    title: "Fast Intelligent Search",
    description:
      "Instant search and filters by metal, purity, weight, stone and design help buyers find pieces in seconds.",
  },
  {
    icon: "Heart",
    title: "Wishlist & Collections",
    description:
      "Buyers curate shortlists of products they love, ready to convert into an order request in one tap.",
  },
  {
    icon: "ClipboardList",
    title: "Order Requests",
    description:
      "A structured, trackable order-request workflow replaces phone calls and screenshots.",
  },
  {
    icon: "RefreshCw",
    title: "Real Time Updates",
    description:
      "Stock, pricing and availability sync instantly across every connected device.",
  },
  {
    icon: "BellRing",
    title: "Smart Notifications",
    description:
      "Automated alerts for order status, new arrivals and price changes keep every business in the loop.",
  },
  {
    icon: "LayoutDashboard",
    title: "Admin Dashboard",
    description:
      "A powerful control centre for suppliers to manage catalogue, orders, users and analytics.",
  },
  {
    icon: "Users",
    title: "Multi User Support",
    description:
      "Teams and staff accounts with role-based access, built for growing businesses.",
  },
  {
    icon: "MessageCircle",
    title: "WhatsApp Order Integration",
    description:
      "Send order requests directly to WhatsApp — the channel your buyers already trust.",
  },
  {
    icon: "ShieldCheck",
    title: "Secure Login",
    description:
      "Firebase-backed authentication keeps every business account protected end to end.",
  },
  {
    icon: "CloudCog",
    title: "Cloud Sync",
    description:
      "Your catalogue, orders and business data stay backed up and synced across the cloud.",
  },
];

export interface Step {
  number: string;
  title: string;
  description: string;
  icon: string;
}

export const howItWorks: Step[] = [
  {
    number: "01",
    title: "Download the App",
    description: "Get the Lunar Jewellers app on Android in under a minute.",
    icon: "Download",
  },
  {
    number: "02",
    title: "Create Business Account",
    description: "Register your jewellery business and verify your credentials.",
    icon: "UserPlus",
  },
  {
    number: "03",
    title: "Browse the Catalogue",
    description: "Explore thousands of curated pieces across every category.",
    icon: "Gem",
  },
  {
    number: "04",
    title: "Place an Order Request",
    description: "Shortlist products and submit a structured order request.",
    icon: "SendHorizontal",
  },
  {
    number: "05",
    title: "Supplier Confirms",
    description: "Your supplier reviews, confirms and processes the order.",
    icon: "CheckCircle2",
  },
];

export interface AppScreen {
  title: string;
  description: string;
  image: string;
  icon: string;
}

export const appScreens: AppScreen[] = [
  {
    title: "Home",
    description: "A curated dashboard of collections, new arrivals and trending pieces.",
    image: "/app-screens/home.jpeg",
    icon: "Home",
  },
  {
    title: "Catalogue",
    description: "Browse the full collection by metal, category and design — search and filter in seconds.",
    image: "/app-screens/catalogue.jpeg",
    icon: "LayoutGrid",
  },
  {
    title: "Wishlist",
    description: "Save pieces to a shortlist and add them to an order request in one tap.",
    image: "/app-screens/wishlist.jpeg",
    icon: "Heart",
  },
  {
    title: "Orders",
    description: "Track every order request in real time, from pending to confirmed.",
    image: "/app-screens/orders.jpeg",
    icon: "ClipboardList",
  },
];

export interface ComparisonRow {
  traditional: string;
  lunar: string;
}

export const comparisonRows: ComparisonRow[] = [
  { traditional: "Paper Catalogues", lunar: "Digital Catalogues" },
  { traditional: "Manual Phone Orders", lunar: "WhatsApp Integration" },
  { traditional: "Outdated Images", lunar: "Always Updated Imagery" },
  { traditional: "No Order Tracking", lunar: "Real-Time Order Status" },
  { traditional: "Single User Access", lunar: "Multi User Business Accounts" },
  { traditional: "Lost In Translation", lunar: "Structured Order Requests" },
];

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  initials: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Rajesh Mehta",
    role: "Owner",
    company: "Mehta Gold House, Ahmedabad",
    quote:
      "Lunar Jewellers replaced three WhatsApp groups and a drawer full of catalogues. Our retail partners now browse and order in minutes.",
    initials: "RM",
  },
  {
    name: "Priya Shah",
    role: "Procurement Head",
    company: "Shah Diamonds, Surat",
    quote:
      "The catalogue is always current, the images are stunning, and our team finally has one clean workflow for order requests.",
    initials: "PS",
  },
  {
    name: "Arvind Kumar",
    role: "Director",
    company: "Kumar Jewels, Jaipur",
    quote:
      "Onboarding took a single afternoon. Within a week, our regional distributors were placing orders through the app instead of calling in.",
    initials: "AK",
  },
  {
    name: "Sana Iqbal",
    role: "Operations Manager",
    company: "Iqbal & Sons, Hyderabad",
    quote:
      "Lunar feels like software built for our industry, not adapted from one. It looks premium and it works exactly the way we do business.",
    initials: "SI",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "Is Lunar Jewellers an ecommerce website?",
    answer:
      "No. Lunar Jewellers is a B2B catalogue and order-request platform for jewellery businesses. We do not process direct consumer sales or payments through the website — all transactions and pricing are managed between your business and your supplier.",
  },
  {
    question: "Who can use the Lunar Jewellers app?",
    answer:
      "The app is built for jewellery shop owners, wholesalers, distributors, retailers and manufacturers who want a modern, digital way to showcase and order jewellery within the trade.",
  },
  {
    question: "Is the app available on iOS?",
    answer:
      "The Lunar Jewellers app is currently available on Android. Our iOS application is in development and coming soon — you can register your interest on the Download page.",
  },
  {
    question: "How do I create a business account?",
    answer:
      "Download the app, tap 'Create Business Account' and complete a short verification form with your business details. Our team typically approves new accounts within one business day.",
  },
  {
    question: "How does WhatsApp order integration work?",
    answer:
      "Once you shortlist products and submit an order request, you can forward a structured order summary directly to your supplier's WhatsApp Business number for faster confirmation.",
  },
  {
    question: "Is my business data secure?",
    answer:
      "Yes. We use Firebase Authentication and encrypted cloud storage, with role-based access for every team member. Read our Privacy Policy for full details on how your data is handled.",
  },
  {
    question: "Does Lunar Jewellers charge a subscription fee?",
    answer:
      "Pricing depends on your business plan and scale. Book a demo with our team and we'll walk you through the plan that fits your catalogue size and order volume.",
  },
  {
    question: "How do I delete my account and data?",
    answer:
      "You can request full account and data deletion at any time from within the app, or by emailing our privacy team. See our Data Deletion Policy for the complete process and timeline.",
  },
];

export interface CoreValue {
  icon: string;
  title: string;
  description: string;
}

export const coreValues: CoreValue[] = [
  {
    icon: "Gem",
    title: "Craftsmanship in Everything",
    description: "We hold our product to the same standard of precision the jewellery trade holds its craft.",
  },
  {
    icon: "ShieldCheck",
    title: "Trust First",
    description: "Every feature is built to protect the relationships between suppliers and their buyers.",
  },
  {
    icon: "Sparkles",
    title: "Modern by Design",
    description: "We reject clutter and complexity in favour of clarity, speed and elegance.",
  },
  {
    icon: "Handshake",
    title: "Partnership Over Transactions",
    description: "We measure success by the long-term growth of the businesses we serve.",
  },
];
