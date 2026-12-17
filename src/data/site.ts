// All site copy lives here. Edit this file to change what the site says.
// Items marked TODO(gavin) are facts I could not verify, so please confirm them.

export const profile = {
  name: 'Gavin Sturm',
  role: 'Forward Deployed Engineer',
  tagline: 'I embed with customers and ship AI that works.',
  intro:
    'I work with tax teams and customers at Vertex to build AI for global compliance, e-filing and document testing. Before that I built custom voice AI pipelines at Leaping AI, a Y Combinator startup in San Francisco.',
  description:
    'Gavin Sturm is a Forward Deployed Engineer at Vertex, building AI for global tax compliance, e-file and document testing. Previously at Leaping AI (YC).',
};

export const ticker = [
  'ERP data',
  'Tax AI',
  'E-file',
  'Document testing',
  'Voice AI',
  'Compliance',
  'Customer discovery',
  'Air-gapped LLMs',
];

export const stats = [
  {
    value: 183,
    suffix: '%',
    label: 'Revenue growth',
    note: 'Q1 2026, national logistics firm',
  },
  {
    // TODO(gavin): confirm the wording and the number for the public site.
    value: 195,
    suffix: '',
    label: 'Countries',
    note: 'Tax compliance automated with AI',
  },
  {
    value: 13,
    suffix: '',
    label: 'CMMC Level 2 controls',
    note: 'Air-gapped LLM for a DoD contractor',
  },
];

export const method = [
  {
    n: '01',
    title: 'Discover',
    body: 'I sit with the customer’s team, learn how the work really happens, and find where the data and the process are ambiguous.',
  },
  {
    n: '02',
    title: 'Build',
    body: 'I ship inside their constraints: compliance, security, legacy ERPs and closed networks. Fast, and in front of the people who will use it.',
  },
  {
    n: '03',
    title: 'Hand over',
    body: 'Dashboards, documentation and a system their team can run without me. Shipping something they use is the only measure that counts.',
  },
];

export type Metric = { value: string; label: string };
export type Project = {
  slug: string;
  n: string;
  title: string;
  client: string;
  role: string;
  summary: string;
  tags: string[];
  metrics: Metric[];
  context: string;
  built: string[];
  outcome?: string;
  stack: string[];
  note?: string;
};

