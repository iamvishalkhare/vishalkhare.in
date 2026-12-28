// All copy and links on the site live in this file.
// Desktop and mobile read the same data, so one edit updates both.
// In `systems`, **double asterisks** mark the words shown in bold.

export const site = {
  url: "https://vishalkhare.in",
  name: "Vishal Khare",
  tagline: "AI Leadership, Engineering, Research and much more",
  title: "Vishal Khare: AI leadership, engineering and research",
  description:
    "Vishal Khare is a VP of Platform Engineering at Barclays who builds AI systems that engineers use every day, and publishes research on what they change.",
  intro:
    "I build AI that engineers use every day, and publish research on what it changes. I co-founded a coding assistant before Codex or Claude Code were a thing, and took an ads platform from zero to $500K a month. Today I’m a VP at Barclays, leading platform engineering, AI adoption and the push for sovereign AI.",
  jobTitle: "VP, Platform Engineering",
  employer: "Barclays",
};

export const contact = {
  formEnabled: false,
  formEndpoint: "",
} as { formEnabled: boolean; formEndpoint: string };

export const profiles = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/iamvishalkhare/",
  },
  {
    name: "Medium",
    url: "https://iamvishalkhare.medium.com/",
  },
];

export const about = [
  "My first AI system was a support chatbot at American Express in 2017. Since then I’ve co-founded an AI coding assistant, published two papers on what it did for engineers, and moved to Barclays to bring LLMs into how a bank builds software.",
  "I like problems where the model is only half the work, and the rest is context, evaluation and getting people to trust it.",
];

export const education = [
  {
    school: "BITS Pilani",
    degree: "M.Sc. Data Science and AI",
    dates: "2025 – 2027",
  },
  {
    school: "IIT Delhi",
    degree: "Advanced Certification in Technology and AI Leadership",
    dates: "2025",
  },
  {
    school: "NIT Jamshedpur",
    degree: "Master’s in Computer Applications",
    dates: "2015 – 2018",
  },
  {
    school: "University of Delhi",
    degree: "B.Sc. Computer and Physical Sciences",
    dates: "2011 – 2014",
  },
];

export type Credential = {
  title: string;
  url?: string;
  badge?: "ace" | "oracle";
  badgeAlt?: string;
};
export const credentials: Credential[] = [
  {
    title: "US patent 11,663,501, information support system using artificial intelligence",
    url: "https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11663501",
  },
  {
    title: "Google Cloud Certified Associate Cloud Engineer",
    url: "https://www.credential.net/d7957e12-4ba0-4ff9-9f90-fc105765f6f5",
    badge: "ace",
    badgeAlt: "Google Cloud Associate Cloud Engineer badge",
  },
  {
    title: "Oracle Certified Professional, Java SE 6 Programmer",
    badge: "oracle",
    badgeAlt: "Oracle Certified Professional badge",
  },
  {
    title: "Google Digital Unlocked, Fundamentals of Digital Marketing",
    url: "https://s3.ap-south-1.amazonaws.com/vishalkhare.com/docs/digital_marketing.pdf",
  },
];

