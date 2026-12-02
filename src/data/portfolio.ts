import type {
  ArticleEntry,
  Certification,
  CommunityService,
  EducationEntry,
  ExperienceEntry,
  LeadershipRole,
  MentorshipOption,
  NavItem,
  NewsItem,
  ParagraphSegment,
  PersonBlock,
  Publication,
  ProjectEntry,
  ResearchProject,
  SelectedWorkItem,
  SocialLinks,
  Bio,
  Talk,
} from "@/types/portfolio";

export const siteConfig = {
  name: "Itba Malahat",
  roleSubtitle: "Machine Learning Engineer · Trustworthy AI Researcher",
  title: "Itba Malahat | Trustworthy AI Researcher & Machine Learning Engineer",
  description:
    "Machine learning engineer and trustworthy AI researcher working on deepfake detection, multimodal learning, AI safety, and safer digital spaces in South Asia.",
  url: "https://malahat.vercel.app",
  primaryTagline: "Building AI systems—and digital spaces—worthy of trust.",
  secondaryTagline: "I build for Pakistan and beyond.",
  ogTitle: "Itba Malahat — Trustworthy AI Researcher & Machine Learning Engineer",
  ogDescription:
    "Researching deepfake detection, multimodal AI, and culturally grounded evaluation to build safer digital spaces in South Asia.",
  profileImage: "/images/itba-malahat.jpg",
  profileImageAlt:
    "Portrait of Itba Malahat, a machine learning engineer and trustworthy AI researcher from Pakistan.",
};

export const socialLinks: SocialLinks = {
  email: "itbamalahat24@gmail.com",
  emailObfuscated: "itbamalahat [AT] g**** [DOT] com",
  linkedinLabel: "linkedin.com/in/itba-malahat",
  linkedin: "https://linkedin.com/in/itba-malahat",
  githubLabel: "github.com/ItbaMalahat",
  github: "https://github.com/ItbaMalahat",
  mediumLabel: "medium.com/@itbamalahat",
  medium: "https://medium.com/@itbamalahat",
  cv: "https://drive.google.com/file/d/1Lnq_wMIHqUaSA8u5iACIIkXJSXYzYu3N/view?usp=sharing",
  location: "Pakistan",
};

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Research", href: "/research" },
  { label: "Publications", href: "/publications" },
  { label: "Experience", href: "/experience" },
  { label: "Education", href: "/education" },
  { label: "Projects", href: "/projects" },
  { label: "Certifications", href: "/certifications" },
  { label: "Leadership", href: "/leadership" },
  { label: "Outreach", href: "/outreach" },
  { label: "People", href: "/people" },
  { label: "News", href: "/news" },
  { label: "Articles", href: "/articles" },
  { label: "About", href: "/about" },
  { label: "Mentorship", href: "/mentorship" },
];

export function getNavigationItems() {
  const items = [...navigation];
  if (socialLinks.cv) {
    items.push({ label: "CV", href: socialLinks.cv });
  }
  return items;
}

export const homeIntro = {
  greeting: "Hi, I'm Itba Malahat.",
  paragraphs: [
    [
      "I'm a machine learning engineer and Research Assistant at the Software for Good Lab, LUMS, working with Dr. Abdul Ali Bangash on human–AI collaboration and empirical software engineering. I previously worked with Dr. Dilrukshi Gamage at the Colombo HCI Lab on deepfake detection, trustworthy AI, and media literacy for the Global South. I'm also part of the core team on the ",
      {
        text: "HCI Deepfake Detection for South Asia",
        href: "https://sites.google.com/view/south-asia-deepfake-detection/team",
      },
      " initiative.",
    ],
    [
      "I did my bachelor's in Computer Science at GIKI (Ghulam Ishaq Khan Institute of Engineering Sciences and Technology).",
    ],
    [
      "I like to learn and solve problems.",
    ],
  ] as ParagraphSegment[][],
  buttons: [
    { label: "View Research", href: "/research" },
