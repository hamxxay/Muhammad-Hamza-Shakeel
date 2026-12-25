import type { Job, Project } from "@/types";
export const profile = {
  name: "Muhammad Hamza Shakeel",
  title: "Full Stack Software Engineer",
  location: "Islamabad, Pakistan",
  about: "I build web and mobile apps, from database design to deployment.",
  email: "Hamza.muhammad9181@gmail.com",
  linkedin: "https://www.linkedin.com/in/muhammad-hamza-shakeel",
  github: "https://github.com/hamxxay",
  degree: ["BS in Computer Science", "IQRA University", "2021 – 2025"],
  certificates: [
    [
      "Machine Learning Specialization",
      "DeepLearning.AI / Stanford University",
    ],
    ["Natural Language Processing Specialization", "DeepLearning.AI"],
    ["Google AI Essentials", "Google"],
  ],
  skills: {
    Languages: "JavaScript, TypeScript, C#, Java, C++, Dart, SQL, HTML/CSS",
    Backend:
      "ASP.NET, PostgreSQL, Supabase, Firebase, REST API design and integration, authentication flows, cloud-hosted backends",
    Practices:
      "Object-oriented programming, data structures and algorithms, Git, GitHub, Agile, Scrum, debugging, code review",
    "Data & ML":
      "scikit-learn, TensorFlow, PyTorch, Pandas, NumPy, Matplotlib, Google Looker Studio",
  },
};
export const jobs: Job[] = [
  [
    "Web & Mobile App Developer",
    "Shazad Adil & Co · Islamabad, Pakistan",
    "Jan 2026 – Present",
    "I helped build interactive dashboards tailored to each client’s business data and worked with the team to revamp the front end of Eaccounting360, an ERP system. I build and maintain responsive web apps in React.js and mobile apps in React Native using reusable components. My team uses Git to collaborate on bug fixes, new features and frontend performance improvements.",
  ],
  [
    "Data Visualization Associate Intern",
    "Excelerate",
    "Aug 2025 – Sep 2025",
    "I cleaned and analyzed raw datasets with a cross-functional team and presented findings to stakeholders through dashboards.",
  ],
  [
    "IELTS & OET Invigilator",
    "AEO Pakistan",
    "Oct 2022 – Present",
    "I coordinate exam-day logistics and handle test materials securely under international testing protocols.",
    "Part-time",
  ],
];
export const projects: Project[] = [
  {
    slug: "worknest",
    flow: ["Angular web app", "REST APIs", "SQL Server"],
    name: "WorkNest",
    line: "Coworking space management platform with a fully integrated CRM.",
    stack: "Angular · SQL Server · REST APIs",
    url: "https://worknestpk.com/",
    screens: [
      ["1440", "Website", "WorkNest public homepage"],
      ["390", "Mobile", "WorkNest mobile homepage"],
      ["admin", "Dashboard", "Admin dashboard reconstruction · Sample data"],
      ["org", "Staff chart", "Staff chart reconstruction · Sample data"],
    ],
    overview:
      "WorkNest combines a fully integrated CRM with desk and office booking across multiple coworking branches.",
    sections: {
      Role: "I designed, built and deployed the platform, from the database schema to the frontend.",
      Challenge:
        "A desk number only makes sense within a branch and its seating plan. WorkNest needs to match each booking with an available desk or office in the right location.",
      Solution:
        "I built a booking workflow around configurable seat layouts. Administrators manage spaces by branch, and WorkNest assigns desks or offices automatically.",
      Architecture:
        "The Angular frontend communicates with a REST API layer backed by a relational SQL Server database.",
      Features:
        "Staff use the CRM to track leads and manage customer relationships. In the same portal, they manage quotations, bookings, rent schedules and billing. The dashboard shows occupancy and active bookings, and the staff chart shows reporting relationships.",
      Outcome:
        "I deployed WorkNest across multiple coworking branches so staff can manage customer relationships and workspace bookings in one place.",
    },
  },
  {
    slug: "openstudio-ai",
    flow: ["CSV in the browser", "Python in WebAssembly", "Models & reports"],
    name: "OpenStudio AI",
    line: "Machine learning studio that runs entirely in the browser.",
    stack: "Next.js · React · TypeScript · Python · WebAssembly (Pyodide)",
    url: "https://openstudio-ai.vercel.app",
    screens: [
      ["home", "Website", "OpenStudio AI homepage with the Iris sample"],
      ["390", "Mobile", "OpenStudio AI mobile homepage"],
      ["models", "Model Arena", "Six algorithms compared on the Iris sample"],
      ["unsupervised", "Clusters", "K-means clusters in the Unsupervised Studio"],
      ["research", "Research", "Benchmark results on 30 public datasets"],
    ],
    overview:
      "OpenStudio AI trains, compares and explains machine learning models on a CSV file without uploading the data.",
    sections: {
      Challenge:
        "Comparing models usually means setting up Python or sending data to a server. It is also easy to trust a score that comes from leaked data.",
      Solution:
        "I built a studio that runs the whole experiment on the user’s device. It can split data at random, by group or by time, and its pipeline builder refuses steps that would leak data.",
      Architecture:
        "The interface is a static Next.js export. A web worker runs the Python engine through Pyodide, so no application server is needed. The engine contains compact implementations of the algorithms, checked against scikit-learn.",
      Features:
        "Users can compare seven algorithms, see which features a model relies on and predict new rows. They can also explore clusters without a target column, and export a report or a Python project that repeats the run.",
      Outcome:
        "The app is live with three case studies on real data. I benchmarked it on 30 public datasets and published the results, including where FLAML and AutoGluon score higher.",
      Limits:
        "Files can have up to 2,000 rows and 30 columns. The app is meant for learning and small experiments, not high-stakes decisions.",
    },
  },
  {
    slug: "art-auction",
    flow: ["Flutter marketplace", "Supabase", "PostgreSQL"],
    name: "Art Auction",
    line: "Real-time bidding · Flutter & Supabase",
    stack: "Flutter · Supabase (PostgreSQL)",
    concept: "Artwork discovery and live bidding",
    overview:
      "A mobile marketplace where artists can sell artwork and buyers can bid in real time.",
    sections: {
      Challenge:
        "Buyers need to see the artwork and follow changing bids during an auction.",
      Solution:
        "The app combines secure sign-in, cloud storage for artwork images and live bidding.",
      Architecture: "The Flutter app uses Supabase with PostgreSQL.",
    },
  },
  {
    slug: "smart-kitchen",
    flow: ["Groceries & filters", "Edamam REST API", "Recipe matches"],
    name: "Smart Kitchen",
    line: "Recipe recommendations · Flutter & Firebase",
    stack: "Flutter · Firebase · Edamam REST API · GetX",
    concept: "Grocery selection and a recommended recipe",
    overview:
      "Smart Kitchen suggests recipes based on groceries people already have.",
    sections: {
      Challenge:
        "A recipe can match the available ingredients and still conflict with an allergy or dietary preference.",
      Solution:
        "The app considers groceries, health labels and allergies together when recommending recipes.",
      Architecture:
        "The Flutter app integrates the Edamam REST API and uses Firebase and GetX.",
    },
  },
  {
    slug: "whatsapp-lead-qualification",
    flow: ["WhatsApp Cloud API", "n8n classification", "Google Sheets"],
    name: "WhatsApp Lead Qualification",
    line: "n8n · WhatsApp Cloud API",
    stack: "n8n · WhatsApp Cloud API · Google Sheets",
    overview:
      "An automated workflow sorts incoming WhatsApp inquiries by lead priority.",
    sections: {
      Problem: "Incoming inquiries required manual triage.",
      Solution:
        "An n8n workflow classifies leads as Hot, Warm or Cold in real time.",
      Outcome: "Automated classification reduced manual triage.",
    },
  },
  {
    slug: "solar-energy-forecasting",
    flow: ["Five years of data", "Stacking & voting", "Solar forecast"],
    name: "Solar Energy Forecasting",
    line: "12% lower MAE vs. baseline",
    stack: "Python · scikit-learn · Pandas",
    overview:
      "An ensemble model forecasts solar generation using five years of historical data.",
    sections: {
      Challenge: "Improve forecast accuracy against baseline models.",
      Solution: "I trained an ensemble regressor using stacking and voting.",
      Outcome:
        "Mean absolute error (MAE) was 12% lower than the baseline models.",
    },
  },
];
