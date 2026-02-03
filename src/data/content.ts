/**
 * Centralized content management for the portfolio
 * Edit this file to update your personal information, projects, skills, etc.
 */

export const personalInfo = {
  name: "Ziyaad Lakay",
  title: "Software Engineer",
  tagline: "Software Engineer who writes code that actually works*",
  taglineDisclaimer: "*most of the time",
  bio: "Software Engineer from Cape Town turning coffee into code and bugs into features",
  email: "ziyaadl119@gmail.com", 
  availableForHire: true,
  hireBadgeText: "Available for hire (if you're cool enough)",
};

export const socialLinks = {
  github: "https://github.com/ZiyaadLakay",
  linkedin: "https://linkedin.com/in/ziyaadlakay",
  email: "mailto:ziyaadl119@gmail.com", 
};

export const about = {
  heading: "About Me",
  description:
    "I'm a software engineer with a BSc in Computer Science who believes that good code should be as elegant as it is functional. I specialize in building things that don't break (usually), and when they do, I fix them with style.",
  highlights: [
    {
      title: "Clean Code Enthusiast",
      description: "I write code so clean, Marie Kondo would approve",
    },
    {
      title: "Coffee Powered",
      description: "Converting caffeine to commits daily",
    },
    {
      title: "Problem Solver",
      description: "99 problems but a segfault ain't one (anymore)",
    },
  ],
};

export const skills = {
  heading: "Skills",
  subheading: "My tech stack (aka the tools I use to pretend I know what I'm doing)",
  categories: [
    {
      category: "Languages",
      skills: ["JavaScript", "TypeScript", "Python", "SQL"],
    },
    {
      category: "Frontend",
      skills: ["React", "HTML/CSS", "Tailwind CSS", "Vite"],
    },
    {
      category: "Backend & APIs",
      skills: ["Node.js", "Express", "GraphQL", "Apollo", "REST APIs"],
    },
    {
      category: "Data & ML",
      skills: ["Machine Learning", "Computer Vision", "Jupyter Notebook", "Data Structures"],
    },
    {
      category: "Tools & DevOps",
      skills: ["Git", "GitHub", "Docker", "Vercel", "npm"],
    },
  ],
};

export const experience = {
  heading: "Experience",
  subheading: "My professional journey (with minimal existential crises)",
  timeline: [
    {
      company: "TymeX",
      companyUrl: "https://www.tyme.com/",
      role: "Software Engineer",
      period: "2026 - Present",
      location: "Hybrid",
      description:
        "Software Engineer working on the Merchant Cash Advance system, building financial solutions that help merchants access capital. Focused on developing robust, scalable backend services and seamless user experiences for fintech applications.",
      technologies: ["TypeScript", "React", "Node.js", "Python", "AWS", "Postgres", "Docker"],
    },
    {
      company: "Melio Consulting",
      companyUrl: "https://melio.ai/", 
      role: "Full Stack Software Engineer",
      period: "2022 - 2025",
      location: "Remote",
      description:
        "Full Stack Software Engineer working on consulting projects for multiple banking clients, as well as designing and building internal software products. Responsible for end-to-end development, from backend services to frontend interfaces, with a strong focus on reliability, security, and scalability.",
      technologies: ["Django", "FastAPI", "Python", "Terraform", "Docker", "Linux", "AWS", "Postgres", "Javascript"],
    },
    {
      company: "Reutech Radar Systems",
      companyUrl: "https://www.reutechradar.com/",
      role: "Graduate Software Engineer",
      period: "2020 - 2021",
      location: "Stellenbosch, Western Cape",
      description:
        "During my time at Reutech I was mainly responsible for designing and building the Human Machine Interface (HMI) which included building webpages and servers that communicate with the hardware systems.",
      technologies: ["NodeJS", "Python", "Git", "Jenkins", "Docker", "Linux"],
    },
    {
      company: "University of The Western Cape",
      companyUrl: "https://www.uwc.ac.za/",
      role: "BSc Computer Science",
      period: "2016 - 2019",
      location: "Cape Town, South Africa",
      description:
        "Studied Computer Science with focus on software engineering, algorithms, and machine learning. Received an award for second place in final year Computer Science.",
      technologies: ["Python", "Java", "JavaScript", "Data Structures", "Algorithms"],
    },
  ],
};

