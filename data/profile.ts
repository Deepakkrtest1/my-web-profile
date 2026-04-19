export const profile = {
  
  name: "Deepak Kumar",
  initials: "DK",
  location: "Sitamarhi, Bihar, India",
  phone: "+91-8235348070",
  email: "deepakkrtest1@gmail.com",
  tagline: "Entry-Level Software Developer | Web Developer",
  availability: "Open to Entry-Level Software Developer and Web Developer opportunities",
  heroSummary:
    "B.Tech Information Technology graduate focused on web development, Java applications, and practical problem-solving. I enjoy building clean, useful software and growing through real-world engineering work.",
  summary:
    "B.Tech Information Technology graduate with hands-on experience in web development, Java-based application building, and problem-solving. I enjoy building practical software, learning quickly, and contributing to teams that value clean implementation and continuous growth.",
  heroHighlights: [
    "B.Tech IT Graduate",
    "Web Development",
    "Java and Python",
    "Problem Solving",
  ],
  keywords: [
    "Deepak Kumar",
    "Software Developer",
    "Web Developer",
    "Fresh Graduate",
    "Java",
    "Python",
    "JavaScript",
    "GitHub Pages",
    "Jenkins",
    "Cursor",
  ],
  about: [
    "I am a recent Information Technology graduate from Haldia Institute of Technology with a strong interest in software development and web technologies.",
    "My work so far includes building a weather application with API integration, creating a Java-based ATM simulator with MySQL, and gaining exposure to Machine Learning with Python and cloud concepts during internship training.",
    "I am currently looking for opportunities where I can contribute, keep learning, and grow into a strong software engineer.",
  ],
  stats: [
    { label: "Academic Years", value: "4+" },
    { label: "Core Projects", value: "3" },
    { label: "Internship", value: "1" },
    { label: "CGPA", value: "8.03" },
  ],
  skillGroups: [
    {
      title: "Languages",
      items: ["Python", "Java", "C", "JavaScript", "PHP", "SQL"],
    },
    {
      title: "Web",
      items: ["HTML", "CSS", "JavaScript", "Responsive UI", "REST API Integration"],
    },
    {
      title: "Tools",
      items: ["Git", "GitHub", "VS Code", "IntelliJ IDEA", "Jupyter", "PyCharm"],
    },
    {
      title: "Fundamentals",
      items: ["Data Structures & Algorithms", "OOP", "DBMS", "SDLC", "Computer Networks"],
    },
  ],
  projects: [
    {
      title: "Weather App",
      stack: ["HTML", "CSS", "JavaScript", "Weather API"],
      summary:
        "Built a responsive weather application that fetches and displays real-time weather information based on user input or location.",
      bullets: [
        "Integrated a weather API to retrieve current weather details in real time.",
        "Designed a user-friendly interface with responsive layouts and clear visual hierarchy.",
        "Improved usability by dynamically updating weather information and handling API-related debugging.",
      ],
      githubLink: "https://github.com/Deepakkrtest1/Weather-App",
    },
    {
      title: "ATM Simulator System",
      stack: ["Java", "Java Swing", "AWT", "MySQL"],
      summary:
        "Developed a desktop-style ATM simulator with secure user flows and transaction operations backed by a MySQL database.",
      bullets: [
        "Implemented login and signup workflows for secure account access.",
        "Added ATM operations including deposit, withdrawal, balance enquiry, mini statement, fast cash, and PIN change.",
        "Connected Java UI components with a MySQL backend to manage user and transaction data.",
      ],
      githubLink: "https://github.com/Deepakkrtest1/ATM-Simulator-Application",
    },
    {
      title: "Training and Placement Management System",
      stack: ["JavaScript", "Node.js", "Express", "MySQL"],
      summary:
        "Built a web-based system to manage college placement activities for students, training and placement officers, and recruiting companies.",
      bullets: [
        "Implemented role-based access for TPO, Student, and Company users with tailored workflows.",
        "Developed a job posting and application system to streamline placement opportunities and submissions.",
        "Added student data management and placement tracking to monitor recruitment progress end to end.",
      ],
      githubLink: "https://github.com/Deepakkrtest1/Training-and-Placement-Management-System",
    },
  ],
  experience: [
    {
      role: "Machine Learning with Python and Cloud Computing Trainee",
      organization: "Ardent Computech Pvt. Ltd.",
      period: "Aug 2024 - Oct 2024",
      bullets: [
        "Completed a 2-month training program focused on Machine Learning with Python and Cloud Computing.",
        "Gained practical exposure to building and deploying basic ML models and understanding cloud-based workflows.",
        "Strengthened technical problem-solving, Python proficiency, and analytical thinking.",
      ],
    },
  ],
  education: [
    {
      title: "Bachelor of Technology in Information Technology",
      school: "Haldia Institute of Technology, Haldia, West Bengal",
      period: "2021 - 2025",
      detail: "CGPA: 8.03",
    },
    {
      title: "12th Standard",
      school: "M.K. College Bhutahi, Sitamarhi",
      period: "2019 - 2020",
      detail: "Bihar School Examination Board - 73.8%",
    },
    {
      title: "10th Standard",
      school: "Hellens School, Sitamarhi",
      period: "2017 - 2018",
      detail: "CBSE - 81.4%",
    },
  ],
  extracurricular: [
    {
      title: "Creative and PR Head",
      organization: "Association for Computing Machinery (ACM)",
      period: "2023 - 2025",
      detail: "Supported and conducted technical events and workshops for 300+ students.",
    },
    {
      title: "Sports Manager",
      organization: "College Activities",
      period: "2024 - 2025",
      detail: "Managed college sports events and helped ensure smooth execution and participation.",
    },
  ],
  links: {
    github: "https://github.com/Deepakkrtest1",
    linkedin: "https://www.linkedin.com/in/deepak-kumar-147578239/",
  },
} as const;