export const projects: Project[] = [
  {
    slug: 'vertex-tax-ai',
    n: '01',
    title: 'AI for global tax compliance',
    client: 'Vertex, Inc.',
    role: 'Forward Deployed Engineer',
    summary:
      'Working with tax teams and customers to build AI for global compliance, e-filing and document testing.',
    tags: ['Tax AI', 'E-file', 'Document testing', 'ERP data'],
    metrics: [{ value: '195', label: 'Countries automated with tax AI' }],
    context:
      'Global tax compliance means a different rulebook, filing format and document in every country. Vertex is building AI to automate it. I work as the forward deployed engineer between the tax teams who know the rules and the customers whose data has to flow through them.',
    built: [
      'Work with tax teams to turn compliance requirements into AI that produces the right filings and documents.',
      'Build AI for e-file and for document testing, so output can be checked against what is expected before it goes out.',
      'Meet customers to see how their ERP data actually looks, then get cleaner, less ambiguous data from the ERP into the platform.',
    ],
    outcome: 'Tax compliance automated with AI across 195 countries.',
    stack: ['AI', 'Tax compliance', 'E-file', 'ERP integration'],
    note: 'This is current, internal product work, so the details are kept at a high level.',
  },
  {
    slug: 'leaping-ai-voice',
    n: '02',
    title: 'Custom voice AI pipelines',
    client: 'Leaping AI (Y Combinator)',
    role: 'Forward Deployed Engineer', // TODO(gavin): confirm your title at Leaping AI
    summary:
      'Built voice AI pipelines for customers, from the first meeting to a working integration.',
    tags: ['Voice AI', 'LLM orchestration', 'Automation'],
    metrics: [],
    context:
      'Leaping AI is a Y Combinator-backed voice AI startup in San Francisco. Every customer’s calls, systems and edge cases were different, so the work was custom each time.',
    built: [
      'Met with customers to understand their call flows and what the AI needed to do for them.',
      'Built voice AI pipelines that held natural conversations with their customers.',
      'Connected the AI to real operational workflows, so a conversation could trigger actual work.',
    ],
    stack: ['Voice AI', 'LLM orchestration', 'Python'],
  },
  {
    slug: 'logistics-email-ai',
    n: '03',
    title: 'AI email system for a national logistics firm',
    client: 'Capital Logistics',
    role: 'Automation Engineer',
    summary:
      'Replaced manual email handling with an AI system that processes 3,000+ messages a day, plus a Retool portal for the operations team.',
    tags: ['AI', 'Python', 'Retool', 'SQL'],
    metrics: [
      { value: '183%', label: 'Revenue growth, Q1 2026' },
      { value: '3,000+', label: 'Messages handled daily' },
    ],
    context:
      'A national logistics organization was running its operations out of email chains, file folders and legacy systems.',
    built: [
      'Ran weekly scoping sessions with the managing partners to define requirements, then iterated on their feedback.',
      'Built an email threading system that tracks multi-turn conversations across thousands of concurrent threads, so every reply lands with the right conversation.',
      'Shipped a Retool management portal with live dashboards, email thread inspection and manual override.',
      'Built the operations dashboard on Node.js and PostgreSQL: shipments, driver performance, route efficiency and API health in one place.',
    ],
    outcome: 'Helped drive 183% revenue growth in Q1 2026.',
    stack: ['Python', 'JavaScript', 'Node.js', 'SQL', 'PostgreSQL', 'Retool', 'SendGrid', 'REST APIs'],
  },
  {
    slug: 'air-gapped-llm',
    n: '04',
    title: 'Air-gapped LLM for ERP querying',
    client: 'DoD contractor',
    role: 'Architect & engineer',
    summary:
      'Plain-English questions against a production ERP database, with zero data leaving the client’s network.',
    tags: ['Air-gapped AI', 'CMMC L2', 'Security', 'SQL'],
    metrics: [
      { value: '13', label: 'CMMC Level 2 controls' },
      { value: '0', label: 'Data leaving the network' },
    ],
    context:
      'A defense contractor needed to ask questions of its ERP in plain English without sending any data to an outside service.',
    built: [
      'Fully air-gapped LLM inference (Ollama, Llama 3.3, Vanna AI) that turns plain-English questions into SQL.',
      'Active Directory-authenticated HTTPS with MFA.',
      'A read-only, scoped SQL service account, so the model can only read what it should.',
      'Full audit logging to a SIEM, and TLS 1.2+ on every connection.',
      '13 CMMC Level 2 controls deployed across the full stack.',
    ],
    stack: ['Python', 'Ollama', 'Llama 3.3', 'Vanna AI', 'SQL Server', 'Ubuntu', 'nginx', 'Active Directory'],
  },
  {
    slug: 'hipaa-pipeline',
    n: '05',
    title: 'HIPAA-compliant records pipeline',
    client: 'Neurohealth Associates',
    role: 'Security & automation engineer',
    summary:
      'Moved 30,000+ medical records into a live clinical environment with encryption, access controls and audit logging.',
    tags: ['HIPAA', 'Python', 'Encryption', 'Automation'],
    metrics: [
      { value: '30,000+', label: 'Medical records secured' },
      { value: 'AES-256', label: 'At rest and in transit' },
    ],
    context:
      'A neurodiagnostic provider needed to move tens of thousands of patient records without manual file handling.',
    built: [
      'A secure data transfer pipeline with end-to-end encryption (AES-256, TLS) and granular role-based access.',
      'Automated ingestion with security validation and error handling, replacing manual file handling.',
      'HIPAA audit logging, with documentation that maps each technical control to the HIPAA safeguard it satisfies.',
    ],
    stack: ['Python', 'AES-256', 'TLS', 'RBAC', 'Audit logging'],
  },
  {
    slug: 'redkey',
    n: '06',
    title: 'REDKEY: secure file retrieval',
    client: 'Security product',
    role: 'Security engineer & architect',
    summary:
      'Rotating API keys that expire after every use, and files that are never plaintext on the server.',
    tags: ['Security', 'Encryption', 'Python', 'UX/UI'],
    metrics: [
      { value: '0', label: 'Static credentials' },
      { value: 'AES-256', label: 'Encrypted in transit and at rest' },
    ],
    context:
      'REDKEY is a file retrieval system for environments where data sensitivity comes first.',
    built: [
      'Every request is authenticated with a rotating API key that expires after use, so a stolen key is worthless.',
      'Files are stored encrypted with AES-256 and are only decrypted locally on the client after authenticated retrieval.',
      'Every access and key rotation is written to a tamper-evident audit trail, with role-based access throughout.',
    ],
    stack: ['Python', 'AES-256', 'Rotating API keys', 'REST API', 'RBAC'],
  },
];

