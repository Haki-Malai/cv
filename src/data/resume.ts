export interface Project {
  id: string;
  title: string;
  quote: string;
  description: string;
  link?: {
    url: string;
    label?: string;
    icon?: "gamepad";
  };
  repository?: string;
}

const projects: Project[] = [
  {
    id: "packetloss",
    title: "PACKETLOSS",
    link: {
      url: "https://packetloss.hakimalai.com",
      label: "Play in browser",
      icon: "gamepad",
    },
    repository: "https://github.com/Haki-Malai/PACKETLOSS",
    quote: "A network-themed browser maze arcade game that grew out of my earlier Pac-Man project.",
    description: `PACKETLOSS is built with TypeScript, Three.js, Vite, and React, with desktop and mobile controls.
      Players recover data bits, evade enemies, and use power cores, portals, and weapons to navigate the maze.
      It features solo play and private Battle Royale rooms backed by an authoritative Node.js WebSocket server, with accounts, synchronized profiles, and saved scores.
      The AWS infrastructure uses Lambda APIs and DynamoDB for backend services and persistence, with S3 and CloudFront serving the frontend.`,
  },
  {
    id: "secure-waypoint",
    title: "secure-waypoint",
    repository: "https://github.com/Haki-Malai/secure-waypoint",
    quote: "A clean, modular FastAPI backend for authentication and user management.",
    description: `I built secure-waypoint with separate API, controller, and repository layers to keep request handling, business logic, and database access organized.
      It includes JWT access and refresh tokens, bcrypt password hashing, and role-based access control for users, moderators, and administrators.
      User management supports CRUD operations, current-user profiles, username search, pagination, and creation-year filtering.
      The backend uses asynchronous SQLAlchemy with PostgreSQL, provides OpenAPI and ReDoc documentation, and includes Alembic migration scaffolding.
      Docker Compose runs the API, PostgreSQL, and Nginx, while GitHub Actions runs linting, formatting checks, and pytest coverage against PostgreSQL.`,
  },
  {
    id: "ticketparser",
    title: "TicketParser",
    link: {
      url: "https://ticketparser.io",
    },
    quote: "Internal registration required for full access.",
    description: `Developed for Hakra and since discontinued, TicketParser matched ticket information with relevant events by extracting key details such as event name, date, and location from a ticket.
      It processed this data by filtering significant keywords and querying events from the Skybox API.
      The front end interface allowed users to input ticket information, while the back-end handled event filtering and classification based on keyword relevance and time compatibility.
      The application was deployed on AWS using ECS for scalable hosting and S3 for storage, ensuring reliability and efficiency in ticket-to-event matching.`,
  },
  {
    id: "arctic-fox",
    title: "Arctic Fox",
    quote: "A Flask and React CMS for file and folder management.",
    description: `Built on my thesis work, Arctic Fox combines a Flask API and React interface with role-based authorization, OAuth2 authentication, and OpenAPI documentation.
      AWS and Terraform support deployment.`,
  },
  {
    id: "digital-odyssey",
    title: "digital-odyssey",
    repository: "https://github.com/Haki-Malai/digital-odyssey",
    quote: "A Flask-Powered Ecommerce Application",
    description: `Digital Odyssey is a versatile ecommerce web application built with the Python Flask framework, featuring a full range of functionalities for both user and administrative tasks.
      This application not only supports product browsing and order processing but also includes a custom CMS for backend management accessible via an /admin page.
      It incorporates Elasticsearch to enhance search capabilities, along with a responsive design for a seamless user experience across devices.
      The README in the repository provides detailed setup and usage instructions, showcasing its readiness for both development and deployment.`,
  },
  {
    id: "gemh-info-extractor",
    title: "GEMH Info Extractor",
    repository: "https://github.com/Haki-Malai/gemh-info-extractor",
    quote: "Python-Based Data Parsing Tool",
    description: `The GEMH Info Extractor is a Python project designed to parse text files and extract detailed information about companies.
      It accurately identifies and extracts a company’s official name, GEMH number, website details, and the registration date from the provided texts.
      This data is then structured by a specialized DataExtractor class, utilizing specific patterns and attributes to ensure precision.
      The extracted information is stored in a MySQL database and can be queried through a RESTful API, which also offers live documentation.
      This tool is ideal for streamlined data extraction and efficient information management, all accessible via a user-friendly API documented on a dedicated web page.`,
  },
  {
    id: "identifying-covid-19-infection-cases-in-twitter-text-a-machine-learning-approach",
    title: "Identifying Covid-19 infection cases in Twitter text: A Machine Learning approach",
    repository: "https://github.com/Haki-Malai/Covid-19-Tweet-Classifier",
    quote: "Harnessing social media for public health: From tweets to treatment.",
    description: `This project utilizes machine learning to identify tweets indicating COVID-19 infections, distinguishing them from general COVID-related discussions.
      Using a dataset of 2000 annotated tweets, a bidirectional recurrent neural network (BRNN) was implemented, achieving an F1-score of 0.98.
      This study demonstrates the potential of social media data in real-time epidemic monitoring and addresses challenges such as data imbalance and informal language.`,
  },
  {
    id: "baby-cry-detection-using-cnns-in-matlab",
    title: "Baby Cry Detection Using CNNs in MATLAB",
    repository: "https://github.com/Haki-Malai/baby-cry-detection",
    quote: "Turning sound into insight: Enhancing care with technology",
    description: `This MATLAB application employs convolutional neural networks (CNNs) to detect baby crying sounds from audio inputs.
      Utilizing the ESC-50 dataset, the project involves preprocessing audio into mel spectrograms and training a neural network with these data.
      The app features a trained model that analyzes sounds from the microphone to determine if a baby is crying, displaying results visually through color-coded indicators and a mel spectrogram of the audio.
      The process includes data categorization, spectrogram generation, and network training, culminating in a practical tool for baby cry detection.`,
  },
  {
    id: "javascript-games",
    title: "JavaScript Games",
    repository: "https://github.com/Haki-Malai/Games",
    quote: "Early projects built primarily to learn and experiment with web technologies.",
    description: `I built this collection roughly 6–7 years ago to learn HTML, CSS, and JavaScript through hands-on projects.
      It includes adaptations of Tetris, Pac-Man, SudokuX, and Hyper Sudoku, with much of the artwork created by me.
      These games reflect my early experiments with game logic, browser interactions, and design. The Pac-Man project later evolved into PACKETLOSS, featured above.`,
  },
];

