export type SkillGroup = {
  icon: string;
  title: string;
  subtitle: string;
  items: string[];
};

export type Project = {
  title: string;
  image: string;
  description: string;
  technologies: string[];
  category: "ai" | "web" | "cloud";
  link?: string;
};

export const skills: SkillGroup[] = [
  {
    icon: "🌐",
    title: "Frontend & Programming",
    subtitle: "Core languages / UI development",
    items: ["Python", "Java", "JavaScript", "C", "C#", "SQL", "HTML", "CSS", "PHP", "React.js", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    icon: "🗄️",
    title: "Backend & APIs",
    subtitle: "Application logic / Data flow",
    items: ["Node.js", "Express.js", ".NET", "ASP.NET Core", "REST APIs", "REST API Development", "HTTP", "API Security", "Swagger", "OpenAPI", "Logging"],
  },
  {
    icon: "🧱",
    title: "Databases",
    subtitle: "Relational / Document / Cloud",
    items: ["MySQL", "MongoDB", "NoSQL", "Firebase Realtime DB", "Firestore"],
  },
  {
    icon: "🤖",
    title: "AI, ML & Data",
    subtitle: "Analytics / Intelligent systems",
    items: ["Generative AI", "Large Language Models (LLMs)", "AI Agents", "Agentic AI", "Retrieval-Augmented Generation (RAG)", "Prompt Engineering", "Embeddings", "Natural Language Processing (NLP)", "Machine Learning", "Deep Learning", "Model Context Protocol (MCP)", "Random Forest", "Regression", "Stable Diffusion", "VAE"],
  },
  {
    icon: "🧠",
    title: "AI Tools & Frameworks",
    subtitle: "Models / APIs / Automation",
    items: ["Hugging Face Transformers", "LLM APIs", "RAG Pipelines", "AI Agent Frameworks", "AI Automation Tools"],
  },
  {
    icon: "🛠️",
    title: "Tools & Others",
    subtitle: "Developer essentials / Analytics / Automation",
    items: ["VS Code", "Git", "GitHub", "Power BI", "Tableau", "Excel", "WAMP", "Rasa", "UiPath"],
  },
  {
    icon: "☁️",
    title: "Cloud & Platforms",
    subtitle: "Infrastructure / Hosting / Access",
    items: ["Microsoft Azure", "AWS S3", "AWS CloudWatch", "Firebase", "Cloud Platforms", "Terraform", "Azure Networking", "Role-Based Access Control (RBAC)"],
  },
  {
    icon: "⚙️",
    title: "DevOps, Testing & Systems",
    subtitle: "Delivery / Quality / Distributed systems",
    items: ["Jenkins", "CI/CD Pipelines", "ArgoCD", "Docker", "Kubernetes", "Helm", "Apache Server", "SonarQube", "Selenium", "Playwright", "Apache Kafka", "Kafka Fundamentals"],
  },
  {
    icon: "🌎",
    title: "Languages Known",
    subtitle: "Spoken languages",
    items: ["English", "Telugu (తెలుగు)", "Kannada (ಕನ್ನಡ)", "Hindi (हिन्दी)"],
  },
];

export const projects: Project[] = [
  {
    title: "AGRIROBO · Smart farming",
    image: "/images/Agrirobo.jpg",
    description: "An IoT agriculture robot built with Arduino and Raspberry Pi for real-time crop and soil monitoring, image processing, and data training. It includes automated chemical spraying and a mobile app for remote control and precision farming.",
    technologies: ["IoT", "Arduino", "Raspberry Pi", "Image processing"],
    category: "cloud",
  },
  {
    title: "SERA · Mental health chatbot",
    image: "/images/sera.jpg",
    description: "An AI-powered chatbot with stress-relief tools and emotional personas, supported by Python and Firebase. The project won third place at the IBM Mindscape Hackathon in 2025.",
    technologies: ["Python", "Firebase", "AI chatbot", "IBM Mindscape · 3rd place"],
    category: "ai",
    link: "http://sera-chatbot.s3-website.ap-south-1.amazonaws.com/index.html",
  },
  {
    title: "Cloud book management system",
    image: "/images/book-system.jpg",
    description: "A cloud-based book management system using AWS S3 for secure storage, with an AI recommendation engine and a continue-reading feature for personalized access.",
    technologies: ["AWS S3", "Cloud storage", "Recommendations"],
    category: "cloud",
  },
  {
    title: "Real estate website",
    image: "/images/real-estate.jpg",
    description: "A full-stack property platform with listings, user authentication, and database-backed property management in a responsive browsing experience.",
    technologies: ["HTML", "CSS", "JavaScript", "SQL"],
    category: "web",
  },
  {
    title: "BlogNest · AI blog creator",
    image: "/images/blognest.jpg",
    description: "A blog generation platform that creates topic-based content and connects a React interface with a Node.js backend and Gemini API.",
    technologies: ["React", "Node.js", "Gemini API"],
    category: "ai",
  },
  {
    title: "Personal portfolio website",
    image: "/images/portfolio.jpg",
    description: "A responsive portfolio showcasing skills, projects, and experience, with animated sections and an EmailJS contact form.",
    technologies: ["HTML", "CSS", "JavaScript", "EmailJS"],
    category: "web",
  },
  {
    title: "Employee performance predictor",
    image: "/images/employee-performance.jpg",
    description: "A predictive analytics model using Random Forest and Linear Regression, paired with UiPath automation for HR check-in and check-out emails.",
    technologies: ["Random Forest", "Regression", "UiPath"],
    category: "ai",
  },
  {
    title: "Government helpdesk chatbot",
    image: "/images/govt-helpdesk.jpg",
    description: "A Python chatbot integrated with Firebase to help citizens find answers to government service questions.",
    technologies: ["Python", "Firebase", "Chatbot"],
    category: "ai",
  },
  {
    title: "Jarvis · Online teaching platform",
    image: "/images/jarvis.jpg",
    description: "An AI-based learning platform with science visualizations, quizzes, and immediate feedback, built to support student understanding and engagement.",
    technologies: ["AI", "Education", "IBM Hackathon 2024"],
    category: "ai",
  },
  {
    title: "Image-based diffusion model",
    image: "/images/diffusion-model.jpg",
    description: "An image generation and editing experiment using Stable Diffusion and Variational Autoencoders to improve unclear images.",
    technologies: ["Stable Diffusion", "VAE", "Image editing"],
    category: "ai",
  },
  {
    title: "Video → audio → text converter",
    image: "/images/vat.jpg",
    description: "A transcription tool that extracts audio from videos and converts it to text, with YouTube input and transcript downloads.",
    technologies: ["Python", "Whisper AI", "Streamlit"],
    category: "ai",
  },
  {
    title: "Dead-stock reduction system",
    image: "/images/deadstock.jpg",
    description: "Inventory demand forecasting using Random Forest and LightGBM to identify dead stock and support warehouse planning.",
    technologies: ["Forecasting", "Random Forest", "LightGBM"],
    category: "ai",
  },
];

export const experience: {
  date: string;
  role: string;
  company: string;
  location: string;
  points: string[];
  image?: string;
  imageAlt?: string;
}[] = [
  {
    date: "OCT 2026 — PRESENT",
    role: "Student Assistant · Joint Training and Certification Program (JTCP)",
    company: "California State University, Long Beach",
    location: "Long Beach, California",
    image: "/images/jtcp.png",
    imageAlt: "Joint Training and Certification Program website",
    points: [
      "Develop and maintain website functionality using PHP, HTML, and MySQL to support JTCP website operations.",
      "Assist with backend development, database management, REST API integrations, and Git-based version control for ongoing maintenance and improvements.",
    ],
  },
  {
    date: "APR — JUL 2026",
    role: "Software Developer Intern",
    company: "IBM",
    location: "Bengaluru, Karnataka, India",
    image: "/images/IBM.jpg",
    imageAlt: "IBM logo",
    points: [
      "Developed Python automation scripts for enterprise contract inventory comparison and validation.",
      "Supported device registration testing using ESA-Client and contributed to automation frameworks.",
      "Worked with Jenkins CI/CD pipelines to streamline software testing, builds, and delivery.",
    ],
  },
  {
    date: "SEP 2025 — MAR 2026",
    role: "Backend Analytics Intern",
    company: "RenderEase Technovations",
    location: "Bengaluru, Karnataka, India",
    image: "/images/renderease.jpeg",
    imageAlt: "RenderEase logo",
    points: [
      "Built and optimized Node.js and Express backend services with Pino logging to improve frontend-to-backend data flow and application monitoring.",
      "Integrated AWS CloudWatch for log aggregation and performance monitoring.",
      "Created technical documentation using Docusaurus to improve developer onboarding.",
    ],
  },
  {
    date: "SEP — OCT 2024",
    role: "GenAI Intern",
    company: "Sriven Groups",
    location: "",
    image: "/images/sriven.png",
    imageAlt: "Sriven Groups logo",
    points: [
      "Developed AI-integrated blog tools using HTML, CSS, JavaScript, Node.js, and Rasa.",
      "Implemented conversational AI features using natural language processing concepts.",
      "Collaborated with cross-functional teammates on user experience and deployment workflows.",
    ],
  },
  {
    date: "JAN — MAR 2024",
    role: "Data Analytics & Blockchain Intern",
    company: "BNM Institute of Technology",
    location: "Bengaluru, Karnataka, India",
    image: "/images/bnmit.png",
    imageAlt: "BNM Institute of Technology logo",
    points: [
      "Created analytical dashboards to interpret and present key metrics.",
      "Explored data visualization, pattern analysis, and blockchain fundamentals.",
      "Studied blockchain integration for secure and transparent data management.",
    ],
  },
];

export type RecognitionItem = {
  title: string;
  detail: string;
  image: string;
  imageAlt: string;
};

export const recognition: { title: string; items: RecognitionItem[] }[] = [
  {
    title: "Hackathons & accomplishments",
    items: [
      { title: "IBM Mindscape 2025 · 3rd place", detail: "August 2025 · SERA chatbot", image: "/images/IBM.jpg", imageAlt: "IBM logo" },
      { title: "IBM EcoEquify 2024", detail: "Hackathon participant · August 2024", image: "/images/IBM.jpg", imageAlt: "IBM logo" },
      { title: "SAP HackFest", detail: "Qualified and competed in regional and state rounds", image: "/images/sap.jpeg", imageAlt: "SAP logo" },
      { title: "Google Cloud Agentic AI Day", detail: "Participant · Hack2Skill", image: "/images/google-cloud.png", imageAlt: "Google Cloud logo" },
    ],
  },
  {
    title: "Certifications & learning",
    items: [
      { title: "IBM badges", detail: "AI · Web Development · Cloud Computing · Cybersecurity", image: "/images/IBM.jpg", imageAlt: "IBM logo" },
      { title: "Cybersecurity Essentials", detail: "Cisco", image: "/images/cisco.webp", imageAlt: "Cisco logo" },
      { title: "Strategy Formulation and Data Visualization", detail: "IIT Madras", image: "/images/iit-madras.png", imageAlt: "IIT Madras logo" },
      { title: "Data Analytics using Excel", detail: "Coursera", image: "/images/coursera.png", imageAlt: "Coursera logo" },
      { title: "Machine Learning & Generative AI", detail: "Infosys Springboard", image: "/images/infosys.webp", imageAlt: "Infosys logo" },
    ],
  },
];
