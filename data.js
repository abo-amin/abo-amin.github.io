// Portfolio Data
const portfolioData = {
    // Basic Information
    name: "Mohamed Amin Hassan",
    nickname: "c",
    title: "Junior Software Engineering Student",
    bio: "Junior Software Engineering Student at Assiut National University, Full-Stack Developer, passionate about competitive programming and system development. Participated in ICPC contests, developed web and simulation projects.",
    // استخدام صورة المستخدم الشخصية
    profileImage: "images/profile.jpg", // سيتم استبداله بالصورة المحلية
    backgroundImage: "images/background.jpg",
    githubRepoUrl: "https://github.com/abo-amin",
    
    // Contact Information
    contact: {
        email: "aboamin.mo12@gmail.com",
        linkedin: "http://linkedin.com/in/mohamed-amin-gad",
        github: "https://github.com/abo-amin"
    },
    
    // Skills
    skills: [
        { name: "C++", icon: "devicon-cplusplus-plain", level: 90 },
        { name: "C#", icon: "devicon-csharp-plain", level: 85 },
        { name: "Java", icon: "devicon-java-plain", level: 80 },
        { name: "Python", icon: "devicon-python-plain", level: 75 },
        { name: "JavaScript", icon: "devicon-javascript-plain", level: 85 },
        { name: "HTML5", icon: "devicon-html5-plain", level: 90 },
        { name: "CSS3", icon: "devicon-css3-plain", level: 85 },
        { name: "ASP.NET Core", icon: "devicon-dotnetcore-plain", level: 80 },
        { name: "EF Core", icon: "devicon-dot-net-plain", level: 75 },
        { name: "SQL Server", icon: "devicon-microsoftsqlserver-plain", level: 80 },
        { name: "Git", icon: "devicon-git-plain", level: 85 },
        { name: "GitHub", icon: "devicon-github-plain", level: 85 },
        { name: "Bootstrap", icon: "devicon-bootstrap-plain", level: 80 },
        { name: "Figma", icon: "devicon-figma-plain", level: 70 }
    ],
    
    // Additional Skills (without icons)
    additionalSkills: [
        "OOP", "Data Structures", "Algorithms", "MVC", "Problem Solving", "Code Reviews"
    ],
    
    // Projects
    projects: [
        {
            name: "ICPC Model",
            description: "A collection of ICPC-style algorithmic problems and solutions. Includes data structures, graph theory, and dynamic programming.",
            technologies: ["C++", "Algorithms", "Competitive Programming"],
            image: "images/project1.jpg",
            sourceUrl: "https://github.com/abo-amin/icpc-modle"
        },
        {
            name: "Connect4 Game",
            description: "Classic Connect4 game with player vs player and AI modes. Built with Python and web technologies.",
            technologies: ["Python", "Flask", "JavaScript"],
            image: "images/project2.jpg",
            sourceUrl: "https://github.com/abo-amin/connect4"
        },
        {
            name: "OS Project",
            description: "Operating System simulation project. Demonstrates process management, scheduling, and memory allocation.",
            technologies: ["C++", "OS Concepts"],
            image: "images/project3.jpg",
            sourceUrl: "https://github.com/abo-amin/OS_Project"
        },
        {
            name: "Aboamin OS",
            description: "A simple educational operating system kernel for learning and experimentation.",
            technologies: ["C", "Assembly", "OS Kernel"],
            image: "images/project4.jpg",
            sourceUrl: "https://github.com/abo-amin/aboamin.os"
        },
        {
            name: "Chatbo",
            description: "A chatbot application with natural language processing and interactive UI.",
            technologies: ["Python", "NLP", "Flask"],
            image: "images/project1.jpg",
            sourceUrl: "https://github.com/abo-amin/chatbo"
        },
        {
            name: "MVC Web App",
            description: "A web application built with the MVC pattern. Includes authentication, CRUD operations, and responsive design.",
            technologies: ["C#", "ASP.NET MVC", "Bootstrap"],
            image: "images/project2.jpg",
            sourceUrl: "https://github.com/abo-amin/mvc"
        },
        {
            name: "All Public Repositories",
            description: "Explore all my public projects and repositories on GitHub.",
            technologies: ["GitHub", "Open Source"],
            image: "images/project3.jpg",
            sourceUrl: "https://github.com/abo-amin?tab=repositories"
        }
    ],
    
    // Experience
    experience: [
        {
            position: "Frontend Developer",
            company: "Personal & Open Source Projects",
            period: "2022 - 2023",
            description: "Developed responsive and interactive user interfaces using HTML, CSS, and JavaScript. Focused on user experience, accessibility, and cross-browser compatibility."
        },
        {
            position: "Backend Developer",
            company: "Personal & Open Source Projects",
            period: "2022 - 2023",
            description: "Built and maintained RESTful APIs and server-side logic using Flask (Python) and ASP.NET (C#). Integrated business logic, authentication, and data processing."
        },
        {
            position: "Database Designer & Engineer",
            company: "Personal & Open Source Projects",
            period: "2022 - 2024",
            description: "Designed, implemented, and optimized SQL/NoSQL databases. Created ER diagrams, wrote complex queries, and ensured data integrity and security."
        },
        {
            position: "ICPC-style Algorithmic Challenges",
            company: "Competitive Programming",
            period: "2022 - Present",
            description: "Participating in algorithmic challenges and competitions to improve problem-solving skills."
        },
        {
            position: "Mentor & Vice President",
            company: "ICPC Assiut National Community",
            period: "2023 - Present",
            description: "Mentoring students and organizing programming contests. Leading community initiatives and events."
        }
    ],
    
    // Education
    education: [
        {
            degree: "Bachelor of Software Engineering",
            institution: "Assiut National University",
            period: "2022 - 2026",
            gpa: "Very Good"
        }
    ],
    
    // Certificates
    certificates: [
        {
            name: "2024 ICPC ECPC Qualifications",
            date: "July 2024",
            image: "images/cert1.jpg",
            link: "https://drive.google.com/file/d/10zDdGNPNyjOQ5ScKt0nkfa7Zq4DvRL8i/view?usp=sharing"
        },
        {
            name: "2023 ICPC ECPC Qualifications",
            date: "August 2023",
            image: "images/cert2.jpg",
            link: "https://drive.google.com/file/d/1o9ijb1zh8KbGewPEFa2jqbEiqLL6zWMe/view?usp=sharing"
        },
        {
            name: "ICPC ANU Assiut Platform",
            date: "2022 - Present",
            image: "images/cert3.jpg",
            link: "https://drive.google.com/drive/folders/12aSxjaiwW0dmNsuUzPEoF_Lb0CIUhQUt"
        }
    ]
};