export const projects = {
  heading: "Projects",
  subheading: "Things I've built (that actually work, surprisingly)",
  items: [
    {
      title: "Fintech Payout Platform",
      description:
        "A modern full-stack fintech application for secure OAuth login, payout creation, and real-time payment status tracking.",
      tags: ["React", "TypeScript", "FastAPI", "Postgres", "Docker", "Linux", "AWS", "OAuth"],
      github: "https://github.com/ZiyaadLakay/fintech-dashboard",
      demo: "https://fintech-dashboard-coral.vercel.app/",
      image: "/images/projects/csc312.png", // Add your screenshot here
      color: "from-orange-500 to-red-500",
    },
    {
      title: "Hulu Clone",
      description:"This is a Hulu Clone Using React.js, Next.js and Tailwind.css frameowrks along with themoviedb.org API to get information about movies.",
      tags: ["React", "Tailwind", "JavaScript", "API"],
      github: "https://github.com/ZiyaadLakay/hulu-clone",
      demo: "https://hulu-clone-ziyaadlakay.vercel.app/",
      image: "/images/projects/hulu-clone.png", // Add your screenshot here
      color: "from-cyan-500 to-blue-500",
    },
    {
      title: "Amazon Clone",
      description:
        "This is an Amazon clone using Next.JS, Tailwind.CSS and Redux, Firebase",
      tags: ["Next.JS", "Tailwind.CSS", "Redux", "Firebase"],
      github: "https://github.com/ZiyaadLakay/amazon-clone",
      demo: "https://ziyaadlakay-amazon-clone.vercel.app/",
      image: "/images/projects/smartbrain.png", // Add your screenshot here
      color: "from-violet-500 to-fuchsia-500",
    },
    
    {
      title: "Star Wars TypeScript Frontend",
      description:
        "React-TypeScript frontend application that displays data from the Star Wars API with type-safe components and modern UI.",
      tags: ["React", "TypeScript", "GraphQL"],
      github: "https://github.com/ZiyaadLakay/starwars-typescript-frontend",
      demo: undefined,
      image: "/images/projects/starwars-frontend.png", // Add your screenshot here
      color: "from-indigo-500 to-purple-500",
    },
    {
      title: "Hand Gesture Recognition",
      description:
        "Machine Learning project that recognizes hand gestures using computer vision. Teaching computers to understand sign language one gesture at a time.",
      tags: ["Python", "Machine Learning", "Jupyter Notebook", "Computer Vision"],
      github: "https://github.com/ZiyaadLakay/imagerecognition",
      demo: undefined,
      image: "/images/projects/hand-gesture.png", // Add your screenshot here
      color: "from-emerald-500 to-teal-500",
    },
    {
      title: "CSC312 Group Project",
      description:
        "Final year Computer Science project showcasing advanced software engineering practices and collaborative development.",
      tags: ["Python", "Software Engineering"],
      github: "https://github.com/ZiyaadLakay/csc312.group.project",
      demo: undefined,
      image: "/images/projects/csc312.png", // Add your screenshot here
      color: "from-orange-500 to-red-500",
    },
    {
      title: "SmartBrain API",
      description:
        "RESTful API backend for the SmartBrain application. Handles authentication, image processing, and face detection logic.",
      tags: ["Node.js", "JavaScript", "REST API", "Express"],
      github: "https://github.com/ZiyaadLakay/smartbrain-api",
      demo: undefined,
      image: undefined, // No image for API project
      color: "from-pink-500 to-rose-500",
    },
  ],
};

export const contact = {
  heading: "Let's Build Something",
  description:
    "Got a project? Need a developer who can code AND use proper semicolons? Let's chat.",
  footer: '"I respond to emails faster than I fix merge conflicts" — me, lying',
};

export const footer = {
  copyright: "© 2025 Ziyaad Lakay. Built with React, Tailwind, and questionable amounts of caffeine.",
  disclaimer: "No AI was harmed in the making of this website (except for debugging help at 3am)",
};

