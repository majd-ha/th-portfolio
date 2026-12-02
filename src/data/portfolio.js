// Replace the sample content, links and image URLs with the developer's real details.
export const profile = {
  name: "Maya Vance",
  role: "Staff Mobile Architect",
  email: "hello@example.com",
  location: "Available worldwide",
  portrait: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900&auto=format&fit=crop",
  intro: "I build thoughtful mobile experiences where robust engineering meets intuitive design. Focused on cross-platform and native applications for iOS and Android.",
};

export const stats = [
  { value: "8+", label: "Years crafting apps" },
  { value: "14", label: "Published applications" },
  { value: "4.9★", label: "Average store rating" },
  { value: "$42M+", label: "In-app transaction volume" },
];

const gallery = (id, count = 4) =>
  Array.from({ length: count }, (_, i) =>
    `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=85${i ? `&sig=${i + 1}` : ""}`
  );

export const projects = [
  {
    id: "strata",
    number: "01",
    name: "Strata Wealth",
    category: "Fintech · iOS & Android",
    description: "A secure wealth management experience with portfolio analytics, multi-wallet custody and biometric transfers.",
    technologies: ["Flutter", "Dart", "Firebase", "Secure Enclave"],
    images: [
      { src: "/images/img1.png", alt: "Strata app dashboard" },
      { src: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1000&auto=format&fit=crop&sat=-35", alt: "Portfolio analytics screen" },
      { src: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1000&auto=format&fit=crop&brightness=10", alt: "Wallet screen" },
      { src: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1000&auto=format&fit=crop&blur=1", alt: "Biometric confirmation screen" },
    ],
    links: { demo: "#", appStore: "#", github: "#" },
  },
  {
    id: "luminary",
    number: "02",
    name: "Luminary Reader",
    category: "Lifestyle · Native iOS",
    description: "An elegant reading platform with rich typography, collaborative annotations and offline-first library management.",
    technologies: ["SwiftUI", "CoreData", "CloudKit", "PencilKit"],
    images: [
      { src: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=1000&auto=format&fit=crop", alt: "Luminary reading experience" },
      { src: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=1000&auto=format&fit=crop", alt: "Digital library" },
      { src: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=1000&auto=format&fit=crop", alt: "Reading notes" },
      { src: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=1000&auto=format&fit=crop", alt: "Book collection" },
    ],
    links: { demo: "#", appStore: "#", github: "#" },
  },
  {
    id: "nomad",
    number: "03",
    name: "Nomad Atlas",
    category: "Travel · Cross-platform",
    description: "Offline-first topographical navigation and expedition tracking for people exploring beyond network coverage.",
    technologies: ["Kotlin Multiplatform", "Compose", "Mapbox", "SQLite"],
    images: [
      { src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1000&auto=format&fit=crop", alt: "Mountain navigation" },
      { src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000&auto=format&fit=crop", alt: "Alpine route" },
      { src: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=1000&auto=format&fit=crop", alt: "Expedition tracking" },
      { src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000&auto=format&fit=crop", alt: "Offline map landscape" },
    ],
    links: { demo: "#", appStore: "#", github: "#" },
  },
];

export const skillGroups = [
  { title: "Mobile Engineering", description: "Cross-platform and native application development.", items: ["Flutter", "React Native", "Swift / SwiftUI", "Kotlin", "Jetpack Compose", "Dart"] },
  { title: "Architecture & APIs", description: "Reliable application foundations and service integration.", items: ["Clean Architecture", "REST & GraphQL", "State Management", "WebSockets", "Offline-first", "Authentication"] },
  { title: "Data & Storage", description: "Efficient local persistence and cloud synchronization.", items: ["Firebase", "SQLite / Room", "CoreData", "Realm", "Hive", "Redis"] },
  { title: "Tooling, CI/CD & Testing", description: "Automated delivery, quality assurance and monitoring.", items: ["Fastlane", "GitHub Actions", "Xcode Cloud", "Jest", "Sentry", "Appium"] },
];

export const experience = [
  { period: "2022 — Present", role: "Staff Mobile Architect", company: "Northstar Digital", description: "Leading mobile architecture, setting engineering standards and guiding cross-platform delivery." },
  { period: "2019 — 2022", role: "Senior Mobile Engineer", company: "Fintech Labs", description: "Delivered secure financial applications, optimized performance and introduced automated release workflows." },
  { period: "2017 — 2019", role: "Mobile Application Developer", company: "Studio One", description: "Built and maintained iOS and Android applications with a focus on usability and reliability." },
];
