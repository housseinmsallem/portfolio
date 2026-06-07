export type Project = {
    id: number;
    name: string;
    description: string;
    tech: { name: string }[];
    link: string;
    img: string;
};


export const projects = [
    {
        id: 1,
        name: "Dabba Dabba",
        description:
            "Created a dashboard for client, employee and financial management.",
        tech: [
            { name: "logos:nextjs-icon" },
            { name: "devicon:nestjs" },
            { name: "logos:docker-icon" },
        ],
        link:"",
        img:"",
    },
    {
        id: 2,
        name: "CCME",
        description:
            "Created, Modified and Mainained a deployed website for CCME.",
        tech: [
            { name: "devicon:html5" },
            { name: "devicon:css3" },
            { name: "devicon:javascript" },
        ],
         link:"https://ccme.tn",
        img:"",
    },
    {
        id: 3,
        name: "Blog Webapp",
        description:
            "Created a blog application, normal CRUD operations, with comments, likes and posts.",
        tech: [
            { name: "bxl:express-js" },
            { name: "devicon:react" },

        ],
         link:"https://github.com/housseinmsallem/Blog-Platform",
        img:"",
    },
    {
        id: 4,
        name: "Aivomed",
        description:
            "Medical web application for doctors and patients, with appointment management, medical records and prescriptions.",
        tech: [
            { name: "logos:nextjs-icon" },
            { name: "devicon:nestjs" },
            { name: "logos:docker-icon" },
        ],
         link:"",
        img:"",
    },
];