import {
    FaBootstrap,
    FaCss3Alt,
    FaDocker,
    FaGitAlt,
    FaGithub,
    FaHtml5,
    FaJava,
    FaJs,
    FaNodeJs,
    FaPython,
    FaReact,
} from "react-icons/fa";

import {
    SiC,
    SiExpress,
    SiMongodb,
    SiMysql,
    SiPostman,
    SiSpringboot
} from "react-icons/si";

const skills = [
    // Languages
    { name: "Java", icon: FaJava },
    { name: "Python", icon: FaPython },
    { name: "JavaScript", icon: FaJs },
    { name: "C", icon: SiC },

    // Frontend
    { name: "React", icon: FaReact },
    { name: "HTML", icon: FaHtml5 },
    { name: "CSS", icon: FaCss3Alt },
    { name: "Bootstrap", icon: FaBootstrap },

    // Backend
    { name: "Node.js", icon: FaNodeJs },
    { name: "Express.js", icon: SiExpress },
    { name: "Spring Boot", icon: SiSpringboot },

    // Databases
    { name: "MongoDB", icon: SiMongodb },
    { name: "MySQL", icon: SiMysql },

    // Tools
    { name: "Git", icon: FaGitAlt },
    { name: "GitHub", icon: FaGithub },
    { name: "Docker", icon: FaDocker },
    { name: "Postman", icon: SiPostman },

    // APIs & Services
    { name: "REST API", icon: SiPostman },
];

export default skills;