export const research = [
  {
    kind: "Paper, arXiv 2025",
    role: "Second of 11 authors",
    title: "Intuition to Evidence: Measuring AI’s True Impact on Developer Productivity",
    url: "https://arxiv.org/abs/2509.19708",
    linkText: "Read the paper on arXiv",
    points: [
      {
        label: "Question",
        text: "Do AI coding tools make engineers faster once the novelty is gone?",
      },
      {
        label: "Method",
        text: "A year with 300 engineers at TATA 1mg, each compared with their own six months before the tool arrived.",
      },
      {
        label: "Finding",
        text: "Pull request reviews became 31.8% faster. Use climbed from 4% to a peak of 83%, then settled near 60%.",
      },
    ],
  },
  {
    kind: "Paper, arXiv 2025",
    role: "First of 6 authors",
    title:
      "DeputyDev – AI Powered Developer Assistant: Breaking the Code Review Logjam through Contextual AI to Boost Developer Productivity",
    url: "https://arxiv.org/abs/2508.09676",
    linkText: "Read the paper on arXiv",
    points: [
      {
        label: "Question",
        text: "Can an AI reviewer that knows the codebase clear the code review queue?",
      },
      {
        label: "Method",
        text: "Six specialist agents that critique their own output, tested for 30 days with over 200 engineers and two control groups.",
      },
      {
        label: "Finding",
        text: "Review time fell by 23% per pull request and by 40% per line of code.",
      },
    ],
  },
  {
    kind: "US patent 11,663,501",
    role: "Co-inventor",
    title: "Information support system using artificial intelligence",
    url: "https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11663501",
    linkText: "View at US Patent Office",
    points: [
      {
        label: "Problem",
        text: "Support requests arrive in plain language, but their fixes live in rules.",
      },
      {
        label: "Method",
        text: "Infer what the person wants, then match it to a decision tree of support rules to return a fix.",
      },
      {
        label: "Recognition",
        text: "American Express Platinum Genius Medal, 2018, for the co-invention.",
      },
    ],
  },
];

export const posts = [
  {
    kind: "Blog",
    title: "The Trifecta of Sovereign AI",
    source: "Medium",
    url: "https://iamvishalkhare.medium.com/the-trifecta-of-sovereign-ai-60aca7395cc4",
  },
  {
    kind: "Blog",
    title: "GPU Diplomacy: How Export Controls on GPUs Are Rewriting Global Alliances",
    source: "Medium",
    url: "https://iamvishalkhare.medium.com/gpu-diplomacy-how-export-controls-on-gpus-are-rewriting-global-alliances-e598c30208fc",
  },
  {
    kind: "Blog",
    title: "Leveraging Clustering and Vector Selection for Cost-Effective LLM Summarisation Tasks",
    source: "Medium",
    url: "https://iamvishalkhare.medium.com/leveraging-clustering-and-vector-selection-for-cost-effective-llm-summarisation-tasks-acad28078c3c",
  },
  {
    kind: "Video",
    title: "Vector Embeddings Explained: Building Semantic Search",
    source: "YouTube",
    url: "https://youtu.be/UJu1X2z_0dQ",
  },
  {
    kind: "Video",
    title: "OpenAI Batch API: a complete guide to cutting your OpenAI bill by 50%",
    source: "YouTube",
    url: "https://youtu.be/cXFxBygOlSs",
  },
  {
    kind: "Blog",
    title: "Apache Solr with a Zookeeper ensemble",
    source: "Medium",
    url: "https://iamvishalkhare.medium.com/apache-solr-with-zookeeper-ensemble-120ecedb830a",
  },
];

export const redis = {
  intro: "Four blog posts that go from a first cluster to search in production.",
  posts: [
    {
      step: "Set up",
      title: "Creating a Redis cluster",
      url: "https://iamvishalkhare.medium.com/create-a-redis-cluster-faa89c5a6bb4",
    },
    {
      step: "Connect",
      title: "Connecting to Redis cluster using Java/Python clients",
      url: "https://iamvishalkhare.medium.com/connecting-to-redis-cluster-using-java-python-clients-a7c4fa8a4a17",
    },
    {
      step: "Scale",
      title: "Horizontal scaling in/out techniques for Redis cluster",
      url: "https://iamvishalkhare.medium.com/horizontal-scaling-in-out-techniques-for-redis-cluster-dcd75c696c86",
    },
    {
      step: "Search",
      title: "RediSearch: a developer’s guide to production",
      url: "https://blog.devgenius.io/redisearch-e6aac3fed2d5",
      note: "In partnership with Redis",
    },
  ],
};

