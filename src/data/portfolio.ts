    "Mentorship sessions are free. I can't guarantee jobs, admissions, research positions, or publications. I can share what I've learned from my own experiences, help you think through a problem, and hopefully make your next step a little clearer.",
};

export const mentorshipOptions: MentorshipOption[] = [
  {
    number: "01",
    category: "Mentorship",
    title: "Early-Career Industry Mentorship",
    duration: "30 minutes",
    intro: [
      "For students, recent graduates, and early-stage professionals navigating careers in software, AI, data, automation, and technology.",
    ],
    topicsLabel: "We can talk about:",
    topics: [
      "Breaking into industry",
      "Choosing a career direction",
      "Moving from university to professional work",
      "CVs, portfolios, and applications",
      "Building technical experience",
      "Navigating your first few roles",
      "Research vs. industry",
    ],
    buttonLabel: "Book Mentorship",
    calendlyUrl: "https://calendly.com/yourname/industry-mentorship",
  },
  {
    number: "02",
    category: "Mentorship",
    title: "Getting Into Research",
    duration: "30 minutes",
    intro: [
      "For students and early-career professionals who want to enter research but aren't sure where to begin.",
    ],
    topicsLabel: "We can talk about:",
    topics: [
      "Finding an area you're genuinely interested in",
      "How to start reading research papers",
      "Finding research gaps",
      "Turning an interest into a research question",
      "Approaching professors and researchers",
      "Finding RA opportunities",
      "Starting your first research project",
      "Building toward publications or graduate research",
    ],
    buttonLabel: "Start Your Research Journey",
    calendlyUrl: "https://calendly.com/yourname/research-mentorship",
  },
  {
    number: "03",
    category: "Mentorship",
    title: "Research Problem Solving",
    duration: "45 minutes",
    intro: [
      "Already have a problem or research idea?",
      "Bring it to the session and we'll work through it together: understanding the problem, questioning assumptions, narrowing the scope, identifying relevant evidence, and figuring out what your next step should be.",
    ],
    note: "This isn't about giving you the answer. It's about helping you develop a better way to approach the problem.",
    buttonLabel: "Work Through a Problem",
    calendlyUrl: "https://calendly.com/yourname/research-problem-solving",
  },
  {
    number: "04",
    category: "Collaborate",
    title: "Research Collaboration",
    duration: "30 minutes",
    intro: [
      "For researchers, academics, labs, students, and practitioners interested in exploring potential research collaborations.",
    ],
    topicsLabel: "I'm particularly interested in conversations around:",
    topics: [
      "Trustworthy & Responsible AI",
      "AI Safety",
      "Deepfakes & Synthetic Media",
      "Multimodal AI",
      "Online Harms",
      "AI and the Global South",
      "Culturally grounded AI evaluation",
      "Technology and society",
    ],
    note: "Have a research question, dataset, study, paper, project, or early-stage idea where our interests overlap? Tell me about it.",
    buttonLabel: "Explore Research Collaboration",
    calendlyUrl: "https://calendly.com/yourname/research-collaboration",
  },
  {
    number: "05",
    category: "Collaborate",
    title: "Social Impact & Community Collaboration",
    duration: "30 minutes",
    intro: [
      "For NGOs, social workers, activists, educators, student organizations, digital-rights groups, and community initiatives.",
      "If you're working on a problem where technology or research could help, I'd love to hear about it.",
    ],
    topicsLabel: "I may be able to contribute through:",
    topics: [
      "Workshops and educational sessions",
      "AI and digital-safety awareness",
      "Technical guidance",
      "Research",
      "Resource development",
      "Community initiatives",
      "Awareness campaigns",
      "Responsible technology projects",
    ],
    note: "Tell me about the people you are trying to help, the problem you're addressing, and where you think I could contribute.",
    buttonLabel: "Let's Collaborate",
    calendlyUrl: "https://calendly.com/yourname/social-impact",
  },
];

export const contactPage = {
  heading: "Let\u2019s work on something meaningful",
  paragraphs: [
    "I'm always up for research collaborations, responsible-AI work, speaking opportunities, and engineering projects that sit at the intersection of AI, data, and social impact.",
    "If you're working on trustworthy AI, deepfake detection, multimodal systems, digital rights, or making online spaces safer for women, I'd love to hear from you.",
  ],
  collaborationCta: "For collaborations: itbamalahat [AT] g**** [DOT] com",
  actions: [
    { label: "Email me", href: `mailto:${socialLinks.email}` },
    { label: "Connect on LinkedIn", href: socialLinks.linkedin },
    { label: "Read my writing on Medium", href: socialLinks.medium },
  ],
};

export const footer = {
  copyright: siteConfig.name,
  line: "Built with curiosity, care, and a commitment to technology for good.",
  year: "2026",
};
