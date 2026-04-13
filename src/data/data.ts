import {
  Code, Globe, Smartphone, ShoppingCart, GraduationCap, Shield,
  Zap, Clock, Users, Star, CheckCircle,
  MessageSquare, Heart, Search, Rocket, Award,
  Building, Briefcase, Activity, BarChart, FileText,
  Database, Palette, Lock, RefreshCw, Headphones,
  Package
} from "lucide-react";

// ── Announcement ──
export const announcement = {
  text: "Limited Time Offer: Get 20% OFF on all custom web app projects! Contact us today.",
  textBn: "সীমিত সময়ের অফার: সকল কাস্টম ওয়েব অ্যাপ প্রজেক্টে ২০% ছাড়! আজই যোগাযোগ করুন।",
};

// ── Nav ──
export const navLinks = [
  { label: "Home", labelBn: "হোম", href: "#home" },
  { label: "Services", labelBn: "সেবা", href: "#services" },
  { label: "Projects", labelBn: "প্রজেক্ট", href: "#projects" },
  { label: "Pricing", labelBn: "মূল্য", href: "#pricing" },
  { label: "Team", labelBn: "টিম", href: "#team" },
  { label: "Contact", labelBn: "যোগাযোগ", href: "#contact" },
];

// ── Hero ──
export const hero = {
  headline: "We Build Custom Web Applications That Drive Results",
  subtext: "ZiptoCode Tech Solution transforms your ideas into powerful, scalable web applications using cutting-edge technology. From concept to deployment, we deliver excellence.",
  cta: "Start Your Project",
  ctaSecondary: "View Our Work",
};

// ── Stats ──
export const stats = [
  { value: "50+", label: "Projects Completed", icon: Rocket },
  { value: "30+", label: "Happy Clients", icon: Users },
  { value: "2+", label: "Years Experience", icon: Clock },
  { value: "99%", label: "Client Satisfaction", icon: Star },
];

// ── Services ──
export const services = [
  {
    icon: Globe,
    title: "Custom Web Applications",
    description: "Full-featured, responsive web apps tailored to your business needs with modern frameworks and best practices.",
  },
  {
    icon: Smartphone,
    title: "Progressive Web Apps (PWA)",
    description: "Native app-like experiences that work offline, load instantly, and can be installed on any device.",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Solutions",
    description: "Feature-rich online stores with secure payment integration, inventory management, and analytics.",
  },
  {
    icon: GraduationCap,
    title: "EdTech Platforms",
    description: "Learning management systems with course management, progress tracking, and interactive content.",
  },
  {
    icon: Database,
    title: "Dashboard & Admin Panels",
    description: "Data-driven dashboards with real-time analytics, user management, and comprehensive reporting.",
  },
  {
    icon: Code,
    title: "Custom Software Development",
    description: "Bespoke software solutions designed to solve your unique business challenges and streamline operations.",
  },
];