export const systems = [
  {
    org: "Barclays",
    title: "Platform and AI adoption",
    text: "Grew adoption of the Strategic Digital Framework **from 25% to 45% in a year**. Lead the Claude Code adoption programme, train engineering teams on AI best practice, and built the tooling that cut API delivery **from 45–60 days to under 20 minutes**. Now leading the bank’s push for **sovereign AI**, with coding harnesses that run on open-weights models.",
  },
  {
    org: "TATA 1mg",
    title: "DeputyDev",
    text: "Co-founded an AI coding assistant that reviews code, generates tests and writes docstrings. It came to produce **about 40% of production code changes** in 2024 and 2025, made pull request reviews **31.8% faster**, and was sold as SaaS to 3+ paying companies.",
  },
  {
    org: "TATA 1mg",
    title: "2025 GenAI strategy",
    text: "Devised and drove the company’s roadmap for **generative AI adoption across engineering and product**. Set the vision, brought stakeholders on board, and **raised developer productivity** by building AI into everyday work.",
  },
  {
    org: "TATA 1mg",
    title: "Quick commerce product teams",
    text: "With Zepto and Blinkit on the rise, quick commerce was vital to **stay competitive**. Led the teams that pivoted the entire platform to deliver orders **in as little as 30 minutes**.",
  },
  {
    org: "TATA 1mg",
    title: "Ads monetisation platform",
    text: "Secured **$250K in funding** and led 4 developers and 1 QA engineer to design and build the platform, then scaled it to **about $500K a month** in bottom line.",
  },
  {
    org: "BNY Mellon",
    title: "Enterprise data lake",
    text: "Helped build the bank’s data lake and designed its **document purge strategy**.",
  },
  {
    org: "American Express",
    title: "Luke and AmEx Search",
    text: "Luke, a natural-language chatbot, solved colleagues’ technical issues, **cut service tickets by 30%** and saved about $117K a month. AmEx Search, the internal search engine, passed **50K searches a day**. Both were state of the art at the time.",
  },
];

// Panels in "Experience and education", oldest first. `study` panels are orange.
export type Panel = {
  id: string;
  name: string;
  dates: string;
  title: string;
  text: string;
  study: boolean;
  note?: string;
};
export const panels: Panel[] = [
  {
    id: "du",
    name: "University of Delhi",
    dates: "2011 – 2014",
    title: "B.Sc. Computer and Physical Sciences",
    text: "Three years across computing and the physical sciences, and the analytical grounding for everything that came after.",
    study: true,
  },
  {
    id: "lib",
    name: "Libsys",
    dates: "2014 – 2015",
    title: "Business Trainee",
    text: "Took an ERP live at three academic institutions, and automated the rollout in Python to cut deployment time by 30%.",
    study: false,
  },
  {
    id: "nit",
    name: "NIT Jamshedpur",
    dates: "2015 – 2018",
    title: "Master’s in Computer Applications",
    text: "Three years of computer science in depth, and the step from deploying software to engineering it.",
    study: true,
    note: "Final year overlapped with American Express.",
  },
  {
    id: "amex",
    name: "American Express",
    dates: "2017 – 2019",
    title: "Developer Intern, then Engineer III",
    text: "Built Luke, an AI chatbot that cut service tickets by 30%, and a search engine that passed 50K searches a day. Won the Platinum Genius Medal for co-inventing a patented AI support system.",
    study: false,
    note: "First year overlapped with NIT Jamshedpur.",
  },
  {
    id: "bny",
    name: "BNY Mellon",
    dates: "2019 – 2021",
    title: "Senior Application Developer",
    text: "Led a team of 4 on a DevOps dashboard that 70% of engineering teams chose to adopt, and designed the purge strategy for the bank’s data lake.",
    study: false,
  },
  {
    id: "mg",
    name: "TATA 1mg",
    dates: "2021 – 2025",
    title: "SDE II, SDE III, then Engineering Manager",
    text: "Co-founded DeputyDev, which came to generate about 40% of production code changes. Took ads from zero to about $500K a month, and led 18 engineers across four product areas.",
    study: false,
    note: "Overlapped with IIT Delhi in 2025.",
  },
  {
    id: "iitd",
    name: "IIT Delhi",
    dates: "2025",
    title: "Advanced Certification in Technology and AI Leadership",
    text: "Formal training in leading teams through AI adoption, in the same year I drove TATA 1mg’s GenAI strategy.",
    study: true,
    note: "Overlapped with my role at TATA 1mg.",
  },
  {
    id: "bits",
    name: "BITS Pilani",
    dates: "2025 – 2027",
    title: "M.Sc. Data Science and AI",
    text: "Going deeper into the data science and machine learning behind the AI systems I build at work.",
    study: true,
    note: "Overlaps with my role at Barclays.",
  },
  {
    id: "bar",
    name: "Barclays",
    dates: "2025 – now",
    title: "VP, Platform Engineering",
    text: "Lead 24 engineers and the platform teams use to ship the banking app. Cut API delivery from 45–60 days to under 20 minutes, and lead Claude Code adoption across the bank.",
    study: false,
    note: "Overlaps with my M.Sc. at BITS Pilani.",
  },
];

