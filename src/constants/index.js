import {
  creator,
  fastforward,
  launchacademy,
  monsterworldwide,
  citizens,
  modernReactSite,
  ecommerce,
  crowdFundingBlockChain,
  openAIArticleSummary,
} from "../assets";

// TODO: Replace creator icon with a handyman/tools image

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const experiences = [
  {
    title: "Freelance Handyman & Landscaper",
    company_name: "Self-Employed",
    icon: creator,
    iconBg: "#383E56",
    date: "2023 - Present",
    link: "/handyman",
    bullets: [
      "Took on a wide range of home improvement projects including interior painting, electrical work (outlets, switches, light fixtures), and exterior trim replacement.",
      "Built custom outdoor playsets from the ground up — handling everything from design to the final build.",
      "Designed and constructed raised garden beds and vegetable gardens, combining a love of outdoor work with practical results.",
      "Comfortable jumping between skilled trades and physical labor — if something needs fixing or building, it gets done.",
    ],
  },
  {
    title: "Front End Developer",
    company_name: "Fast Forward",
    icon: fastforward,
    iconBg: "#383E56",
    date: "Nov 2020 - Mar 2023",
    bullets: [
      "Built three large healthcare calculator apps used by over 1,500 sales reps using React, CSS, and Redux.",
      "Cut development time in half by building a component library with Storybook and Material UI.",
      "Supported a large enterprise Boston-area hospital website with over 300,000 monthly visitors, working closely with stakeholders to incorporate their needs and demo changes.",
      "Built over 20 CI/CD pipelines for 7 sites using Azure DevOps, triggering visual regression testing to improve release quality.",
      "Collaborated with cross-functional teams including designers and other developers to ship high-quality products.",
      "Implemented responsive design and ensured cross-browser compatibility.",
    ],
  },
  {
    title: "Full Stack Developer",
    company_name: "Launch Academy",
    icon: launchacademy,
    iconBg: "#383E56",
    date: "March 2020 - June 2020",
    bullets: [
      "Participated in an intensive web development bootcamp practicing full-stack development.",
      "Built web apps using React and styled interfaces with CSS/SCSS and Foundation.",
      "Developed a Rails back-end with a PostgreSQL database and serialized API endpoints.",
    ],
  },
  {
    title: "Sales Operations Analyst",
    company_name: "Monster Worldwide",
    icon: monsterworldwide,
    iconBg: "#E6DEDD",
    date: "Apr 2015 - Oct 2019",
    bullets: [
      "Cut support requests by 70% by analyzing order data using Salesforce and VBA to identify bottlenecks in Salesforce adoption.",
      "Designed and executed end-to-end testing for the Salesforce Lightning deployment.",
      "Worked on a cross-functional Agile SCRUM team to resolve operational issues and initiatives tracked in JIRA.",
    ],
  },
  {
    title: "Business Analyst",
    company_name: "Citizens Financial Group",
    icon: citizens,
    iconBg: "#E6DEDD",
    date: "Jan 2007 - Oct 2014",
    bullets: [
      "Reduced processing time by 80% by building Access databases to monitor and report monthly portfolio analytics.",
      "Defined, researched, and resolved trade and asset issues with brokers and internal stakeholders.",
    ],
  },
];

const projects = [
  {
    name: "Modern React Landing Page",
    description: "Modern example of a responsive React landing page.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: modernReactSite,
    source_code_link: "https://github.com/mattmoniz/modern_react_website",
    project_url: "https://main.dy8ptiuetuxsx.amplifyapp.com/",
  },
  {
    name: "E-Commerce Site",
    description:
      "Modern e-commerce storefront built with Next.js on the front end, Sanity as a headless Content Management System, and Stripe API payment integration.",
    tags: [
      {
        name: "NextJS",
        color: "blue-text-gradient",
      },
      {
        name: "Sanity CMS",
        color: "green-text-gradient",
      },
      {
        name: "Stripe",
        color: "pink-text-gradient",
      },
    ],
    image: ecommerce,
    source_code_link: "https://github.com/mattmoniz/nextjs-ecommerce-app",
    project_url: "https://ecommerce-app-mattmoniz.vercel.app/",
  },
  {
    name: "Blockchain Crowdfunding Site",
    description:
      "Demo blockchain crowdfunding app that allows users to create or donate to demo campaigns using test cryptocurrency.",
    tags: [
      {
        name: "React",
        color: "blue-text-gradient",
      },
      {
        name: "thirdweb",
        color: "green-text-gradient",
      },
      {
        name: "Tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: crowdFundingBlockChain,
    source_code_link: "https://github.com/mattmoniz/Crowdfunding-Blockchain",
    project_url: "https://mellifluous-centaur-e8704e.netlify.app/",
  },
  {
    name: "OpenAI Article Summarizer",
    description:
      "Web app that takes the URL of a lengthy article and generates a concise AI-powered summary.",
    tags: [
      {
        name: "React",
        color: "blue-text-gradient",
      },
      {
        name: "OpenAI",
        color: "green-text-gradient",
      },
      {
        name: "Tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: openAIArticleSummary,
    source_code_link: "https://github.com/mattmoniz/ai-reader",
    project_url: "https://lucky-marzipan-55ba96.netlify.app/",
  },
];

export { experiences, projects };
