import { Icons } from "@/components/icons";

export const DATA = {
  name: "Ashish Tiwari",
  initials: "AT",
  url: "https://ashishtiwari.dev",
  location: "Bhopal, India",
  locationLink: "https://www.google.com/maps/place/Bhopal,+Madhya+Pradesh",
  role: "Full Stack Developer",
  description:
    "Full Stack Developer building backend systems, developer tools, and AI-powered products.",
  heroLine:
    "I enjoy turning complex engineering problems into practical software, from distributed workflows and containerized environments to AI-powered applications.",
  summary:
    "I am a Computer Science and Engineering undergraduate interested in full-stack development, backend engineering, distributed systems, and AI-powered applications.",
  about:
    "I enjoy building complete products, designing APIs, working with databases, and solving infrastructure-level engineering problems.",
  avatarUrl: "/me.jpeg",
  resumeUrl: "/Ashish_Tiwari_Resume.pdf",
  email: "ashishinrewa@gmail.com",

  skillGroups: [
    { label: "Languages", items: ["C++", "JavaScript", "TypeScript"] },
    { label: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
    {
      label: "Backend",
      items: ["Node.js", "Express.js", "REST APIs", "Authentication", "Microservices"],
    },
    {
      label: "Databases",
      items: ["PostgreSQL", "MongoDB", "Prisma", "Redis"],
    },
    {
      label: "Infrastructure",
      items: ["Docker", "Dockerode", "BullMQ", "WebSockets"],
    },
    {
      label: "AI & LLM",
      items: ["LangGraph", "Groq", "Gemini", "AI Agent Workflows"],
    },
    { label: "Tools", items: ["Git", "GitHub", "Turborepo", "Bun", "pnpm"] },
  ],

  featuredProjects: [
    {
      title: "MemeLab",
      year: "2026",
      category: "AI-powered Meme Discovery & Social Platform",
      description:
        "A full-stack social platform combining meme creation, social publishing, and an AI-powered trend discovery engine.",
      technologies: ["TypeScript", "Next.js", "Express.js", "PostgreSQL", "Prisma", "Groq", "Gemini"],
      highlights: [
        "Multi-stage AI discovery pipeline covering trend discovery, normalization, deduplication, research, verification, scoring, and meme ideation, with structured-output validation across multiple LLM providers.",
        "Modular backend with 9 modules, 44 route handlers, and 12 Prisma models; PostgreSQL-backed job coordination with heartbeat monitoring, recovery, and audit events.",
        "12 frontend routes for meme and text publishing, with authentication, an interactive meme editor, likes, comments, and trending feeds.",
      ],
      liveUrl: "https://memelab-web-lime.vercel.app/",
      githubUrl: "https://github.com/0xashishtiwari/memelab",
      preview: "memelab" as const,
    },
    {
      title: "CodeDock",
      year: "2026",
      category: "Cloud Development Environment",
      description:
        "A browser-based development environment that provisions isolated Docker workspaces and provides real-time terminal access and file management.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Express",
        "PostgreSQL",
        "Prisma",
        "Redis",
        "BullMQ",
        "Docker",
        "WebSockets",
      ],
      highlights: [
        "Three-service Turborepo monorepo (frontend, API, and background worker) with 30 REST endpoints covering authentication, projects, sandboxes, command execution, and filesystem management.",
        "Asynchronous sandbox and command processing via 7 BullMQ job types on Redis queues, with three-attempt exponential backoff retries.",
        "Real-time terminal streaming with xterm.js over WebSockets, ticket-based session authentication, and a VS Code-style file explorer with eight file operations.",
      ],
      liveUrl: "https://codedock-five.vercel.app/",
      githubUrl: "https://github.com/0xashishtiwari/codedock",
      preview: "codedock" as const,
    },
  ],

  archivedProjects: [
    {
      title: "ContractIQ",
      year: "2026",
      description:
        "AI-powered contract review platform that analyzes PDF contracts, identifies risks, and generates professional reports using LLMs and automated workflows.",
      technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Gemini"],
      highlights: [
        "Analyzes PDF contract content using large language models.",
        "Identifies risks within contracts.",
        "Generates professional reports through automated workflows.",
      ],
      image: "/ContractIQ_image.png",
      githubUrl: "https://github.com/0xashishtiwari/contractiq",
    },
    {
      title: "SecureWhisper",
      description:
        "Anonymous messaging platform for receiving messages without revealing sender identities, with secure authentication and real-time workflows.",
      technologies: ["Next.js", "TypeScript", "MongoDB", "NextAuth.js", "Tailwind CSS"],
      highlights: [
        "Receive messages without revealing sender identities.",
        "Secure authentication for account access.",
        "Real-time messaging workflows that maintain privacy.",
      ],
      image: "/SecureWhisper.png",
      liveUrl: "https://securewhisper.ashishx.in",
    },
    {
      title: "CheckInly",
      year: "2025",
      description:
        "Full-stack property listing platform with secure authentication, image upload workflows, and a scalable REST API following the MVC pattern.",
      technologies: ["Node.js", "Express.js", "MongoDB", "Mongoose", "Cloudinary"],
      highlights: [
        "Discover, create, and manage property listings.",
        "Secure authentication and image upload workflows.",
        "Scalable REST API architecture built around the MVC pattern.",
      ],
      image: "/checkInly.png",
      githubUrl: "https://github.com/0xashishtiwari/checkinly",
    },
  ],

  education: [
    {
      school: "Oriental Institute of Science and Technology, Bhopal",
      logo: "/oriental-emblem.webp",
      href: "https://oriental.ac.in",
      degree: "Bachelor of Technology in Computer Science and Engineering",
      start: "2023",
      end: "2027",
      cgpa: "7.89",
    },
  ],

  profiles: [
    { label: "GitHub", handle: "@0xashishtiwari", href: "https://github.com/0xashishtiwari" },
    { label: "LeetCode", handle: "@1xashishtiwari", href: "https://leetcode.com/u/1xashishtiwari/" },
    { label: "Codolio", handle: "@heyashish", href: "https://codolio.com/profile/heyashish" },
  ],

  achievements: [
    {
      title: "AWS Academy Graduate: Cloud Foundations",
      detail: "Completed AWS Academy Cloud Foundations curriculum.",
    },
    {
      title: "Hackathon at JEC Kukas, Jaipur",
      detail:
        "Contributed to Local Eye, with AI-based image verification and cloud storage integration.",
    },
    {
      title: "Departmental Coding Club",
      detail: "Active member of the departmental coding club.",
    },
  ],

  contact: {
    email: "ashishinrewa@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/0xashishtiwari",
        icon: Icons.github,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/ashiishtiwarii",
        icon: Icons.linkedin,
      },
      LeetCode: {
        name: "LeetCode",
        url: "https://leetcode.com/u/1xashishtiwari/",
        icon: Icons.leetcode,
      },
      X: {
        name: "X",
        url: "https://x.com/1xashishtiwari",
        icon: Icons.x,
      },
      email: {
        name: "Email",
        url: "mailto:ashishinrewa@gmail.com",
        icon: Icons.email,
      },
    },
  },
} as const;
