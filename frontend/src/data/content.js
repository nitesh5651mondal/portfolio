export const IDENTITY = {
    name: "NITESH MONDAL",
    roles: ["Cloud Computing", "AI/ML Engineer", "Software Development Engineer"],
    heroRoles: ["CLOUD ENGINEER", "AI/ML ENGINEER", "SOFTWARE DEVELOPMENT ENGINEER"],
    location: "Bhubaneswar, Odisha, IN",
    phone: "+91 9608532973",
    email: "mondalnitesh2000@gmail.com",
    linkedin: "https://www.linkedin.com/in/nitesh-mondal-507b7736b",
    github: "https://github.com/nitesh5651mondal",
    summary:
        "Motivated Computer Science undergraduate with a strong foundation in Cloud Computing, Artificial Intelligence, Machine Learning and Software Development. Experienced in building AI-powered applications, machine learning models and full-stack web solutions through academic and internship projects. Passionate about solving real-world problems using cloud technologies, data-driven solutions and modern software engineering practices.",
    objective:
        "Seeking opportunities as a Cloud Engineer, AI/ML Engineer or Software Development Engineer — open to Hybrid roles near my location and Remote roles.",
};

export const STATS = [
    { value: "04", label: "FEATURED PROJECTS", testid: "stat-projects" },
    { value: "01", label: "AI/ML INTERNSHIP", testid: "stat-internship" },
    { value: "05+", label: "CERTIFICATIONS", testid: "stat-certs" },
    { value: "2029", label: "B.TECH CSE GRAD", testid: "stat-grad" },
];

export const QUOTE = {
    text: "Maan lo toh sab theek Warna Sab Karab",
    author: "NITESH MONDAL",
};

export const SKILL_GROUPS = [
    {
        label: "LANGUAGES",
        code: "01",
        items: ["Python", "Java", "C", "JavaScript"],
    },
    {
        label: "WEB TECHNOLOGIES",
        code: "02",
        items: ["HTML5", "CSS3", "Flask"],
    },
    {
        label: "MACHINE LEARNING",
        code: "03",
        items: [
            "Scikit-learn",
            "Pandas",
            "NumPy",
            "Data Preprocessing",
            "Predictive Modeling",
            "Classification",
            "Regression",
        ],
    },
    {
        label: "CLOUD",
        code: "04",
        items: ["Google Cloud Platform", "Cloud Fundamentals"],
    },
    {
        label: "DATABASES",
        code: "05",
        items: ["SQL", "MySQL"],
    },
    {
        label: "TOOLS & PLATFORMS",
        code: "06",
        items: ["Git", "GitHub", "VS Code"],
    },
    {
        label: "CORE SUBJECTS",
        code: "07",
        items: [
            "Data Structures & Algorithms",
            "DBMS",
            "OOP",
            "Computer Networks",
            "Operating Systems",
        ],
    },
];

export const MARQUEE_ITEMS = [
    "PYTHON",
    "FLASK",
    "GCP",
    "SCIKIT-LEARN",
    "MYSQL",
    "JAVASCRIPT",
    "PANDAS",
    "GIT",
    "NUMPY",
    "HTML5",
];

