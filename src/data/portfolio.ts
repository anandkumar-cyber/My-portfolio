/* =====================================================================
   PORTFOLIO CONFIG — single source of truth.
   Replace every placeholder below to personalise the whole site.

   HOW TO ADD / EDIT PROJECT SCREENSHOTS / WORK IMAGES
   ---------------------------------------------------
   1. Drop your image files into  src/assets/projects/   (e.g. shot-01.jpg)
   2. Import them at the top of this file:
        import shot1 from "../assets/projects/shot-01.jpg"
   3. Add an entry to a project's:
        - details.screenshots
        - details.showcase.work

   Example:
        { src: shot1, caption: "Describe what this screenshot shows" }

   You can also use any public URL string as src, or a "/images/....jpg"
   path if you place the file in the public/ folder.
   ===================================================================== */

import p1 from "../assets/projects/p1.jpg";
import p2 from "../assets/projects/p2.jpg";
import p3 from "../assets/projects/p3.jpg";
import p4 from "../assets/projects/p4.jpg";
import careerInputPlanner from "../assets/projects/career-input-planner.png";
import careerRecommendations from "../assets/projects/career-recommendations.png";
import careerOverview from "../assets/projects/career-overview.png";

export const portfolio = {
  /* Identity */
  name: "Anand Kumar",
  wordmark: "Anand Kumar", // short logo used in the navbar / footer
  role: "Creative Developer",
  roleLine: "AI / DATA / CYBERSECURITY / WEB", // short description of your role
  tagline: ["I BUILD", "INTELLIGENT", "SYSTEMS."], // hero headline lines

  /* Availability + location */
  status: "AVAILABLE FOR PROJECTS",
  online: true,
  location: "Greater Noida, India",
  locationShort: "Greater Noida / India",
  timezone: "IST",

  /* Contact */
  email: "4002anandkumar@gmail.com",
  resumeUrl: `${import.meta.env.BASE_URL}assets/resume.pdf`,

  /* Socials — leave href empty "" to hide a link */
  socials: [
    { label: "GitHub", handle: "@anandkumar-cyber", href: "https://github.com/anandkumar-cyber" },
    { label: "LinkedIn", handle: "in/anand-kumar-ai", href: "https://linkedin.com/in/anand-kumar-ai" },
    { label: "Instagram", handle: "@kashyap.anandd", href: "https://instagram.com/kashyap.anandd" },
  ],

  /* Hero system panel */
  system: {
    id: "SYS / 001",
    mode: "CREATIVE",
    stack: "WEB / AI",
    currently: "Building AI & web projects",
    focus: "AI • Web • Cybersecurity",
    status: "Open to opportunities",
  },

  heroPills: ["AI", "CYBERSECURITY", "WEB", "CREATIVE"],
  heroIntro:
    "I'm an AI & Data Science developer exploring web development, cybersecurity and intelligent applications, with a strong interest in design and visual storytelling.",

  /* About */
  about: {
    label: "ABOUT / 01",
    statement: [
      "I BUILD",
      "AI SYSTEMS",
      "AND DIGITAL",
      "EXPERIENCES.",
    ],
    bio: "I'm an AI & Data Science developer who enjoys building things across AI, web development and cybersecurity. I also have a strong interest in design, photography and visual editing, which influences how I approach the products I build..",
    meta: [
      { k: "Location", v: "Greater Noida, India" },
      { k: "Education", v: "B.Tech — AI & Data Science" },
      { k: "Focus", v: "AI · Cybersecurity · Web" },
      { k: "Currently", v: "Building & experimenting" },
    ],
  },

  /* Currently building */
  currently: [
    { n: "01", verb: "AI", text: "AIntelligent applications & AI integrations", state: "ACTIVE" },
    { n: "02", verb: "SECURITY", text: "Phishing detection & network security", state: "EXPLORING" },
    { n: "03", verb: "WEB", text: "Interactive web applications & interfaces", state: "LEARNING" },
    { n: "04", verb: "CREATIVE", text: "Design, photography & visual editing", state: "EXPERIMENTING" },
  ],

  /* ===================================================================
     EXPERTISE
     This section powers both the home page expertise preview and the
     rich, dedicated #/capabilities page.
     =================================================================== */
  capabilities: [
    {
      n: "01",
      title: "AI & Machine Learning",
      desc: "Building AI/ML applications, integrating AI APIs, prompt engineering, and intelligent automation systems using Python.",
      longDesc:
        "Developing practical AI applications by combining Python, machine learning fundamentals, AI APIs, and prompt engineering. I focus on building intelligent workflows, conversational assistants, and automation solutions that solve real problems efficiently.",
      methodologies: [
        {
          name: "Python AI/ML Development",
          desc: "Building practical intelligent systems and data-driven tools using Python and ML libraries.",
        },
        {
          name: "AI API Integration",
          desc: "Connecting applications with modern LLM and generative AI APIs to add intelligent capabilities.",
        },
        {
          name: "Prompt Engineering",
          desc: "Structuring precise prompts, system instructions, and multi-step reasoning workflows for reliable outputs.",
        },
        {
          name: "Intelligent Automation",
          desc: "Automating repetitive tasks and orchestrating workflows with AI-assisted logic.",
        },
      ],
      subSkills: [
        "Python",
        "Machine Learning",
        "AI APIs",
        "Prompt Engineering",
        "Intelligent Systems",
        "Automation",
        "LLM Integration",
        "Data Analysis",
      ],
      relatedWork: [
        {
          title: "JARVISH — Interactive AI Chatbot",
          role: "AI / Python Developer",
          desc: "An interactive Python-based AI chatbot with voice interaction and local device integration to assist with day-to-day digital tasks.",
          image: p1,
          link: "#/project/01",
        },
        {
          title: "AI Career Guidance System",
          role: "AI / Web Developer",
          desc: "An AI-powered web platform designed to analyze user profiles and provide personalized career recommendations.",
          image: careerRecommendations,
          link: "#/project/02",
        },
      ],
    },
    {
      n: "02",
      title: "Cybersecurity",
      desc: "Phishing detection, network security analysis, NIDS concepts, threat detection, and Python security tooling.",
      longDesc:
        "Applying cybersecurity principles to identify and mitigate digital threats. My work focuses on machine learning-based phishing URL detection, network traffic analysis, Network Intrusion Detection System (NIDS) concepts, and building Python-based security analysis tools.",
      methodologies: [
        {
          name: "Phishing & Threat Detection",
          desc: "Analyzing URL structures, lexical patterns, and domain indicators to identify malicious phishing attempts.",
        },
        {
          name: "Network Security & Protocols",
          desc: "Working with TCP/IP, DNS, OSI layer fundamentals, and packet inspection to understand traffic security.",
        },
        {
          name: "Intrusion Detection (NIDS)",
          desc: "Monitoring network traffic patterns and applying detection rules to spot anomalous behavior.",
        },
        {
          name: "Python Security Tooling",
          desc: "Developing custom scripts and tools for automated security checks and vulnerability analysis.",
        },
      ],
      subSkills: [
        "Phishing Detection",
        "Network Security",
        "NIDS",
        "Threat Detection",
        "Security Analysis",
        "TCP/IP",
        "DNS",
        "Python Security Tools",
      ],
      relatedWork: [
        {
          title: "PhishGuard: AI Threat Intelligence Engine",
          role: "Cybersecurity / AI Developer",
          desc: "A client-side AI heuristic threat engine evaluating URLs, SMS, Emails, and APKs using Gemini 2.5 Flash.",
          image: p3,
          link: "#/project/03",
        },
        {
          title: "Network Security Analysis",
          role: "Security Researcher",
          desc: "Practical exploration of network packet analysis, protocol security, and intrusion detection techniques.",
          image: p4,
          link: "#/project/03",
        },
      ],
    },
    {
      n: "03",
      title: "Web Development",
      desc: "Building responsive web applications, modern React interfaces, Node.js backends, and full-stack solutions.",
      longDesc:
        "Developing responsive, user-friendly web applications with clean architecture and modern web standards. I work with HTML, CSS, JavaScript, React, Node.js, and Firebase to build full-stack interfaces, integrate REST APIs, and ensure seamless performance across devices.",
      methodologies: [
        {
          name: "Frontend Engineering",
          desc: "Building accessible, fast, and responsive user interfaces using HTML5, modern CSS, JavaScript, and React.",
        },
        {
          name: "Component Architecture",
          desc: "Structuring clean, reusable UI components and managing responsive layouts with modern frameworks.",
        },
        {
          name: "Full-Stack & Backend",
          desc: "Connecting frontend interfaces to Node.js backends, RESTful APIs, and Firebase services.",
        },
        {
          name: "Responsive & Cross-Device UX",
          desc: "Ensuring smooth layout adaptation, optimal performance, and clean UX across mobile, tablet, and desktop.",
        },
      ],
      subSkills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Node.js",
        "Firebase",
        "REST APIs",
        "Full-Stack Development",
        "Responsive Design",
      ],
      relatedWork: [
        {
          title: "AI Career Guidance System",
          role: "AI / Web Developer",
          desc: "A responsive web application helping students explore careers and study paths using the OpenAI API.",
          image: careerRecommendations,
          link: "#/project/02",
        },
        {
          title: "PhishGuard: AI Threat Intelligence Engine",
          role: "Frontend Developer",
          desc: "An Object-Oriented vanilla JavaScript interface with structured threat reports powered by Gemini 2.5 Flash.",
          image: p3,
          link: "#/project/03",
        },
      ],
    },
    {
      n: "04",
      title: "Creative Technology",
      desc: "UI/UX design in Figma, digital photo manipulation in Photoshop & Lightroom, video editing, and motion design.",
      longDesc:
        "Bridging visual design and technical execution through UI/UX design, photo editing, color grading, and video production. I utilize Figma, Photoshop, Lightroom, Premiere Pro, and After Effects to design compelling interfaces, cinematic imagery, and engaging motion assets.",
      methodologies: [
        {
          name: "UI/UX & Visual Design",
          desc: "Designing user flows, wireframes, component libraries, and polished interface layouts in Figma.",
        },
        {
          name: "Photo Editing & Manipulation",
          desc: "Compositing, retouching, and detailed visual manipulation using Adobe Photoshop.",
        },
        {
          name: "Color Grading & Photography",
          desc: "Applying color theory, exposure balancing, and stylistic color grading in Adobe Lightroom.",
        },
        {
          name: "Video Editing & Motion Graphics",
          desc: "Editing video content, transitions, and motion graphics in Premiere Pro and After Effects.",
        },
      ],
      subSkills: [
        "UI/UX Design",
        "Figma",
        "Photoshop",
        "Lightroom",
        "Premiere Pro",
        "After Effects",
        "Photography",
        "Visual Editing",
        "Motion Design",
      ],
      relatedWork: [
        {
          title: "UI/UX & Interface Design",
          role: "UI/UX Designer",
          desc: "Creating modern, cohesive design systems, user flows, and aesthetic prototypes in Figma.",
          image: p4,
          link: "#creative",
        },
        {
          title: "Photography & Creative Visuals",
          role: "Visual Artist",
          desc: "A curated gallery of photography, color grading, and digital photo manipulations.",
          image: p1,
          link: "#creative",
        },
      ],
    },
  ],

  /* Tech stack */
  stack: [
    {
      group: "DEVELOPMENT",
      items: [
        { name: "HTML", desc: "Used to build clean page structure for portfolio and project interfaces." },
        { name: "CSS", desc: "Used for responsive layouts, dark visual systems, motion details and polished UI states." },
        { name: "JavaScript", desc: "Used for interactive browser behavior, UI logic and connecting app features." },
        { name: "React", desc: "Used to build component-based interfaces like this portfolio and project pages." },
        { name: "Node", desc: "Used for lightweight back-end logic, APIs and JavaScript tooling." },
        { name: "Firebase", desc: "Used for app data, authentication-style flows and full-stack project prototypes." },
      ],
    },
    {
      group: "AI / DATA",
      items: [
        { name: "Python", desc: "Used for AI scripts, automation tasks and data-focused project work." },
        { name: "SQL", desc: "Used to model, query and work with structured data." },
        { name: "AI APIs", desc: "Used to connect applications to language-model features and intelligent workflows. Related project: AI Personal Assistant." },
        { name: "Prompt Eng.", desc: "Used to shape clearer AI inputs and more useful model outputs." },
        { name: "Machine Learning", desc: "Used for practical AI and data science exploration, including recommendation-style project ideas." },
      ],
    },
    {
      group: "CYBERSECURITY",
      items: [
        { name: "TCP/IP", desc: "Used to understand how network communication works across connected systems." },
        { name: "OSI Model", desc: "Used as a framework for reasoning about network layers and where security issues can appear." },
        { name: "DNS", desc: "Used to understand domain resolution, web infrastructure and common security risks." },
        { name: "Network Security", desc: "Used to study how systems are protected, monitored and hardened against attacks." },
        { name: "Phishing Detection", desc: "Used to explore how suspicious links, messages and patterns can be identified." },
        { name: "NIDS", desc: "Used to understand network intrusion detection and how suspicious traffic can be monitored." },
      ],
    },
    {
      group: "CREATIVE",
      items: [
        { name: "Figma", desc: "Used for interface design, layout planning and visual system exploration." },
        { name: "Photoshop", desc: "Used for photo editing, compositing and visual asset preparation." },
        { name: "Lightroom", desc: "Used for color grading and shaping the mood of photography." },
        { name: "After Effects", desc: "Used for motion design, animated sequences and visual storytelling experiments." },
        { name: "Premiere", desc: "Used for video editing and assembling creative visual work." },
      ],
    },
  ],

  marqueeWords: [
    "AI",
    "Data",
    "Cybersecurity",
    "Web",
    "Creative",
    "Machine Learning",
    "Network Security",
    "React",
    "Python",
    "Visual Storytelling",
  ],

  /* ===================================================================
     SELECTED PROJECTS
     Each project now has:
       - a case-study page:   #/project/01
       - a showcase page:     #/project/01/showcase

     Use details.links.live for a real deployed URL.
     If it is still "#", the app automatically routes "Visit Site" to the
     internal showcase page instead.
     =================================================================== */
  projects: [
    {
      n: "01",
      title: "JARVISH — INTERACTIVE AI CHATBOT",
      category: "AI / PYTHON / NLP",
      year: "2026",
      layout: "full",
      image: p1,
      description:
        "An interactive, responsive Python-based AI chatbot supporting voice activation and local device integration to assist with day-to-day digital tasks.",
      tech: ["Python", "NLP", "AI Functionality", "Voice Interaction"],
      link: "#",
      details: {
        status: "IN PROGRESS",
        role: "Python / AI Developer",
        timeline: "Personal Project",
        overview: [
          "JARVISH is an interactive AI chatbot built with Python and Natural Language Processing (NLP) to assist users with day-to-day digital tasks.",
          "The project features local device integration and supports voice activation and voice interaction, providing a responsive conversational interface on the user's system.",
        ],
        highlights: [
          "Interactive AI chatbot functionality",
          "Voice activation and speech-based interaction",
          "Local integration with user device",
          "Responsive task handling for daily digital activities",
        ],
        process: [
          {
            phase: "01",
            title: "Chatbot Logic & NLP",
            text: "Structured natural language processing flows and conversational response handling in Python.",
          },
          {
            phase: "02",
            title: "Voice Interaction",
            text: "Integrated speech recognition and voice activation for hands-free user interaction.",
          },
          {
            phase: "03",
            title: "Device Integration",
            text: "Connected chatbot commands with local device actions to handle day-to-day digital tasks.",
          },
          {
            phase: "04",
            title: "Testing & Refinement",
            text: "Tested voice responsiveness and conversational accuracy across common commands.",
          },
        ],
        challenge: {
          title: "Smooth voice interaction and local responsiveness",
          text: "Ensuring prompt voice recognition and reliable conversational responses while integrating cleanly with local device operations.",
        },
        outcome: [
          "A responsive, voice-enabled Python AI chatbot.",
          "Hands-on experience implementing NLP concepts and voice interaction.",
          "A functional foundation for everyday local digital assistance.",
        ],
        screenshots: [
          {
            src: p1,
            caption: "JARVISH conversational interface",
          },
          {
            src: p2,
            caption: "Voice interaction and response view",
          },
        ],
        links: {
          live: "#",
          code: "#",
        },
        showcase: {
          intro:
            "JARVISH demonstrates an interactive AI chatbot built in Python with NLP and voice activation capabilities to assist with daily digital tasks.",
          note:
            "This project runs locally on device; screenshots and walkthrough materials represent the interactive interface.",
          facts: [
            {
              label: "Project type",
              value: "Interactive AI chatbot",
            },
            {
              label: "Core technologies",
              value: "Python, NLP, AI functionality",
            },
            {
              label: "Interaction",
              value: "Voice activation & text chat",
            },
            {
              label: "Platform",
              value: "Local device integration",
            },
          ],
          work: [
            {
              label: "WORK / 01",
              title: "Conversational Chatbot",
              text: "The primary NLP-driven dialogue system answering queries and processing inputs.",
              image: p1,
            },
            {
              label: "WORK / 02",
              title: "Voice Activation Module",
              text: "Speech recognition pipeline enabling hands-free voice interaction.",
              image: p2,
            },
            {
              label: "WORK / 03",
              title: "Local Device Integration",
              text: "Python-based task handling interacting directly with the user's system environment.",
              image: p1,
            },
          ],
          future: [
            "Refine natural language comprehension across broader conversational topics.",
            "Expand local voice commands for additional everyday device tasks.",
            "Publish documentation and project demonstration once ready.",
          ],
        },
      },
    },
    {
      n: "02",
      title: "AI CAREER GUIDANCE SYSTEM",
      category: "AI / WEB DEVELOPMENT",
      year: "2025",
      layout: "split-right",
      image: careerRecommendations,
      description:
        "A web-based AI career guidance application that helps students explore relevant opportunities and study paths based on their interests and inputs.",
      tech: ["HTML", "CSS", "JavaScript", "OpenAI API"],
      link: "https://anandkumar-cyber.github.io/career-guidance-using-ai-/",
      details: {
        status: "COMPLETED",
        role: "AI / Web Developer",
        timeline: "College Project",
        overview: [
          "The AI Career Guidance System is a web application created to help students explore relevant career paths and opportunities based on their interests and desire for continued study in their field.",
          "Students provide input from different perspectives via keyboard entries, and an LLM powered by the OpenAI API reviews the responses to generate personalized, actionable career guidance.",
        ],
        highlights: [
          "Web-based career guidance tailored for students",
          "OpenAI API integration for LLM-powered recommendations",
          "Multi-perspective keyboard input collection",
          "Clean, responsive frontend built with HTML, CSS, and JavaScript",
        ],
        process: [
          {
            phase: "01",
            title: "Interface Design",
            text: "Designed a clean, straightforward web interface using HTML and CSS for student question input.",
          },
          {
            phase: "02",
            title: "Input Flow",
            text: "Built the JavaScript logic to collect structured user responses entered via keyboard from various perspectives.",
          },
          {
            phase: "03",
            title: "OpenAI API Integration",
            text: "Connected student responses to the OpenAI API so the LLM evaluates the input and generates tailored career advice.",
          },
          {
            phase: "04",
            title: "Testing & Refinement",
            text: "Tested the end-to-end guidance generation to ensure coherent, relevant suggestions for different fields.",
          },
        ],
        challenge: {
          title: "Prompt structuring for practical career advice",
          text: "Designing prompts that allow the LLM to effectively evaluate student inputs from multiple perspectives and return clear, relevant guidance.",
        },
        outcome: [
          "A functional, live AI-powered career guidance web application.",
          "Hands-on experience integrating the OpenAI API with vanilla JavaScript frontend development.",
          "A practical digital tool helping students discover career and study options.",
        ],
        screenshots: [
          {
            src: careerInputPlanner,
            caption: "Student input & career planner interface",
          },
          {
            src: careerRecommendations,
            caption: "AI career recommendations with match percentages & roadmaps",
          },
          {
            src: careerOverview,
            caption: "Career guidance overview & sample student profile",
          },
        ],
        links: {
          live: "https://anandkumar-cyber.github.io/career-guidance-using-ai-/",
          code: "https://github.com/anandkumar-cyber/career-guidance-using-ai-",
        },
        showcase: {
          intro:
            "The AI Career Guidance System demonstrates how web frontends and the OpenAI API can combine to deliver personalized guidance for students navigating career and study choices.",
          note:
            "The project is live on GitHub Pages with open source code available on GitHub.",
          facts: [
            {
              label: "Project type",
              value: "Web-based AI career guidance",
            },
            {
              label: "Frontend stack",
              value: "HTML, CSS, JavaScript",
            },
            {
              label: "AI engine",
              value: "OpenAI API (LLM)",
            },
            {
              label: "Target audience",
              value: "Students exploring career paths",
            },
          ],
          work: [
            {
              label: "WORK / 01",
              title: "Student Input / Career Planner",
              text: "Keyboard-driven input screens capturing student interests, favorite subjects, strengths, and study goals.",
              image: careerInputPlanner,
            },
            {
              label: "WORK / 02",
              title: "AI Career Recommendations",
              text: "Tailored career options showing match percentages, ideal streams, core skills, and step-by-step roadmaps.",
              image: careerRecommendations,
            },
            {
              label: "WORK / 03",
              title: "Career Guidance Overview",
              text: "Student-centered introduction connecting personal interests and strengths with relevant academic fields.",
              image: careerOverview,
            },
          ],
          future: [
            "Refine prompt templates to support more specialized academic disciplines.",
            "Enhance visual formatting of the guidance results for easier reading.",
            "Explore additional question categories to capture deeper student interests.",
          ],
        },
      },
    },
    {
      n: "03",
      title: "PhishGuard: AI Threat Intelligence Engine",
      category: "CYBERSECURITY / AI / JAVASCRIPT",
      year: "2025",
      layout: "image-heavy",
      image: p3,
      description:
        "A client-side AI heuristic analysis tool powered by Google Gemini 2.5 Flash that detects phishing attempts, social engineering tactics, and malicious payloads across URLs, SMS messages, Emails, and APK packages.",
      tech: [
        "JavaScript (ES6)",
        "Google Gemini 2.5 Flash",
        "JSON Schema",
        "Heuristic Analysis",
        "HTML5",
        "CSS3",
        "Fetch API",
      ],
      link: "https://lucifer12049.github.io/phishguard/",
      details: {
        status: "COMPLETED",
        role: "Cybersecurity / AI Developer",
        timeline: "College Project",
        overview: [
          "PhishGuard: AI Threat Intelligence Engine is a client-side cybersecurity tool that evaluates potential phishing attempts, social engineering tactics, and malicious payloads across multiple input vectors including URLs, SMS messages, Emails, and APK packages.",
          "Built with an Object-Oriented JavaScript architecture and Async/Await Fetch API, the application parses and normalizes input data, evaluates 50+ heuristic threat vectors (such as domain spoofing, urgency triggers, homograph attacks, and suspicious TLDs), and leverages Google Gemini 2.5 Flash with Structured Outputs (JSON Schema) to render risk assessments, severity flags, and actionable recommendations.",
        ],
        highlights: [
          "Multi-vector detection for URLs, SMS messages, Emails, and APK packages",
          "Powered by Google Gemini 2.5 Flash with Structured Outputs & JSON Schema",
          "Heuristic analysis engine checking 50+ threat vectors (homographs, domain spoofing, TLDs)",
          "Client-side risk assessment rendering with severity flags and mitigation guidance",
        ],
        process: [
          {
            phase: "01",
            title: "Input Parsing & Normalization",
            text: "Structured modular input parsers extracting structural data from submitted URLs, raw SMS, email headers/bodies, and APK metadata.",
          },
          {
            phase: "02",
            title: "Heuristic Threat Evaluation",
            text: "Implemented client-side heuristic rules scanning 50+ threat indicators including homograph permutations, urgency triggers, and suspicious domain patterns.",
          },
          {
            phase: "03",
            title: "Gemini 2.5 Flash Integration",
            text: "Integrated Google Gemini 2.5 Flash using Async/Await Fetch API and JSON Schema structured outputs for consistent, machine-readable threat verdicts.",
          },
          {
            phase: "04",
            title: "Client-Side HUD Rendering",
            text: "Developed dynamic UI components displaying granular risk scores, severity badges, vector breakdowns, and actionable remediation steps.",
          },
        ],
        challenge: {
          title: "Client-side multi-vector threat extraction",
          text: "Normalizing diverse attack vectors (text, links, package descriptors) and guaranteeing consistent JSON threat schema responses from the LLM without a traditional backend layer.",
        },
        outcome: [
          "A fully functional, client-side threat intelligence engine deployed on GitHub Pages.",
          "End-to-end integration of Google Gemini 2.5 Flash Structured Outputs with object-oriented JavaScript.",
          "Practical demonstration of combining heuristic threat detection with generative AI for cybersecurity analysis.",
        ],
        screenshots: [
          {
            src: p3,
            caption: "PhishGuard threat intelligence interface",
          },
          {
            src: p4,
            caption: "Structured threat report and severity flags",
          },
        ],
        links: {
          live: "https://phishguard-i.vercel.app/",
          code: "https://github.com/Lucifer12049/phishguard",
        },
        showcase: {
          intro:
            "PhishGuard: AI Threat Intelligence Engine demonstrates client-side cybersecurity analysis, combining multi-vector heuristic checks with Google Gemini 2.5 Flash structured threat modeling.",
          note:
            "Production Security Note: For production deployments, direct client-side API requests and keys should be proxied through a secure backend gateway.",
          facts: [
            {
              label: "Project type",
              value: "Client-side AI threat engine",
            },
            {
              label: "Core AI",
              value: "Google Gemini 2.5 Flash",
            },
            {
              label: "Supported vectors",
              value: "URLs, SMS, Emails, APK packages",
            },
            {
              label: "Architecture",
              value: "OOP Vanilla JS, Fetch API, JSON Schema",
            },
          ],
          work: [
            {
              label: "WORK / 01",
              title: "Multi-Vector Input Parser",
              text: "Normalizes URLs, messages, email bodies, and package metadata for heuristic extraction.",
              image: p3,
            },
            {
              label: "WORK / 02",
              title: "Gemini Structured Engine",
              text: "Leverages Gemini 2.5 Flash and strict JSON schemas to generate structured threat intelligence.",
              image: p4,
            },
            {
              label: "WORK / 03",
              title: "Threat Verdict Dashboard",
              text: "Renders risk severity levels, triggered threat vectors, and recommended security actions.",
              image: p3,
            },
          ],
          future: [
            "Migrate API calls and key management behind a secure backend proxy.",
            "Add offline heuristic fallback mode when network connectivity is restricted.",
            "Introduce batch threat scanning for enterprise logs and bulk message feeds.",
          ],
        },
      },
    },
  ],

  /* Creative work gallery */
  creative: [
    { label: "UI Design", year: "2026", span: "lg", caption: "Interface exploration" },
    { label: "Photography", year: "2026", span: "sm", caption: "Light & mood study" },
    { label: "Motion", year: "2025", span: "sm", caption: "Animated sequence" },
    { label: "Photo Edit", year: "2025", span: "md", caption: "Compositing & grade" },
  ],

  /* Journey */
 journey: [

  {
    year: "2026",
    kind: "Building",
    text: "Building AI, cybersecurity and web projects while developing my portfolio and technical skills."
  },

  {
    year: "2025",
    kind: "Projects",
    text: "Developed practical projects including PhishGuard and an AI Career Guidance System."
  },

  {
    year: "2024",
    kind: "AI & Data Science",
    text: "Continued my B.Tech journey in Artificial Intelligence & Data Science while strengthening my technical foundation."
  },

  {
    year: "2023",
    kind: "Started",
    text: "Began exploring programming, web development, AI and creative digital work."
  },

],

  /* ===================================================================
     CERTIFICATIONS SECTION
     Differentiated into technical and creative certificates.
     Each certificate has a detail page showing the PDF/image preview,
     course description, modules, and skills gained.

     HOW TO ADD YOUR OWN CERTIFICATES:
     1. Add a unique `n` id (e.g., "t4", "c4")
     2. Drop your certificate PDF/image into  src/assets/projects/
     3. Import it at the top of this file:  import cert1 from "../assets/projects/cert-01.jpg"
     4. Reference it in the `certificateImage` field
     5. Set `pdfUrl` to the PDF download link (public/ folder or external URL)
     =================================================================== */
  certificates: {
    technical: [
      {
        n: "t1",
        name: "AI Foundation (Google)",
        issuer: "ADD DETAILS",
        date: "ADD DETAILS",
        id: "ADD DETAILS",
        link: "",
        duration: "ADD DETAILS",
        description: "ADD DETAILS",
        modules: ["ADD DETAILS"],
        skills: ["ADD DETAILS"],
        certificateImage: "",
        pdfUrl: "",
      },
      {
        n: "t2",
        name: "Google AI",
        issuer: "ADD DETAILS",
        date: "ADD DETAILS",
        id: "ADD DETAILS",
        link: "",
        duration: "ADD DETAILS",
        description: "ADD DETAILS",
        modules: ["ADD DETAILS"],
        skills: ["ADD DETAILS"],
        certificateImage: "",
        pdfUrl: "",
      },
      {
        n: "t3",
        name: "Microsoft AI",
        issuer: "ADD DETAILS",
        date: "ADD DETAILS",
        id: "ADD DETAILS",
        link: "",
        duration: "ADD DETAILS",
        description: "ADD DETAILS",
        modules: ["ADD DETAILS"],
        skills: ["ADD DETAILS"],
        certificateImage: "",
        pdfUrl: "",
      },
      {
        n: "t4",
        name: "Python",
        issuer: "ADD DETAILS",
        date: "ADD DETAILS",
        id: "ADD DETAILS",
        link: "",
        duration: "ADD DETAILS",
        description: "ADD DETAILS",
        modules: ["ADD DETAILS"],
        skills: ["ADD DETAILS"],
        certificateImage: "",
        pdfUrl: "",
      },
      {
        n: "t5",
        name: "Python Bootcamp (Let's Upgrade)",
        issuer: "ADD DETAILS",
        date: "ADD DETAILS",
        id: "ADD DETAILS",
        link: "",
        duration: "ADD DETAILS",
        description: "ADD DETAILS",
        modules: ["ADD DETAILS"],
        skills: ["ADD DETAILS"],
        certificateImage: "",
        pdfUrl: "",
      },
      {
        n: "t6",
        name: "Java Bootcamp (Let's Upgrade)",
        issuer: "ADD DETAILS",
        date: "ADD DETAILS",
        id: "ADD DETAILS",
        link: "",
        duration: "ADD DETAILS",
        description: "ADD DETAILS",
        modules: ["ADD DETAILS"],
        skills: ["ADD DETAILS"],
        certificateImage: "",
        pdfUrl: "",
      },
      {
        n: "t7",
        name: "Startup & Legal",
        issuer: "ADD DETAILS",
        date: "ADD DETAILS",
        id: "ADD DETAILS",
        link: "",
        duration: "ADD DETAILS",
        description: "ADD DETAILS",
        modules: ["ADD DETAILS"],
        skills: ["ADD DETAILS"],
        certificateImage: "",
        pdfUrl: "",
      },
    ],
    creative: [
      {
        n: "c1",
        name: "Adobe After Effects",
        issuer: "ADD DETAILS",
        date: "ADD DETAILS",
        id: "ADD DETAILS",
        link: "",
        duration: "ADD DETAILS",
        description: "ADD DETAILS",
        modules: ["ADD DETAILS"],
        skills: ["ADD DETAILS"],
        certificateImage: "",
        pdfUrl: "",
      },
      {
        n: "c2",
        name: "Adobe Image Editing",
        issuer: "ADD DETAILS",
        date: "ADD DETAILS",
        id: "ADD DETAILS",
        link: "",
        duration: "ADD DETAILS",
        description: "ADD DETAILS",
        modules: ["ADD DETAILS"],
        skills: ["ADD DETAILS"],
        certificateImage: "",
        pdfUrl: "",
      },
      {
        n: "c3",
        name: "Photoshop Foundation",
        issuer: "ADD DETAILS",
        date: "ADD DETAILS",
        id: "ADD DETAILS",
        link: "",
        duration: "ADD DETAILS",
        description: "ADD DETAILS",
        modules: ["ADD DETAILS"],
        skills: ["ADD DETAILS"],
        certificateImage: "",
        pdfUrl: "",
      },
      {
        n: "c4",
        name: "UI/UX Road Map",
        issuer: "ADD DETAILS",
        date: "ADD DETAILS",
        id: "ADD DETAILS",
        link: "",
        duration: "ADD DETAILS",
        description: "ADD DETAILS",
        modules: ["ADD DETAILS"],
        skills: ["ADD DETAILS"],
        certificateImage: "",
        pdfUrl: "",
      },
    ],
  },

  /* Testimonials */
  testimonials: [
    {
      quote: "The work feels thoughtful, technically strong and visually polished — exactly what we hoped for.",
      name: "Project Collaborator",
      role: "Placeholder — replace with a real review",
    },
    {
      quote: "Rare combination of solid engineering and genuine design sensibility. Easy to recommend.",
      name: "Team Lead",
      role: "Placeholder — replace with a real review",
    },
  ],
};

export type Project = (typeof portfolio.projects)[number];
export type StackGroup = (typeof portfolio.stack)[number];
export type Capability = (typeof portfolio.capabilities)[number];

/** Look up a project by its number ("01" … "04"). */
export function getProject(n: string | undefined) {
  return portfolio.projects.find((p) => p.n === n);
}

/** Look up a capability by its number ("01" … "04"). */
export function getCapability(n: string | undefined) {
  return portfolio.capabilities.find((c) => c.n === n);
}

/** Look up a certificate by its id (e.g., "t1", "c2"). Searches both technical and creative arrays. */
export function getCertificate(n: string | undefined) {
  if (!n) return undefined;
  const tech = portfolio.certificates.technical.find((c) => c.n === n);
  if (tech) return { ...tech, category: "technical" as const };
  const creative = portfolio.certificates.creative.find((c) => c.n === n);
  if (creative) return { ...creative, category: "creative" as const };
  return undefined;
}

/** Returns true when the URL is a real link and not just a placeholder. */
export function hasRealUrl(url?: string) {
  return Boolean(url && url.trim() && url !== "#");
}

/** Internal showcase route used until a real live URL is available. */
export function getProjectShowcasePath(n: string) {
  return `/project/${n}/showcase`;
}
