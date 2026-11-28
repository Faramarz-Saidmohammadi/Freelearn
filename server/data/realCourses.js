export const seedInstructors = [
  {
    _id: "seed_instructor_maya_chen",
    name: "Maya Chen",
    email: "maya.chen@freelearn.example",
    imageUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=256&q=80",
  },
  {
    _id: "seed_instructor_omar_farooq",
    name: "Omar Farooq",
    email: "omar.farooq@freelearn.example",
    imageUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&q=80",
  },
  {
    _id: "seed_instructor_sarah_johnson",
    name: "Sarah Johnson",
    email: "sarah.johnson@freelearn.example",
    imageUrl:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=256&q=80",
  },
  {
    _id: "seed_instructor_luis_martinez",
    name: "Luis Martinez",
    email: "luis.martinez@freelearn.example",
    imageUrl:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=256&q=80",
  },
];

const youtube = (videoId) => `https://www.youtube.com/watch?v=${videoId}`;

const courseVideos = {
  mern: youtube("7CqJlxBYj-M"),
  react: youtube("bMknfKXIFA8"),
  pythonData: youtube("r-uOLxNrNk8"),
  javascript: youtube("PkZNo7MFNFg"),
  figma: youtube("c9Wg6Cb_YlU"),
  cloud: youtube("SOTamWNgDKc"),
  cybersecurity: youtube("U_P23SqJaDc"),
  promptEngineering: youtube("_ZvnD73m40o"),
};