export const jobs = [
  {
    id: "bar",
    org: "Barclays",
    city: "Pune",
    roles: [
      {
        title: "VP, Platform Engineering",
        dates: "Oct 2025 – present",
        points: [
          {
            label: "AI service delivery",
            text: "Engineered a harness over the Claude model family that generates enterprise API services, taking delivery from 45–60 days to under 20 minutes.",
          },
          {
            label: "AI adoption",
            text: "Leading the enterprise-wide Claude Code adoption programme: training engineering teams on LLM best practice and taking ideas through to production.",
          },
          {
            label: "Developer tooling",
            text: "Built a Claude Code plugin marketplace tailored to Barclays engineering workflows, with reusable resources that teams share.",
          },
          {
            label: "Platform ownership",
            text: "End-to-end owner of the Strategic Digital Framework (SDF), the mission-critical platform feature teams use to ship on the Barclays banking app.",
          },
          {
            label: "Team and reach",
            text: "Leading 24 engineers. Grew SDF adoption from 25% to 45% in a year.",
          },
        ],
      },
    ],
  },
  {
    id: "mg",
    org: "TATA 1mg",
    city: "Gurgaon",
    roles: [
      {
        title: "Engineering Manager",
        dates: "Apr 2023 – Sep 2025",
        points: [
          {
            label: "DeputyDev, co-founder",
            text: "Conceived, built and shipped an LLM-powered assistant that reviews code, generates tests and writes docstrings inside developer workflows. It came to generate about 40% of production code changes company-wide, and was sold as SaaS to 3+ paying B2B customers.",
          },
          {
            label: "GenAI strategy",
            text: "Developed and drove the 2025 roadmap for generative AI adoption across engineering.",
          },
          {
            label: "Experimentation",
            text: "Ran 18+ A/B experiments that lifted product adoption by 300%, and scaled core platform pages to 6X throughput.",
          },
          {
            label: "Ads business",
            text: "Stood up ad monetisation from scratch and scaled it to about $500K a month in bottom line.",
          },
          {
            label: "Leadership",
            text: "Unified 18 engineers across Quick Commerce, Ads, Discovery and Developer Experience into one unit.",
          },
        ],
      },
      {
        title: "Software Development Engineer II, then III",
        dates: "Jul 2021 – Mar 2023",
        points: [
          {
            label: "Ads monetisation",
            text: "Established the team with business and product, and secured $250K in funding to design and launch the ads systems, including user tagging sync and a pixel event streaming pipeline.",
          },
          {
            label: "Product",
            text: "Shipped features on the home, category, cart and product pages worth more than $100K in cumulative bottom line.",
          },
          {
            label: "Tech debt",
            text: "Led the Python and Sanic version upgrade for every service in the organisation.",
          },
          {
            label: "Developer tools",
            text: "Built ADAM (automated documentation and management) and cache_wrapper, a Python abstraction over Redis.",
          },
        ],
      },
    ],
  },
  {
    id: "bny",
    org: "BNY Mellon",
    city: "Pune",
    roles: [
      {
        title: "Senior Application Developer",
        dates: "Apr 2019 – Jun 2021",
        points: [
          {
            label: "DevOps Dashboard",
            text: "Led a team of 4 to build metrics on developer productivity, velocity and CI/CD pipelines. Adopted organically by 70% of engineering teams.",
          },
          {
            label: "Data lake",
            text: "Built key features for the in-house data lake of Eagle Investments, and designed the document purge strategy for the bank’s internal data lake.",
          },
          {
            label: "Authorisation",
            text: "Explored and developed federated authorisation for the data lake with Apache Ranger.",
          },
        ],
      },
    ],
  },
  {
    id: "amex",
    org: "American Express",
    city: "Gurgaon",
    roles: [
      {
        title: "Engineer III",
        dates: "May 2018 – Apr 2019",
        points: [
          {
            label: "Luke Splashboard",
            text: "Built the admin dashboard that let subject experts train the Luke chatbot 30% faster.",
          },
          {
            label: "AmEx Search",
            text: "Designed and developed the internal search engine, which reached more than 50K daily searches.",
          },
          {
            label: "Search infrastructure",
            text: "Set up and maintained a five-node Apache Solr cluster with Zookeeper.",
          },
        ],
      },
      {
        title: "Developer Intern",
        dates: "Jul 2017 – May 2018",
        points: [
          {
            label: "Luke",
            text: "Developed the natural-language chatbot colleagues used to solve their own technical issues. Service tickets fell 30%, saving about $117K a month.",
          },
          {
            label: "Prototypes",
            text: "Built Alexa skills and Dialogflow chatbots as proofs of concept.",
          },
        ],
      },
    ],
  },
  {
    id: "lib",
    org: "Libsys",
    city: "Gurgaon",
    roles: [
      {
        title: "Business Trainee",
        dates: "Jul 2014 – Jun 2015",
        points: [
          {
            label: "Deployments",
            text: "Deployed the LSAcademia ERP on premises and trained staff at institutions including MNNIT Allahabad, RGNUL Patiala and ABES Ghaziabad.",
          },
          {
            label: "Automation",
            text: "Cut deployment time by 30% by automating the process in Python.",
          },
        ],
      },
    ],
  },
];