export const resume = {
  name: "Haki Malai",
  title: "Software Developer",
  email: "hakimalai@outlook.com",
  phone: "(+30) 6955065511",
  website: "https://hakimalai.com/",
  github: "https://github.com/Haki-Malai",
  repositoryLabel: "Repository",
  linkedin: "https://www.linkedin.com/in/haki-m",
  profileImage: "/images/profile.jpg",
  greeting: "Hi there, thanks for stopping by!",
  employmentNote: "Currently happily employed at",
  about: `I’m a software engineer with a curious and analytical mindset who enjoys solving problems, learning new things, and taking on challenges.
    I like finding simple, practical solutions while keeping the bigger picture in mind, balancing long-term thinking with the urgency of the situation.
    I value collaboration and teamwork, and strive to bring creativity, dedication, and a positive attitude to every project.
    I’m always looking for ways to improve, both personally and professionally.`,
  outsideOfWork: `Outside of work, I love socializing and staying active. I practice martial arts and meditate, and lately I’ve been especially fond of long walks.
    I also enjoy traveling and learning new languages.
    When I want to unwind, I like watching movies, reading fantasy novels, or playing chess.`,
  experience: {
    exponential: {
      name: "Exponential",
      url: "https://exponential.vc/",
      role: "Full Stack Developer",
      tenure: { start: { year: 2025, month: 10 } },
      summary: {
        web: "Exponential is a venture capital firm that invests in early-stage startups. Its engineers work alongside the teams it backs to help them build their products. As a full-stack engineer, I’ve built cloud infrastructure and sign-in flows, developed interactive 3D design tools, and tested how reliably AI assistants handle real tasks. I also regularly advise teams on technical decisions and help them improve how they plan and coordinate their work, including on projects they implement independently.",
        pdf: "Build software with teams at Exponential’s portfolio companies and advise them on architecture, project planning, and delivery.",
      },
      contributionsTitle: "Here are some of my contributions to these startups:",
      companies: [
        {
          name: "Judgmatic",
          url: "https://judgmatic.ai/",
          accomplishments: [
            "Built the AWS infrastructure for development, staging, and production. Automated releases with Terraform and GitHub Actions, scaled the API with demand, and added database snapshots before production migrations.",
            "Owned authentication, including the migration from Auth0 to Amazon Cognito, user invitations, password recovery, and authenticator-app MFA.",
            "Built the web UI that HR and payroll teams use to review wage-and-hour findings, record decisions in bulk, and manage which findings clients can see.",
          ],
        },
        {
          name: "Roomr",
          url: "https://www.roomr.ai/",
          accomplishments: [
            "Built a 3D wall editor for interior designers to place openings, apply materials to individual wall regions, and lay out shaker, slat, or tile panelling.",
            "Added rulers that snap to 3D surfaces, camera orbit controls, and multi-object selection for measuring and editing furnished rooms.",
            "Implemented AI moodboard generation from design briefs and reference images, with tools to upload images, edit them, and arrange them into layouts.",
          ],
        },
        {
          name: "Heavi AI",
          url: "https://heaviai.com/",
          accomplishments: [
            "Proposed embedding-based retrieval (RAG) for truck-parts identification, evaluated it against the existing agentic search, and showed the team how it cut token usage and returned answers substantially faster.",
            "Implemented tool-response replay so engineers could test changes against the same recorded supplier responses across runs.",
            "Built an evaluation pipeline that turns chat transcripts and expected behaviors into repeatable test cases, grades the assistant’s answers, and reports token usage and estimated cost per run.",
          ],
        },
        {
          name: "Latency Labs",
          url: "https://latencylabs.ai/",
          accomplishments: [
            "Implemented Temporal workflows that provision GPUs for Mindcraft research campaigns. Built the API and interface for comparing GPU options and estimating compute needs before a run.",
          ],
        },
        {
          name: "Unbound",
          url: "https://www.unbound.io/",
          accomplishments: [
            "Researched how to generate textured GLB models from reference images in less time and at lower compute cost. Used TRELLIS.2 to test multi-view sampling methods and prototype a texturing workflow guided by an existing mesh.",
          ],
        },
        {
          name: "Redouble AI",
          url: "https://redouble.ai/",
          accomplishments: [
            "Added expandable steps and a final-result preview to the AI workflow trace viewer so engineers could inspect tool inputs, outputs, and nested calls in context.",
          ],
        },
        {
          name: "Phenix Space",
          url: "https://phenixspace.ai/",
          accomplishments: [
            "Built a satellite rendezvous simulation view with mission playback, ground tracks, and orbital overlays so users could follow the satellites through each phase.",
          ],
        },
      ],
    },
    earlierRoles: [
      {
        name: "Gaspar AI",
        role: "Full Stack Developer",
        location: "Athens, Greece",
        tenure: { start: { year: 2024, month: 9 }, end: { year: 2025, month: 10 } },
        accomplishments: [
          {
            web: "Built real-time chat with Django Channels and WebSockets so customers could talk to Gaspar’s bot directly on the website. Rebuilt the Angular frontend in React and TypeScript, with React Query caching and live updates.",
            pdf: "Extended the Angular app with Django Channels and WebSocket chat so customers could reach Gaspar’s bot directly from the website as well as through Slack and Microsoft Teams.",
          },
          { pdf: "Rebuilt the Angular frontend in React and TypeScript. Used composable hooks and context for shared state, and React Query for caching and live updates." },
          "Configured Kubernetes deployments across multiple subdomains so the team could roll out the new frontend gradually.",
          {
            web: "Built an in-house knowledge base backed by Amazon S3 and added password sign-in, account recovery, and first-time user flows alongside OAuth2.",
            pdf: "Built an in-house knowledge base backed by Amazon S3 so teams could manage their own content and reduce their reliance on Confluence and Google Drive.",
          },
          { pdf: "Added password sign-in, account recovery, and first-time user flows alongside OAuth2." },
          {
            web: "Integrated ticketing, identity, email, and storage services. Built API clients and webhook handlers that accounted for pagination, retries, rate limits, and duplicate requests.",
            pdf: "Integrated ticketing, identity, email, and storage services. Built API clients and webhook handlers with pagination, retries, rate limiting, and idempotency keys. Standardized data models and error handling across connectors.",
          },
          "Handled on-call incidents across the web app, API, and background workers. Used Sentry and Grafana to diagnose failures, coordinated fixes or rollbacks, and verified recovery.",
        ],
      },
      {
        name: "Hakra LTD",
        role: "Full Stack Developer",
        location: "Remote",
        tenure: { start: { year: 2022, month: 5 }, end: { year: 2024, month: 9 } },
        accomplishments: [
          "Led the Coinseats frontend redesign. Internal analytics showed a 27% increase in organic traffic and a 14% increase in user engagement.",
          {
            web: "Led development of the Section Mapper MVP, which used natural language processing to match data across ticketing platforms. Refactored pricing algorithms and added features to the team’s manual pricing tool.",
            pdf: "Led development of the Section Mapper MVP, which used natural language processing to match data across ticketing platforms.",
          },
          { pdf: "Refactored pricing algorithms, brought legacy Python code into line with PEP 8, and added features to the manual pricing tool." },
          {
            web: "Launched TicketParser, a Flask and React application for matching tickets to events and synchronizing inventory. It reduced manual ticket parsing time by more than 90%.",
            pdf: "Launched TicketParser using Flask, React, and Docker to match tickets to events and synchronize inventory across providers. The application reduced manual ticket parsing time by more than 90%.",
          },
          {
            web: "Built email alerts for ticket availability and price changes with Node.js, Express, and MongoDB. Automated deployments to AWS ECS and S3 with GitHub Actions, shortening release times and supporting 99.9% uptime.",
            pdf: "Built email alerts for ticket availability and price changes with Node.js, Express, and MongoDB.",
          },
          { pdf: "Automated backend and frontend deployments to AWS ECS and S3 with GitHub Actions, shortening release times and supporting 99.9% uptime." },
        ],
      },
      {
        name: "Concise Technologies LTD",
        role: "Full Stack Developer",
        location: "Remote",
        tenure: { start: { year: 2021, month: 4 }, end: { year: 2022, month: 5 } },
        accomplishments: [
          "Built interactive scientific calculators in JavaScript, HTML, and CSS, and developed and maintained web applications and services with React, Node.js, and MongoDB.",
          "Prototyped a real-time chat application with React Native, Node.js, a NoSQL database, and WebSockets.",
          "Wrote Python scripts to automate repetitive tasks for the team.",
        ],
      },
    ],
  } as const,
  education: {
    institution: "Ionian University",
    degree: "BA in Informatics",
    year: 2024,
    location: "Corfu, Greece",
    paragraphs: [
      {
        web: `For my thesis, I developed a web application using modern software libraries and examined methods to ensure its reliable operation throughout the Software Development Life Cycle (SDLC).
        I employed unit tests and Static Application Security Testing (SAST) to detect errors and vulnerabilities. The research presents a Python-based RESTful API application with HTML, CSS, JavaScript, and ReactJS. AWS and Terraform were used to provision and deploy the thesis environment.`,
        pdf: "Developed a Python REST API and React web application for my thesis. Used unit tests and static application security testing (SAST) throughout development, and deployed the application on AWS with Terraform.",
      },
      {
        web: "Graduation was extended due to commitments to professional projects and deeper exploration of advanced application techniques, strengthening both academic and professional growth.",
        pdf: "Completed the degree alongside professional software development work.",
      },
    ],
  },
  skills: [
    { label: "Programming languages", details: "Python, JavaScript, TypeScript, Bash." },
    { label: "Software design and testing", details: "Object-oriented programming (OOP), SOLID, DRY, test-driven development (TDD)." },
    { label: "Backend development", details: "Flask, Django, FastAPI, Node.js, Express.js, gRPC." },
    { label: "Frontend and mobile development", details: "HTML, CSS, JavaScript, React, Angular, Vue, Tailwind CSS, React Native." },
    { label: "Version control", details: "Git, GitHub, GitLab, Bitbucket." },
    { label: "Databases", details: "SQL Server, MariaDB, PostgreSQL, MongoDB, Redis, Cassandra, SQLAlchemy, database design and query optimization." },
    { label: "Infrastructure and CI/CD", details: "Amazon Web Services (AWS), including ECS, S3, EC2, RDS, Lambda, IAM, and CodeDeploy. Kubernetes, Docker Compose, Terraform, Nginx, Heroku, GitHub Actions, serverless architecture." },
    { label: "Data engineering and analysis", details: "ETL, Apache Airflow, Apache Kafka, NumPy, pandas, Matplotlib." },
    { label: "Machine learning and NLP", details: "LLMs, OpenAI, scikit-learn, TensorFlow, PyTorch, data preprocessing, feature engineering, Amazon Rekognition." },
    { label: "Security", details: "Secure coding practices, SSL/TLS, OWASP guidelines, static application security testing." },
    { label: "DevOps and monitoring", details: "Grafana, Sentry, infrastructure monitoring, logging, alerting." },
    { label: "Other technologies and tools", details: "Elasticsearch, OpenAPI, OAuth2, Firebase, Scrum, Jira, Confluence." },
    { label: "Languages", details: "English (fluent), Greek (native), Albanian (fluent), German (elementary)." },
  ],
  projects,
  hobbiesIntro: "Some of my hobbies and interests include:",
  hobbies: [
    "♟️ Chess",
    "🥋 Martial Arts",
    "🧘🏻 Spirituality",
    "🤸🏼 Jumping Rope, Running, Biking",
    "📖 Fantasy Novels",
    "👨🏼‍🎨 Drawing",
    "🏋🏼 Lifting Weights",
    "🎮 Gaming",
    "🏍️ Motorbikes",
  ],
  references: "References on request",
  funFacts: [
    "I was born and raised in Greece, and both my parents are Albanian.",
    "I can name at least 70% of the kings who sat on the Iron Throne of Westeros.",
    "I speak three languages fluently, and I make time to study Spanish on my own.",
    "I watched Mr. Robot while I was deciding what to study, and it’s a big part of why I chose computer science.",
    "I have a QR code tattoo.",
    "I ride a Yamaha MT-07. 🏍️",
    "I drew much of the artwork for my early browser games myself.",
    "My version of Pac-Man grew into a multiplayer game called PACKETLOSS.",
    "I practice martial arts and meditate.",
    "I unwind with a game of chess or a fantasy novel.",
  ],
};
