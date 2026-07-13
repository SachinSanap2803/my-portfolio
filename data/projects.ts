const projects = [
    {
        id: 1,
        title: "WanderLust – Vacation Rental Platform",
        description:
            "A full-stack vacation rental platform inspired by Airbnb featuring secure authentication, property listings, reviews, image uploads, interactive maps, search & filtering and role-based access control. Integrated Cloudinary for media storage, Mapbox for geospatial visualization and deployed on Render using MongoDB Atlas.",
        image: "/projects/wanderlust.png",
        github: "https://github.com/SachinSanap2803/Wanderlust-Project",
        demo: "https://wanderlust-project-ife7.onrender.com/",
        tech: [
            "Node.js",
            "Express.js",
            "MongoDB",
            "JavaScript",
            "Bootstrap",
            "Passport.js",
            "Cloudinary",
            "Mapbox",
            "REST API",
        ],
    },

    {
        id: 2,
        title: "IntelliStroke – AI Stroke Prediction",
        description:
            "An AI-powered healthcare application that predicts stroke risk using a Hybrid CNN-LSTM deep learning model. Built a complete machine learning pipeline including preprocessing, SMOTE balancing, feature scaling and deployed the trained TensorFlow model with a Flask web application for real-time predictions.",
        image: "/projects/stroke.png",
        github: "https://github.com/SachinSanap2803/IntelliStroke",
        demo: "",
        tech: [
            "Python",
            "TensorFlow",
            "Keras",
            "Flask",
            "Scikit-learn",
            "Pandas",
            "NumPy",
        ],
    },

    {
        id: 3,
        title: "Aajcha Menu – Mess Menu Management Platform",
        description:
            "A centralized meal planning and menu management platform that enables mess administrators to update daily menus while allowing students to access real-time menu information, ratings and reviews. Features JWT authentication, REST APIs and a responsive React interface.",
        image: "/projects/menu.png",
        github: "https://github.com/SachinSanap2803/Codies_Mess",
        demo: "",
        tech: [
            "React",
            "Node.js",
            "Express.js",
            "MongoDB",
            "JWT",
            "REST API",
        ],
    },

    {
        id: 4,
        title: "Quiz Microservices Application",
        description:
            "A scalable quiz management platform built using Microservices Architecture. Designed separate Quiz and Question services with Spring Cloud Gateway, Netflix Eureka Service Discovery, secure authentication and a React frontend for quiz management and participation.",
        image: "/projects/quiz.png",
        github: "https://github.com/SachinSanap2803/quiz-microservices-app",
        demo: "",
        tech: [
            "Spring Boot",
            "Spring Cloud",
            "Netflix Eureka",
            "API Gateway",
            "React",
            "Microservices",
        ],
    },
];

export default projects;