export const PROJECTS = [
    {
        id: 1,
        index: "P.01",
        title: "GURUKUL AI",
        subtitle: "AI-POWERED PERSONALIZED LEARNING PLATFORM",
        desc: "An AI-assisted learning platform for students — adaptive assistance, interactive educational features and intelligent learning recommendations, architected to scale.",
        tags: ["Python", "Flask", "AI/ML", "Scalable Systems"],
        img: "https://images.unsplash.com/photo-1522881193457-37ae97c905bf?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwyfHx0dXRvciUyMHRlYWNoaW5nJTIwc3R1ZGVudCUyMGxhcHRvcCUyMGxlYXJuaW5nfGVufDB8fHx8MTc5NDQwNzE0OHww&ixlib=rb-4.1.0&q=85",
        year: "2025",
        status: "FEATURED",
        repo: "https://github.com/nitesh5651mondal/Face-recognition-based-attendance-monitoring-system",
        overview:
            "Gurukul AI is an AI-powered personalized learning platform that adapts to every student. It pairs on-demand AI learning assistance with interactive educational modules, and recommends what to learn next based on each learner's progress and goals — all on an architecture designed to scale.",
        how: "The platform tracks learner activity, understands weak areas through AI analysis, and generates intelligent learning recommendations — a tutor-like experience personalized for every student.",
        features: [
            "AI learning assistant that explains concepts on demand",
            "Interactive educational modules with progress tracking",
            "Intelligent recommendations for the next topic to master",
            "Scalable architecture built for growth",
        ],
        stack: ["Python", "Flask", "AI/ML", "Recommendation Logic"],
        outcome: "Focus: personalization at scale — a private AI tutor for every student.",
    },
    {
        id: 2,
        index: "P.02",
        title: "CIVICCONNECT AI",
        subtitle: "CITIZEN GRIEVANCE MANAGEMENT PLATFORM",
        desc: "AI-enabled civic platform where citizens report and track community issues through an intuitive web interface — built end-to-end with Flask and vanilla JS.",
        tags: ["Flask", "Python", "HTML5", "CSS3", "JavaScript"],
        img: "https://images.unsplash.com/photo-1789289779061-2fb536bbe64f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjh8MHwxfHNlYXJjaHwyfHxjaXR5JTIwbWFwJTIwZGF0YSUyMGRhcmt8ZW58MHx8fHwxNzk0NDAwNjkwfDA&ixlib=rb-4.1.0&q=85",
        year: "2025",
        status: "FULL-STACK",
        repo: "https://github.com/nitesh5651mondal/civicconnect-ai",
        overview:
            "AI-powered civic issue reporting and tracking system. Upload a photo, let AI identify the problem, auto-assign the right municipal department, and track resolution — all in one place. Built to cut the delays and frustration citizens face with potholes, broken streetlights, garbage accumulation, water leakage and road damage.",
        how: "An AI routing engine uses keyword matching + scoring to detect the issue type, route the complaint to the correct department, and generate a priority score (1–10) based on issue type and reported severity.",
        features: [
            "Photo upload — drag-and-drop or click to capture the civic issue",
            "AI issue detection from image and description",
            "Auto department routing to the correct municipal body",
            "Priority scoring (1–10) from issue type and severity",
            "Complaint tracking: Pending → In Progress → Resolved",
            "Search & filter by ID, area or category",
            "Admin dashboard — real-time stats, category breakdowns, resolution rates and AI insights",
            "Fully mobile responsive, minimal civic-green UI",
        ],
        stack: ["Flask", "Python", "JavaScript", "HTML5", "CSS3"],
        outcome: "One place for citizens to report, AI to route, and everyone to track resolution.",
    },
    {
        id: 3,
        index: "P.03",
        title: "FACE RECOGNITION ATTENDANCE",
        subtitle: "AUTOMATED ATTENDANCE MONITORING SYSTEM",
        desc: "Automated attendance powered by facial recognition — image processing pipelines recognize and verify student identities, cutting manual effort and lifting accuracy.",
        tags: ["Python", "Image Processing", "Computer Vision", "ML"],
        img: "https://images.unsplash.com/photo-1776329255945-15212b50cd7f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODF8MHwxfHNlYXJjaHwxfHxiaW9tZXRyaWMlMjBzY2FuJTIwZmFjZXxlbnwwfHx8fDE3OTQ0MDA2OTB8MA&ixlib=rb-4.1.0&q=85",
        year: "2025",
        status: "CV / ML",
        repo: "https://github.com/nitesh5651mondal/Face-recognition-based-attendance-monitoring-system",
        overview:
            "A Python GUI-integrated attendance system using face recognition. Biometric facial recognition algorithms automate the process of tracking presence — enhancing both accuracy and efficiency while removing manual register-keeping.",
        how: "The system captures a person's facial image through a camera, analyzes unique facial features and compares them against a pre-registered database. On a match, attendance is recorded in real time with date and time.",
        features: [
            "Interactive GUI — easy to use (tkinter)",
            "Password protection for new person registration",
            "Creates/updates a CSV file of student details on registration",
            "New attendance CSV every day, marked with proper date and time",
            "Live attendance table (ID, name, date, time) on the main screen",
        ],
        stack: ["Python", "OpenCV", "Tkinter", "Pandas", "NumPy", "CSV"],
        outcome: "Zero manual registers — attendance that marks itself, accurately.",
    },
    {
        id: 4,
        index: "P.04",
        title: "CAR PRICE PREDICTION",
        subtitle: "ML REGRESSION SYSTEM — SHADOWFOX INTERN",
        desc: "Regression model that estimates vehicle prices in real time — data cleaning, feature engineering and model optimization behind a clean prediction interface.",
        tags: ["Scikit-learn", "Pandas", "Regression", "Flask"],
        img: "https://images.unsplash.com/photo-1580014317999-e9f1936787a5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBjYXIlMjBkYXJrfGVufDB8fHx8MTc5NDQwMDY5MHww&ixlib=rb-4.1.0&q=85",
        year: "2026",
        status: "INTERNSHIP",
        repo: "https://github.com/nitesh5651mondal/ShadowFox/tree/main/Car-Price-Prediction",
        overview:
            "A machine learning regression system that estimates vehicle prices in real time, built during the ShadowFox AI/ML internship — taken from raw data to a deployed prediction interface.",
        how: "Historical vehicle data is cleaned and preprocessed, price-driving features are engineered, and a regression model is tuned and optimized — then served through a user-friendly web interface for instant predictions.",
        features: [
            "Data cleaning and preprocessing pipelines",
            "Feature engineering for price-driving factors",
            "Regression model with hyperparameter optimization",
            "Real-time web interface for instant price estimates",
        ],
        stack: ["Python", "Scikit-learn", "Pandas", "NumPy", "Flask"],
        outcome: "From raw CSV to a working price estimator — the full ML loop, shipped.",
    },
];