// ── Tech Stack ──
export const techStack = {
  frontend: [
    { name: "React", icon: "https://techstack-generator.vercel.app/react-icon.svg" },
    { name: "TypeScript", icon: "https://techstack-generator.vercel.app/ts-icon.svg" },
    { name: "Vite", icon: "https://vitejs.dev/logo.svg" },
    { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
    { name: "shadcn/ui", icon: "https://avatars.githubusercontent.com/u/139895814?s=200&v=4" },
  ],
  backend: [
    { name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
    { name: "REST API", icon: "https://techstack-generator.vercel.app/restapi-icon.svg" },
  ],
  hosting: [
    { name: "Vercel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg" },
    { name: "Netlify", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/netlify/netlify-original.svg" },
    { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  ],
  tools: [
    { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
    { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
    { name: "npm", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg" },
  ],
};

// ── Projects ──
export const projects = [
  {
    title: "ZupraMart",
    category: "E-Commerce",
    description: "Full-featured e-commerce platform with product listings, cart, checkout, and payment system.",
    demoUrl: "https://zupramart.netlify.app",
    demoEmail: "demo@ziptocode.com",
    demoPassword: "demo1234",
    storeUrl: "#",
    tags: ["React", "Firebase", "Tailwind"],
    icon: ShoppingCart,
  },
  {
    title: "Darpan Academy",
    category: "EdTech / LMS",
    description: "EdTech platform providing quality educational resources, course management and learning tools.",
    demoUrl: "https://darpan-academy.netlify.app",
    demoEmail: "demo@ziptocode.com",
    demoPassword: "demo1234",
    storeUrl: "#",
    tags: ["React", "Firebase", "TypeScript"],
    icon: GraduationCap,
  },
  {
    title: "Chor Koi",
    category: "Corruption Report",
    description: "Corruption alert platform empowering citizens to report and track corruption cases securely.",
    demoUrl: "https://chor-koi.vercel.app",
    demoEmail: "demo@ziptocode.com",
    demoPassword: "demo1234",
    storeUrl: "#",
    tags: ["React", "Firebase", "Vite"],
    icon: Shield,
  },
  {
    title: "ZiptoGram",
    category: "Mini Social Media",
    description: "Mini social media platform for sharing posts, following users and connecting with people.",
    demoUrl: "https://micro-media.netlify.app",
    demoEmail: "demo@ziptocode.com",
    demoPassword: "demo1234",
    storeUrl: "#",
    tags: ["React", "Firebase", "Tailwind"],
    icon: MessageSquare,
  },
  {
    title: "BloodMate",
    category: "Blood Management",
    description: "Blood management system connecting donors and recipients efficiently with real-time tracking.",
    demoUrl: "https://blood-mate.netlify.app",
    demoEmail: "demo@ziptocode.com",
    demoPassword: "demo1234",
    storeUrl: "#",
    tags: ["React", "Firebase", "TypeScript"],
    icon: Heart,
  },
  {
    title: "Zisan Traders",
    category: "Inventory Management",
    description: "Comprehensive inventory management system for tracking stock, sales, and business operations.",
    demoUrl: "https://zisan-trader.netlify.app",
    demoEmail: "demo@ziptocode.com",
    demoPassword: "demo1234",
    storeUrl: "#",
    tags: ["React", "Firebase", "Tailwind"],
    icon: Package,
  },
  {
    title: "Zpad",
    category: "Notepad",
    description: "Clean, fast online notepad for quick notes, text management and seamless productivity.",
    demoUrl: "https://zpad.netlify.app",
    demoEmail: "",
    demoPassword: "",
    storeUrl: "#",
    tags: ["React", "TypeScript", "Tailwind"],
    icon: FileText,
  },
  {
    title: "UniConverter",
    category: "Unit Converter",
    description: "Universal converter tool for units, currencies, and data formats with instant results.",
    demoUrl: "https://uniconverter.netlify.app",
    demoEmail: "",
    demoPassword: "",
    storeUrl: "#",
    tags: ["React", "TypeScript", "Vite"],
    icon: RefreshCw,
  },
  {
    title: "YouthHopeBD",
    category: "Youth Organization",
    description: "Youth organization platform promoting community engagement, events and social impact initiatives.",
    demoUrl: "https://youthhope-bd.netlify.app",
    demoEmail: "demo@ziptocode.com",
    demoPassword: "demo1234",
    storeUrl: "#",
    tags: ["React", "Firebase", "Tailwind"],
    icon: Users,
  },
  {
    title: "BOBDO",
    category: "Blood Donation Org",
    description: "Blood donation organization platform managing donors, recipients and donation drives.",
    demoUrl: "https://bobdo.vercel.app",
    demoEmail: "demo@ziptocode.com",
    demoPassword: "demo1234",
    storeUrl: "#",
    tags: ["React", "Firebase", "TypeScript"],
    icon: Activity,
  },
  {
    title: "Tournamention",
    category: "Tournament Management",
    description: "Tournament management system for organizing brackets, teams, scores and event scheduling.",
    demoUrl: "https://tournamention.netlify.app",
    demoEmail: "demo@ziptocode.com",
    demoPassword: "demo1234",
    storeUrl: "#",
    tags: ["React", "Firebase", "Tailwind"],
    icon: Award,
  },
];

// ── Pricing ──
export const pricing = [
  {
    name: "Starter",
    price: "5,000",
    currency: "BDT",
    description: "Perfect for small projects and landing pages",
    features: [
      "Single Page Application",
      "Responsive Design",
      "Basic UI/UX",
      "Contact Form",
      "1 Revision Round",
      "3-5 Days Delivery",
    ],
    popular: false,
  },
  {
    name: "Professional",
    price: "15,000",
    currency: "BDT",
    description: "Ideal for business web applications",
    features: [
      "Multi-page Application",
      "Authentication System",
      "Database Integration",
      "Admin Dashboard",
      "3 Revision Rounds",
      "7-14 Days Delivery",
      "Firebase Backend",
      "Deployment Support",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "30,000+",
    currency: "BDT",
    description: "For complex, large-scale applications",
    features: [
      "Full-stack Application",
      "Advanced Authentication",
      "Real-time Features",
      "Payment Integration",
      "Unlimited Revisions",
      "14-30 Days Delivery",
      "Priority Support",
      "Source Code Ownership",
      "Post-launch Maintenance",
    ],
    popular: false,
  },
];

// ── Team ──
export const team = [
  {
    name: "Md Ridoan Mahmud Zisan",
    role: "Founder & Lead Developer",
    description: "Full-stack developer specializing in React, TypeScript, and Firebase. Handles all technical architecture, development, and deployment. Started coding before turning 16.",
    github: "https://github.com/RidoanDev",
    linkedin: "https://linkedin.com/in/ridoan-zisan",
    portfolio: "https://ridoan-zisan.netlify.app",
  },
  {
    name: "Poroma Rani",
    role: "Co-Founder & Operations Head",
    description: "Manages marketing strategy, client relations, customer support, and business development. Provides strategic guidance and ensures client satisfaction at every step.",
    github: "",
    linkedin: "",
    portfolio: "",
  },
];

// ── GitHub ──
export const github = {
  username: "RidoanDev",
  profileUrl: "https://github.com/RidoanDev",
  contributionGraphUrl: "https://github-readme-activity-graph.vercel.app/graph?username=RidoanDev&theme=tokyo-night&hide_border=true&area=true&color=6C63FF&line=6C63FF&point=3ECF8E&bg_color=00000000",
  statsUrl: "https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=RidoanDev&theme=tokyonight",
};

// ── Testimonials ──
export const testimonials = [
  {
    name: "Rakibul Hasan",
    role: "Business Owner",
    text: "ZiptoCode delivered our e-commerce platform ahead of schedule. The quality of code and design exceeded our expectations. Highly recommended!",
    rating: 5,
  },
  {
    name: "Tasnim Akter",
    role: "Educator",
    text: "The LMS they built for our academy is fantastic. Students love the interface and the admin panel makes management effortless.",
    rating: 5,
  },
  {
    name: "Mahfuz Rahman",
    role: "NGO Director",
    text: "Our blood donation platform has connected thousands of donors. The real-time features and responsive design are top-notch.",
    rating: 5,
  },
  {
    name: "Sadia Islam",
    role: "Startup Founder",
    text: "Professional team, excellent communication, and the final product was exactly what we envisioned. Will definitely work with them again.",
    rating: 5,
  },
];

// ── FAQ ──
export const faq = [
  {
    question: "What technologies do you use for development?",
    answer: "We primarily use React with TypeScript, Vite for build tooling, Tailwind CSS for styling, and Firebase for backend services including authentication, database, and hosting.",
  },
  {
    question: "How long does it take to complete a project?",
    answer: "Project timelines vary based on complexity. A simple landing page takes 3-5 days, a standard web app takes 7-14 days, and complex enterprise solutions take 14-30 days.",
  },
  {
    question: "Do you provide source code after project completion?",
    answer: "Yes, we provide complete source code ownership for all custom projects. You can also purchase source code for our pre-built projects from our store.",
  },
  {
    question: "What is your payment process?",
    answer: "We require 50% upfront before starting the project and the remaining 50% upon completion and client approval. We accept bKash, Nagad, and bank transfer.",
  },
  {
    question: "Do you offer post-launch support and maintenance?",
    answer: "Yes, we offer post-launch support. Our Enterprise package includes dedicated maintenance. For other packages, maintenance can be added as an optional service.",
  },
  {
    question: "Can you build mobile applications?",
    answer: "We specialize in Progressive Web Apps (PWA) that work like native apps on mobile devices. PWAs can be installed on phones, work offline, and provide a native app experience.",
  },
  {
    question: "What if I need changes after the project is delivered?",
    answer: "Each package includes revision rounds. Additional changes beyond the included rounds can be arranged at a reasonable rate. We ensure you are 100% satisfied.",
  },
];

// ── Process ──
export const process = [
  {
    step: 1,
    title: "Discovery",
    description: "We understand your requirements, goals, and target audience through detailed discussions.",
    icon: Search,
  },
  {
    step: 2,
    title: "Design",
    description: "We create wireframes and UI/UX designs that align with your brand and user expectations.",
    icon: Palette,
  },
  {
    step: 3,
    title: "Build",
    description: "Our developers bring designs to life with clean, scalable, and maintainable code.",
    icon: Code,
  },
  {
    step: 4,
    title: "Deploy",
    description: "We deploy your application, ensure everything works perfectly, and hand over the project.",
    icon: Rocket,
  },
];

// ── Why Choose Us ──
export const whyChooseUs = [
  { icon: Zap, title: "Fast Delivery", description: "We deliver projects on time without compromising quality." },
  { icon: Code, title: "Clean Code", description: "Well-structured, maintainable code following best practices." },
  { icon: Smartphone, title: "Fully Responsive", description: "Pixel-perfect design across all devices and screen sizes." },
  { icon: Lock, title: "Secure & Reliable", description: "Industry-standard security with Firebase authentication." },
  { icon: Headphones, title: "24/7 Support", description: "Dedicated customer support throughout and after the project." },
  { icon: RefreshCw, title: "Free Revisions", description: "We iterate until you are completely satisfied with the result." },
];

// ── Industries ──
export const industries = [
  { icon: GraduationCap, name: "Education" },
  { icon: ShoppingCart, name: "E-Commerce" },
  { icon: Heart, name: "Healthcare" },
  { icon: Building, name: "Real Estate" },
  { icon: Briefcase, name: "Business" },
  { icon: Users, name: "Social Media" },
  { icon: BarChart, name: "Finance" },
  { icon: Globe, name: "Non-Profit" },
];

// ── Timeline ──
export const projectTimeline = [
  { type: "Landing Page", duration: "3-5 Days", complexity: "Simple" },
  { type: "Business Web App", duration: "7-14 Days", complexity: "Medium" },
  { type: "E-Commerce Platform", duration: "14-21 Days", complexity: "Complex" },
  { type: "Enterprise Solution", duration: "21-30 Days", complexity: "Advanced" },
];

// ── Guarantee ──
export const guarantees = [
  { icon: CheckCircle, title: "100% Satisfaction Guarantee", description: "We work until you are completely happy with the result." },
  { icon: RefreshCw, title: "Free Bug Fixes", description: "Any bugs found after delivery will be fixed free of charge." },
  { icon: Lock, title: "Source Code Ownership", description: "You own 100% of the code we write for your project." },
  { icon: Clock, title: "On-Time Delivery", description: "We commit to delivering your project within the agreed timeline." },
];

// ── Contact ──
export const contact = {
  email: "ridoan.zisan@gmail.com",
  phone: "+8801712525910",
  whatsapp: "+8801712525910",
  location: "Bogura, Bangladesh",
  socials: {
    github: "https://github.com/RidoanDev",
    facebook: "https://facebook.com/ridoan.zisan",
    linkedin: "https://linkedin.com/in/ridoan-zisan",
  },
};

// ── Budget Ranges ──
export const budgetRanges = [
  "5,000 - 10,000 BDT",
  "10,000 - 20,000 BDT",
  "20,000 - 30,000 BDT",
  "30,000+ BDT",
];

// ── Project Types ──
export const projectTypes = [
  "Landing Page",
  "Web Application",
  "E-Commerce",
  "LMS / EdTech",
  "Dashboard / Admin Panel",
  "PWA",
  "Custom Software",
  "Other",
];

// ── Chatbot ──
export const chatbotQuickReplies = [
  "What services do you offer?",
  "How much does a project cost?",
  "How long does delivery take?",
  "Can I see your projects?",
  "How to contact you?",
];

export const chatbotResponses: Record<string, string> = {
  "services": "We offer custom web application development, PWA development, e-commerce solutions, EdTech platforms, dashboards, and custom software. Check our [Services section](#services) for details!",
  "cost": "Our projects start from BDT 5,000 for landing pages. Business apps range from BDT 15,000-30,000+. Visit our [Pricing section](#pricing) for detailed packages!",
  "price": "Our projects start from BDT 5,000 for landing pages. Business apps range from BDT 15,000-30,000+. Visit our [Pricing section](#pricing) for detailed packages!",
  "delivery": "Delivery timelines: Landing pages 3-5 days, business apps 7-14 days, enterprise solutions 14-30 days. We always deliver on time!",
  "time": "Delivery timelines: Landing pages 3-5 days, business apps 7-14 days, enterprise solutions 14-30 days. We always deliver on time!",
  "project": "We have built 50+ projects including e-commerce, LMS, social media, blood management, inventory systems and more. Check our [Projects section](#projects)!",
  "contact": "You can reach us via WhatsApp at +8801712525910, email at ridoan.zisan@gmail.com, or use the [Contact form](#contact) on our website!",
  "whatsapp": "Message us on WhatsApp: +8801712525910. We typically respond within an hour!",
  "hello": "Hello! Welcome to ZiptoCode Tech Solution. How can I help you today? Feel free to ask about our services, pricing, or projects!",
  "hi": "Hi there! Welcome to ZiptoCode. I am here to help you with any questions about our web development services!",
  "hey": "Hey! Great to have you here. What can I help you with today?",
  "thanks": "You are welcome! If you have any more questions, feel free to ask. We are always happy to help!",
  "thank": "You are welcome! Do not hesitate to reach out if you need anything else.",
  "default": "Thank you for your message! For detailed inquiries, please contact us via WhatsApp at +8801712525910 or email at ridoan.zisan@gmail.com. You can also fill out our [Contact form](#contact)!",
};

// ── Footer ──
export const footer = {
  description: "ZiptoCode Tech Solution builds custom web applications that drive real results. From concept to deployment, we deliver excellence.",
  quickLinks: [
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" },
  ],
  serviceLinks: [
    { label: "Web Applications", href: "#services" },
    { label: "PWA Development", href: "#services" },
    { label: "E-Commerce", href: "#services" },
    { label: "Custom Software", href: "#services" },
  ],
};