export const realCourses = [
  {
    courseTitle: "Full-Stack MERN Web Development",
    courseDescription:
      "<p>Build and deploy a complete MERN application with authentication, protected routes, MongoDB models, REST APIs, and a polished React interface.</p><ul><li>Design reusable React components.</li><li>Create Express controllers and Mongoose schemas.</li><li>Connect frontend forms to real backend APIs.</li></ul>",
    courseThumbnail:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    educator: "seed_instructor_maya_chen",
    isPublished: true,
    enrolledStudents: [
      "seed_student_001",
      "seed_student_002",
      "seed_student_003",
      "seed_student_004",
      "seed_student_005",
      "seed_student_006",
      "seed_student_007",
      "seed_student_008",
      "seed_student_009",
      "seed_student_010",
      "seed_student_011",
      "seed_student_012",
    ],
    courseRatings: [
      { userId: "seed_student_001", rating: 5 },
      { userId: "seed_student_002", rating: 5 },
      { userId: "seed_student_003", rating: 4 },
      { userId: "seed_student_004", rating: 5 },
      { userId: "seed_student_005", rating: 4 },
    ],
    courseContent: [
      {
        chapterId: "mern-foundations",
        chapterTitle: "Project Foundations",
        chapterContent: [
          {
            lectureId: "mern-setup",
            lectureTitle: "Set up the MERN workspace",
            lectureUrl: courseVideos.mern,
            videoSource: "youtube",
            lectureDuration: 18,
            isPreviewFree: true,
          },
          {
            lectureId: "mern-architecture",
            lectureTitle: "Plan data models, routes, and screens",
            lectureUrl: courseVideos.mern,
            videoSource: "youtube",
            lectureDuration: 22,
            isPreviewFree: false,
          },
        ],
      },
      {
        chapterId: "mern-api",
        chapterTitle: "Express and MongoDB API",
        chapterContent: [
          {
            lectureId: "mern-models",
            lectureTitle: "Create Mongoose models and validation",
            lectureUrl: courseVideos.mern,
            videoSource: "youtube",
            lectureDuration: 28,
            isPreviewFree: false,
          },
          {
            lectureId: "mern-auth",
            lectureTitle: "Protect endpoints with authenticated requests",
            lectureUrl: courseVideos.mern,
            videoSource: "youtube",
            lectureDuration: 31,
            isPreviewFree: false,
          },
        ],
      },
      {
        chapterId: "mern-ui",
        chapterTitle: "React Client Integration",
        chapterContent: [
          {
            lectureId: "mern-react-data",
            lectureTitle: "Fetch, cache, and render course data",
            lectureUrl: courseVideos.mern,
            videoSource: "youtube",
            lectureDuration: 25,
            isPreviewFree: false,
          },
          {
            lectureId: "mern-deploy",
            lectureTitle: "Prepare the app for deployment",
            lectureUrl: courseVideos.mern,
            videoSource: "youtube",
            lectureDuration: 20,
            isPreviewFree: false,
          },
        ],
      },
    ],
  },
  {
    courseTitle: "Modern React 19 and Vite",
    courseDescription:
      "<p>Learn modern React patterns by building a fast Vite application with hooks, context, routing, forms, and production-ready component structure.</p><ul><li>Use hooks and context with confidence.</li><li>Build predictable routing flows.</li><li>Keep components small, testable, and reusable.</li></ul>",
    courseThumbnail:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1200&q=80",
    educator: "seed_instructor_maya_chen",
    isPublished: true,
    enrolledStudents: [
      "seed_student_013",
      "seed_student_014",
      "seed_student_015",
      "seed_student_016",
      "seed_student_017",
      "seed_student_018",
      "seed_student_019",
    ],
    courseRatings: [
      { userId: "seed_student_013", rating: 5 },
      { userId: "seed_student_014", rating: 4 },
      { userId: "seed_student_015", rating: 5 },
      { userId: "seed_student_016", rating: 5 },
    ],
    courseContent: [
      {
        chapterId: "react-core",
        chapterTitle: "React Core Patterns",
        chapterContent: [
          {
            lectureId: "react-components",
            lectureTitle: "Component thinking and composition",
            lectureUrl: courseVideos.react,
            videoSource: "youtube",
            lectureDuration: 19,
            isPreviewFree: true,
          },
          {
            lectureId: "react-state",
            lectureTitle: "State, derived state, and effects",
            lectureUrl: courseVideos.react,
            videoSource: "youtube",
            lectureDuration: 27,
            isPreviewFree: false,
          },
        ],
      },
      {
        chapterId: "react-app",
        chapterTitle: "Building the App",
        chapterContent: [
          {
            lectureId: "react-router",
            lectureTitle: "Create nested routes and layouts",
            lectureUrl: courseVideos.react,
            videoSource: "youtube",
            lectureDuration: 23,
            isPreviewFree: false,
          },
          {
            lectureId: "react-api",
            lectureTitle: "Connect pages to backend APIs",
            lectureUrl: courseVideos.react,
            videoSource: "youtube",
            lectureDuration: 24,
            isPreviewFree: false,
          },
        ],
      },
    ],
  },
  {
    courseTitle: "Practical Python for Data Analysis",
    courseDescription:
      "<p>Use Python to clean messy datasets, explore trends, and produce practical reports with pandas, notebooks, and charts.</p><ul><li>Work with CSV and JSON files.</li><li>Clean missing and inconsistent values.</li><li>Summarize real business questions with charts.</li></ul>",
    courseThumbnail:
      "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=1200&q=80",
    educator: "seed_instructor_omar_farooq",
    isPublished: true,
    enrolledStudents: [
      "seed_student_020",
      "seed_student_021",
      "seed_student_022",
      "seed_student_023",
      "seed_student_024",
      "seed_student_025",
      "seed_student_026",
      "seed_student_027",
      "seed_student_028",
    ],
    courseRatings: [
      { userId: "seed_student_020", rating: 5 },
      { userId: "seed_student_021", rating: 5 },
      { userId: "seed_student_022", rating: 5 },
      { userId: "seed_student_023", rating: 4 },
      { userId: "seed_student_024", rating: 5 },
    ],
    courseContent: [
      {
        chapterId: "python-setup",
        chapterTitle: "Python Analysis Setup",
        chapterContent: [
          {
            lectureId: "python-notebooks",
            lectureTitle: "Install Python and start a notebook",
            lectureUrl: courseVideos.pythonData,
            videoSource: "youtube",
            lectureDuration: 16,
            isPreviewFree: true,
          },
          {
            lectureId: "python-data-types",
            lectureTitle: "Lists, dictionaries, and tabular data",
            lectureUrl: courseVideos.pythonData,
            videoSource: "youtube",
            lectureDuration: 26,
            isPreviewFree: false,
          },
        ],
      },
      {
        chapterId: "python-pandas",
        chapterTitle: "Data Cleaning with pandas",
        chapterContent: [
          {
            lectureId: "python-import-data",
            lectureTitle: "Import CSV files and inspect columns",
            lectureUrl: courseVideos.pythonData,
            videoSource: "youtube",
            lectureDuration: 24,
            isPreviewFree: false,
          },
          {
            lectureId: "python-cleaning",
            lectureTitle: "Handle missing values and duplicates",
            lectureUrl: courseVideos.pythonData,
            videoSource: "youtube",
            lectureDuration: 29,
            isPreviewFree: false,
          },
          {
            lectureId: "python-visuals",
            lectureTitle: "Create charts for the final report",
            lectureUrl: courseVideos.pythonData,
            videoSource: "youtube",
            lectureDuration: 21,
            isPreviewFree: false,
          },
        ],
      },
    ],
  },
  {
    courseTitle: "JavaScript Algorithms and Problem Solving",
    courseDescription:
      "<p>Practice the problem-solving patterns that make JavaScript interviews and daily engineering work feel much less mysterious.</p><ul><li>Master arrays, objects, maps, and sets.</li><li>Recognize common algorithm patterns.</li><li>Write clear solutions under constraints.</li></ul>",
    courseThumbnail:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    educator: "seed_instructor_luis_martinez",
    isPublished: true,
    enrolledStudents: [
      "seed_student_029",
      "seed_student_030",
      "seed_student_031",
      "seed_student_032",
      "seed_student_033",
      "seed_student_034",
    ],
    courseRatings: [
      { userId: "seed_student_029", rating: 4 },
      { userId: "seed_student_030", rating: 5 },
      { userId: "seed_student_031", rating: 4 },
      { userId: "seed_student_032", rating: 5 },
    ],
    courseContent: [
      {
        chapterId: "js-foundations",
        chapterTitle: "Problem-Solving Foundations",
        chapterContent: [
          {
            lectureId: "js-big-o",
            lectureTitle: "Think about time and space complexity",
            lectureUrl: courseVideos.javascript,
            videoSource: "youtube",
            lectureDuration: 20,
            isPreviewFree: true,
          },
          {
            lectureId: "js-arrays",
            lectureTitle: "Array and string practice patterns",
            lectureUrl: courseVideos.javascript,
            videoSource: "youtube",
            lectureDuration: 32,
            isPreviewFree: false,
          },
        ],
      },
      {
        chapterId: "js-patterns",
        chapterTitle: "Core Algorithm Patterns",
        chapterContent: [
          {
            lectureId: "js-two-pointers",
            lectureTitle: "Two pointers and sliding windows",
            lectureUrl: courseVideos.javascript,
            videoSource: "youtube",
            lectureDuration: 30,
            isPreviewFree: false,
          },
          {
            lectureId: "js-hashmaps",
            lectureTitle: "Hash maps for fast lookups",
            lectureUrl: courseVideos.javascript,
            videoSource: "youtube",
            lectureDuration: 25,
            isPreviewFree: false,
          },
        ],
      },
    ],
  },
  {
    courseTitle: "UI/UX Design with Figma",
    courseDescription:
      "<p>Move from blank canvas to usable product screens with research notes, wireframes, visual systems, and interactive prototypes in Figma.</p><ul><li>Translate user goals into interface flows.</li><li>Create reusable design components.</li><li>Prototype and review product interactions.</li></ul>",
    courseThumbnail:
      "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1200&q=80",
    educator: "seed_instructor_sarah_johnson",
    isPublished: true,
    enrolledStudents: [
      "seed_student_035",
      "seed_student_036",
      "seed_student_037",
      "seed_student_038",
      "seed_student_039",
    ],
    courseRatings: [
      { userId: "seed_student_035", rating: 5 },
      { userId: "seed_student_036", rating: 5 },
      { userId: "seed_student_037", rating: 4 },
    ],
    courseContent: [
      {
        chapterId: "ux-research",
        chapterTitle: "Design Discovery",
        chapterContent: [
          {
            lectureId: "ux-problem",
            lectureTitle: "Define the user problem",
            lectureUrl: courseVideos.figma,
            videoSource: "youtube",
            lectureDuration: 17,
            isPreviewFree: true,
          },
          {
            lectureId: "ux-flow",
            lectureTitle: "Map the user journey",
            lectureUrl: courseVideos.figma,
            videoSource: "youtube",
            lectureDuration: 21,
            isPreviewFree: false,
          },
        ],
      },
      {
        chapterId: "ux-figma",
        chapterTitle: "Figma Production",
        chapterContent: [
          {
            lectureId: "ux-components",
            lectureTitle: "Build a small component system",
            lectureUrl: courseVideos.figma,
            videoSource: "youtube",
            lectureDuration: 28,
            isPreviewFree: false,
          },
          {
            lectureId: "ux-prototype",
            lectureTitle: "Create and test a clickable prototype",
            lectureUrl: courseVideos.figma,
            videoSource: "youtube",
            lectureDuration: 24,
            isPreviewFree: false,
          },
        ],
      },
    ],
  },
  {
    courseTitle: "Cloud Foundations for Web Developers",
    courseDescription:
      "<p>Understand the cloud concepts web developers use every day: deployments, environments, object storage, managed databases, logs, and basic scaling.</p><ul><li>Choose the right hosting model for a project.</li><li>Manage environment variables safely.</li><li>Read logs and debug failed deployments.</li></ul>",
    courseThumbnail:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
    educator: "seed_instructor_omar_farooq",
    isPublished: true,
    enrolledStudents: [
      "seed_student_040",
      "seed_student_041",
      "seed_student_042",
      "seed_student_043",
      "seed_student_044",
      "seed_student_045",
      "seed_student_046",
      "seed_student_047",
    ],
    courseRatings: [
      { userId: "seed_student_040", rating: 4 },
      { userId: "seed_student_041", rating: 4 },
      { userId: "seed_student_042", rating: 5 },
      { userId: "seed_student_043", rating: 4 },
    ],
    courseContent: [
      {
        chapterId: "cloud-basics",
        chapterTitle: "Cloud Basics",
        chapterContent: [
          {
            lectureId: "cloud-hosting",
            lectureTitle: "Hosting models and deployment targets",
            lectureUrl: courseVideos.cloud,
            videoSource: "youtube",
            lectureDuration: 18,
            isPreviewFree: true,
          },
          {
            lectureId: "cloud-env",
            lectureTitle: "Environment variables and secrets",
            lectureUrl: courseVideos.cloud,
            videoSource: "youtube",
            lectureDuration: 20,
            isPreviewFree: false,
          },
        ],
      },
      {
        chapterId: "cloud-operations",
        chapterTitle: "Operations",
        chapterContent: [
          {
            lectureId: "cloud-storage",
            lectureTitle: "Files, images, and object storage",
            lectureUrl: courseVideos.cloud,
            videoSource: "youtube",
            lectureDuration: 22,
            isPreviewFree: false,
          },
          {
            lectureId: "cloud-logs",
            lectureTitle: "Logs, monitoring, and simple rollbacks",
            lectureUrl: courseVideos.cloud,
            videoSource: "youtube",
            lectureDuration: 26,
            isPreviewFree: false,
          },
        ],
      },
    ],
  },
  {
    courseTitle: "Cybersecurity Essentials for Beginners",
    courseDescription:
      "<p>Learn practical security habits for building and using web applications, from passwords and phishing to secure APIs and dependency hygiene.</p><ul><li>Recognize common web application risks.</li><li>Secure accounts and sessions.</li><li>Build safer habits for everyday development.</li></ul>",
    courseThumbnail:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80",
    educator: "seed_instructor_luis_martinez",
    isPublished: true,
    enrolledStudents: [
      "seed_student_048",
      "seed_student_049",
      "seed_student_050",
      "seed_student_051",
      "seed_student_052",
      "seed_student_053",
    ],
    courseRatings: [
      { userId: "seed_student_048", rating: 5 },
      { userId: "seed_student_049", rating: 4 },
      { userId: "seed_student_050", rating: 5 },
      { userId: "seed_student_051", rating: 4 },
    ],
    courseContent: [
      {
        chapterId: "security-user",
        chapterTitle: "Personal Security",
        chapterContent: [
          {
            lectureId: "security-threats",
            lectureTitle: "Threats developers and learners actually face",
            lectureUrl: courseVideos.cybersecurity,
            videoSource: "youtube",
            lectureDuration: 15,
            isPreviewFree: true,
          },
          {
            lectureId: "security-passwords",
            lectureTitle: "Passwords, MFA, and account recovery",
            lectureUrl: courseVideos.cybersecurity,
            videoSource: "youtube",
            lectureDuration: 19,
            isPreviewFree: false,
          },
        ],
      },
      {
        chapterId: "security-web",
        chapterTitle: "Web App Security",
        chapterContent: [
          {
            lectureId: "security-apis",
            lectureTitle: "Secure API requests and validation",
            lectureUrl: courseVideos.cybersecurity,
            videoSource: "youtube",
            lectureDuration: 27,
            isPreviewFree: false,
          },
          {
            lectureId: "security-deps",
            lectureTitle: "Dependency updates and security reviews",
            lectureUrl: courseVideos.cybersecurity,
            videoSource: "youtube",
            lectureDuration: 22,
            isPreviewFree: false,
          },
        ],
      },
    ],
  },
  {
    courseTitle: "AI Tools for Productive Workflows",
    courseDescription:
      "<p>Use AI assistants thoughtfully for research, writing, planning, coding, and review while keeping quality, privacy, and human judgment in the loop.</p><ul><li>Write prompts that produce useful drafts.</li><li>Review AI output for accuracy and tone.</li><li>Create repeatable workflows for everyday tasks.</li></ul>",
    courseThumbnail:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
    educator: "seed_instructor_sarah_johnson",
    isPublished: true,
    enrolledStudents: [
      "seed_student_054",
      "seed_student_055",
      "seed_student_056",
      "seed_student_057",
      "seed_student_058",
      "seed_student_059",
      "seed_student_060",
      "seed_student_061",
      "seed_student_062",
      "seed_student_063",
    ],
    courseRatings: [
      { userId: "seed_student_054", rating: 5 },
      { userId: "seed_student_055", rating: 5 },
      { userId: "seed_student_056", rating: 4 },
      { userId: "seed_student_057", rating: 5 },
      { userId: "seed_student_058", rating: 5 },
    ],
    courseContent: [
      {
        chapterId: "ai-basics",
        chapterTitle: "AI Workflow Basics",
        chapterContent: [
          {
            lectureId: "ai-use-cases",
            lectureTitle: "Choose the right AI task",
            lectureUrl: courseVideos.promptEngineering,
            videoSource: "youtube",
            lectureDuration: 18,
            isPreviewFree: true,
          },
          {
            lectureId: "ai-prompts",
            lectureTitle: "Prompt structure for reliable drafts",
            lectureUrl: courseVideos.promptEngineering,
            videoSource: "youtube",
            lectureDuration: 24,
            isPreviewFree: false,
          },
        ],
      },
      {
        chapterId: "ai-quality",
        chapterTitle: "Quality and Review",
        chapterContent: [
          {
            lectureId: "ai-fact-checking",
            lectureTitle: "Check claims, sources, and assumptions",
            lectureUrl: courseVideos.promptEngineering,
            videoSource: "youtube",
            lectureDuration: 21,
            isPreviewFree: false,
          },
          {
            lectureId: "ai-team-workflows",
            lectureTitle: "Document reusable team workflows",
            lectureUrl: courseVideos.promptEngineering,
            videoSource: "youtube",
            lectureDuration: 23,
            isPreviewFree: false,
          },
        ],
      },
    ],
  },
];