export const INTERNSHIP = {
    role: "AI/ML INTERN",
    company: "SHADOWFOX",
    period: "APR 2026 — MAY 2026",
    bullets: [
        "Developed machine learning applications using Python and Scikit-learn.",
        "Built predictive analytics and image classification solutions.",
        "Performed data preprocessing, feature engineering and model evaluation.",
        "Shipped Car Price Prediction System and Image Tagger projects.",
        "Used Git and GitHub for version control and project management.",
    ],
};

export const CERTIFICATIONS = [
    {
        id: 1,
        name: "Oracle Cloud Infrastructure (OCI) AI Foundations Associate",
        issuer: "ORACLE",
    },
    { id: 2, name: "Google Cloud Skills Boost Certifications", issuer: "GOOGLE CLOUD" },
    { id: 3, name: "Google Cloud Arcade Facilitator Program Certifications", issuer: "GOOGLE CLOUD" },
    { id: 4, name: "Microsoft AI Skills Fest Certificate", issuer: "MICROSOFT" },
    { id: 5, name: "ShadowFox AI/ML Internship Certificate", issuer: "SHADOWFOX" },
];

export const ACTIVITIES = [
    "Odisha Innovate 3.0 Hackathon Winner",
    "Top 30 Finalist at Abhinya 3.0 Project Showcase",
    "Volunteer, SOA Proxima 6.0",
    "Active participant in technical communities and hackathons",
    "Competitive Programming and Open Source Learning",
];

export const LANGUAGES = ["ENGLISH", "HINDI"];

export const EDUCATION = {
    school: "Siksha 'O' Anusandhan (ITER), Bhubaneswar",
    url: "https://www.soa.ac.in",
    degree: "B.Tech in Computer Science & Engineering",
    period: "2025 — 2029",
};

export const NAV_LINKS = [
    { label: "ABOUT", href: "#about", code: "01" },
    { label: "SKILLS", href: "#skills", code: "02" },
    { label: "PROJECTS", href: "#projects", code: "03" },
    { label: "EXPERIENCE", href: "#experience", code: "04" },
    { label: "CONTACT", href: "#contact", code: "05" },
];