export const alsoShipped = [
  {
    title: 'DoD secure infrastructure',
    body: 'DISA STIG hardening, Active Directory, Group Policy and NTFS role-based access for a DoD-affiliated intranet.',
  },
  {
    title: 'Air-gapped document search',
    body: 'Vector search over internal files that respects Active Directory permissions, fully offline.',
  },
];

export const experience = [
  {
    // TODO(gavin): add the start date.
    period: 'Present',
    role: 'Forward Deployed Engineer',
    org: 'Vertex, Inc.',
    where: '',
    bullets: [
      'Work with tax teams and customers on AI for global compliance, e-file and document testing.',
      'Turn ambiguous ERP data into clean, usable input for the platform by working with customers directly.',
    ],
  },
  {
    // TODO(gavin): add the dates and confirm your title.
    period: '',
    role: 'Forward Deployed Engineer',
    org: 'Leaping AI',
    where: 'San Francisco · Y Combinator',
    bullets: [
      'Built custom voice AI pipelines for customers, from scoping meetings to integration.',
      'Connected voice conversations to real operational workflows.',
    ],
  },
  {
    // TODO(gavin): add the end date if this role has ended.
    period: 'Sep 2024',
    role: 'Forward Deployed Engineer',
    org: 'HudsonSky',
    where: '',
    bullets: [
      'Led weekly scoping sessions with managing partners, then shipped backend systems and dashboards that moved a client team out of email chains and legacy systems.',
      'Owned production incidents across client environments, including off-hours fixes, and briefed non-technical stakeholders on what broke and how it was resolved.',
    ],
  },
];

export const education = {
  period: 'May 2026',
  title: 'B.S. Professional Computer Science',
  org: 'Montana State University, Bozeman, MT',
};

export const skills = [
  { label: 'Languages', value: 'Python · C# · Java · JavaScript · TypeScript · SQL' },
  { label: 'Build', value: '.NET · Node.js · React · REST APIs · Retool · Vector search' },
  { label: 'Security', value: 'HIPAA · NIST · CMMC L2 · RBAC · Encryption · Active Directory' },
];

export type Thought = { slug: string; n: string; title: string; summary: string; body: string[] };

// These are first drafts written from facts you told me. Rewrite them in your own voice.
export const thoughts: Thought[] = [
  {
    slug: 'ambiguous-erp-data',
    n: '01',
    title: 'Ambiguous data is the real integration problem',
    summary: 'Most of the work in connecting an ERP to a new system is agreeing on what the data means.',
    body: [
      'When a customer’s ERP feeds a new system, the hard part is rarely the connection. It is that the same field can mean three different things depending on who entered it and when.',
      'An integration built on a guess about those meanings will pass its tests and still produce wrong output. In tax compliance, wrong output is a wrong filing.',
      'So I start with the people who own the data. We write down what each field means, which cases break the rule, and who decides when they disagree. The pipeline comes after that.',
      'The result is less ambiguous data going into the platform, which is worth more than a faster pipeline carrying ambiguous data.',
    ],
  },
  {
    slug: 'customer-in-the-room',
    n: '02',
    title: 'What changes when the customer is in the room',
    summary: 'Forward deployed work is closer to listening than to building, until it suddenly is not.',
    body: [
      'A requirements document tells you what a customer thinks they need. Sitting with their team tells you what they actually do.',
      'The gap between those two is where most projects drift. Weekly sessions with the people who use the system keep it small, and they turn feedback into the next thing to ship instead of a surprise at the end.',
      'It also changes how I explain things. When something breaks, the person who needs to hear about it is often not technical. Being able to say what broke, why, and what changed in plain words is part of the job.',
    ],
  },
  {
    slug: 'ai-on-a-closed-network',
    n: '03',
    title: 'Shipping AI where the network is closed',
    summary: 'An air-gapped LLM is less about the model and more about everything wrapped around it.',
    body: [
      'For a defense contractor, the question was never whether a model could answer questions about the ERP. It was whether it could do that with no data leaving the network.',
      'The model runs locally. Around it sit the controls that make it usable: Active Directory sign-in with MFA, a read-only SQL account scoped to what the model may see, audit logs sent to a SIEM, and TLS on every connection.',
      'Thirteen CMMC Level 2 controls later, the model was the easy part. The work was making each constraint something the customer could verify.',
    ],
  },
];