export type Project = { title: string; text: string; url?: string; linkText?: string };
export const projects: Project[] = [
  {
    title: "DeputyDev",
    text: "AI coding assistant that reviews and generates code. Co-founded and taken to market as SaaS, September 2023 to September 2025.",
    url: "https://deputydev.ai/",
    linkText: "Visit the site",
  },
  {
    title: "Kandidly",
    text: "AI interviewer that screens candidates in a live voice conversation, then writes a scored report backed by evidence.",
    // No link for now: kandidly.vishalkhare.com does not resolve (checked 28 December 2026).
  },
  {
    title: "Computer vision",
    text: "Webcam hand tracking with OpenCV and MediaPipe. Drag a shape on screen with your fingertip.",
    url: "https://www.youtube.com/watch?v=gvgK7_spp2M",
    linkText: "Watch the video",
  },
  {
    title: "Rake",
    text: "Keyword extraction in Java, using the RAKE algorithm. Give it a piece of text and it returns the key phrases, each with a score.",
    url: "https://github.com/iamvishalkhare/rake",
    linkText: "View on GitHub",
  },
];

export const toolbox = [
  {
    group: "LLM systems",
    items:
      "LLMs and GenAI design patterns, harness engineering and orchestration, multi-agent workflows, LangChain, OpenAI Agents SDK",
  },
  {
    group: "Retrieval and search",
    items:
      "RAG, GraphRAG, vector embeddings, semantic search, RediSearch, Elasticsearch, Apache Solr",
  },
  {
    group: "Evaluation",
    items: "A/B testing, long-running field studies, developer productivity metrics",
  },
  {
    group: "Languages and frameworks",
    items:
      "Python, Java, JavaScript, TypeScript, Node.js, Go, Spring Boot, FastAPI, Flask, Sanic, Angular, Vue.js",
  },
  {
    group: "Data, cloud and systems",
    items:
      "PostgreSQL, MySQL, Oracle, MongoDB, Redis, Kafka, SQS, SNS, Hadoop, Hive, Apache Ranger, AWS, GCP, Azure, distributed systems, system design, CI/CD, DevOps",
  },
  {
    group: "Leadership",
    items:
      "AI leadership, engineering leadership, hiring and recruitment, cross-functional teams, product roadmaps, performance management, stakeholder management, technology assessment",
  },
];
