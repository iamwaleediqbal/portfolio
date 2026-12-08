/**
 * Everything editable lives here.
 *
 * The pages read from this file so that changing a claim is a one-line edit
 * rather than a hunt through JSX — and so that a claim appears in exactly one
 * place, which is what stops the same number drifting between two pages.
 */

export const profile = {
  name: "Waleed Iqbal",
  role: "Senior AI Engineer",
  focus: "Agent evaluation, RL environments and LLM apps",
  location: "Faisalabad, Pakistan",
  photo: "/waleed.jpg",
  available: "Open to senior roles and contract work, remote or relocating",
  email: "waleediqbal28@gmail.com",
  github: "https://github.com/iamwaleediqbal",
  /**
   * Served from public/ rather than linked to a drive.
   *
   * A CV behind a share link is one permission change away from being a 404 for
   * whoever is reading the page, and there is no way to find out that happened.
   * A file in the repository ships with the deployment.
   */
  cv: "/Waleed_Iqbal_CV.pdf",
  /**
   * The real profile, which is not the GitHub handle.
   *
   * This was `/in/iamwaleediqbal` — assumed from the GitHub username, and a
   * 404. It is the kind of wrong nobody catches on their own site: you never
   * click your own LinkedIn link, and the page around it looks perfect.
   */
  linkedin: "https://www.linkedin.com/in/waleed-iqbal-208a97a3",
  headline: "Senior AI Engineer. At Turing I build the environments and the evaluation platform AI agents are tested on, and I have shipped full stack products in Python, Rails and Next.js since 2021.",
  intro: [
    "I have been shipping production software since 2021, in Ruby on Rails, React, Node, Python and Next.js, across commerce, publishing and fintech products. For the last three years I have worked on AI agents full time.",
    "Today I am one of the core engineers on an agent evaluation platform used daily by about 500 people across engineering, review and delivery teams. On its busiest days it runs more than 2,000 evaluations across 10 to 15 simulated web apps, plus full Ubuntu and Windows desktops for OSWorld, on FastAPI, Celery, Redis, PostgreSQL and Next.js across GCP and AWS.",
    "It drives OpenAI, Anthropic and Gemini, plus Qwen3-VL and UI-TARS self hosted on vLLM, through one code path. That is harder than it sounds: every provider returns a different action format, in a different coordinate space, with token accounting that disagrees about what it is counting. All of it has to mean the same thing before anything downstream can use it.",
    "The earlier years are where the engineering habits came from: client products with real deadlines, a Shopify app with Stripe billing and idempotent webhooks, and leading delivery for three client products as a senior engineer at Softaims.",
    "Outside that I run two public products, Anchorly, an AI shopping assistant for Shopify stores, and My Quran Companion, which answers only from the Quran and authentic hadith. My main open source project is agentscore, an evaluation harness for computer use agents, with two companion repos it is built on. Every number about it comes from a recorded run you can open.",
  ],
  // Facts about the work, not about the website. Anything that only makes sense
  // to whoever built this page does not belong on it.
  stats: [
    { value: 500, suffix: "", label: "Daily platform users", hint: "Engineering, review and delivery teams" },
    { value: 2000, suffix: "+", label: "Evaluations on busy days", hint: "Across 10 to 15 simulated web apps" },
    { value: 30, suffix: "+", label: "Agent runs at once", hint: "Recovering automatically from worker loss" },
    { value: 8, suffix: "x", label: "Cheaper per OSWorld task", hint: "About $400 down to $50 with VM checkpoints" },
  ],
};

/**
 * Grouped so the page reads as capability rather than a word cloud. Colour is
 * assigned per group in fixed order from a validated categorical palette — the
 * label always carries the meaning, the dot only reinforces it.
 */
export const skills = [
  {
    group: "AI & agents",
    tone: 1,
    items: ["Agent architecture", "Tool calling", "MCP servers", "RAG", "pgvector", "OpenAI", "Anthropic", "Gemini", "Qwen3-VL", "UI-TARS", "vLLM", "OpenRouter"],
  },
  {
    group: "Evaluation & RL",
    tone: 2,
    items: ["LLM evaluation", "Benchmarking", "RL environments", "OSWorld V1 and V2", "BrowseComp", "WebArena", "Harbor", "Playwright", "LLM as judge", "Rubric and state based grading", "Human in the loop review"],
  },
  {
    group: "Backend",
    tone: 3,
    items: ["Python", "FastAPI", "Django", "Celery", "Redis", "PostgreSQL", "Node.js", "BullMQ", "Prisma", "Ruby on Rails", "Stripe"],
  },
  {
    group: "Frontend",
    tone: 4,
    items: ["TypeScript", "Next.js", "React", "Remix", "Tailwind", "shadcn/ui", "Shopify apps"],
  },
  {
    group: "Cloud & security",
    tone: 5,
    items: ["GCP and GKE", "AWS", "Docker", "Kubernetes", "QEMU", "Prometheus", "GitLab CI/CD", "GitHub Actions", "Vercel", "Non root containers", "Auth hardening"],
  },
];

/**
 * The three open projects, read as one system.
 *
 * They are not packages that import one another — two are Python and one is
 * TypeScript, and each is meant to be readable on its own in a sitting. What
 * they share is a pipeline: the same three seams the production platform has,
 * pulled apart so each can be looked at without the other two in the way.
 */
export const system = {
  layers: [
    { slug: "polyact", step: "The model answers", role: "Turns four provider formats into one action in real pixels." },
    { slug: "clickmail", step: "Something happens", role: "The app under test. Reports its state and nothing else." },
    { slug: "agentscore", step: "Somebody decides", role: "Drives the app, grades the change, repeats it enough to mean something." },
  ],
};

/**
 * The execution cycle, as the diagram beside it explains it.
 *
 * Kept here rather than in the component so the drawing and the sentences that
 * frame it are edited in the same place — a caption that drifts from the
 * picture is worse than no caption.
 */
export const cycle = {
  lead:
    "One run, end to end. The harness asks the application to reset and records the world it " +
    "reports back. The model then works one turn at a time — shown either a screenshot of the " +
    "screen or the same mailbox serialised as text — and every action it chooses is carried out " +
    "by a real browser against the live page. When it stops, the world is recorded again, and " +
    "the two recordings are graded against each other.",
  alt:
    "One evaluation run. The environment is reset and the world it reports is recorded. The " +
    "model then acts one turn at a time through a real browser against the live application. " +
    "When it stops, the world is recorded again, and the two recordings are graded against each " +
    "other into one of four verdicts. The route taken between them is never graded.",
  caption:
    "Both snapshots come from the application itself and travel past the loop untouched, meeting " +
    "only at the grader. That is what makes a verdict recomputable a year later without paying " +
    "for another model call — and why there is no way for the agent to influence what it is " +
    "measured against.",
  scrollHint: "Swipe the diagram sideways to follow the whole cycle.",
  scopeLabel: "Scope",
  // One line saying what the picture is. It used to explain what larger system
  // the loop was a slice of, which was both an excuse and somebody else's
  // architecture to be publishing.
  scope:
    "One evaluation run, start to finish. Scheduling, isolation and review all sit outside this loop.",
};

export { projects, projectBySlug, type Project } from "./projects";

/**
 * Private repos shown in the GitHub section: visible, not openable. Only repos
 * named here appear, so an employer's or a client's repo can never show up by
 * accident. The card opens the case study rather than GitHub.
 */
export const privateRepos = [
  {
    name: "anchorly",
    description: "AI shopping assistant for Shopify stores, answering from the store's own data.",
    language: "TypeScript",
    caseStudy: "/projects/anchorly",
  },
  {
    name: "qurancompanion",
    description: "Quran and hadith companion. Every answer shows its sources in full.",
    language: "Python",
    caseStudy: "/projects/my-quran-companion",
  },
];

/** Read on the experience page above the timeline. */
export const career = {
  since: 2021,
  headline: "Production software since 2021, AI agents since 2023",
  summary:
    "Five years building and running products people depend on, the last three of them full time on AI agents: the environments, the evaluation platform that runs and grades them, and the LLM products around them. Backend and front end both. I have never had the luxury of only owning one half.",
};

export interface Role {
  title: string;
  /** For the career timeline, where there is room for three or four words. */
  short: string;
  period: string;
  lines: string[];
}

export interface Job {
  company: string;
  role: string;
  period: string;
  summary: string;
  /**
   * The positions inside the employer, newest first, each with its own work. A
   * single title across several years hides the progression, and the
   * progression is the point.
   */
  roles: Role[];
  stack: string[];
}

export const experience: Job[] = [
  {
    company: "Turing",
    role: "Software Engineer, Agentic AI Evaluation Platform",
    period: "Sep 2023 to present",
    summary:
      "Evaluation infrastructure for AI agents end to end: the environments, the runner, the grading, the review pipeline and delivery to the client. One remote, full time contract across three scopes.",
    roles: [
      {
        title: "Software Engineer, Agentic AI Evaluation Platform",
        short: "Evaluation platform",
        period: "Sep 2025 to present",
        lines: [
          "**One of the core engineers who took the agent evaluation platform to production within three months of its first commit**, on FastAPI, Celery, Redis, PostgreSQL and Next.js across GCP and AWS. About 500 people use it daily, and on its busiest days it runs more than 2,000 evaluations across 10 to 15 simulated web apps.",
          "**Built the review pipeline a client asked for**: humans perform each task, an AI review scores it, and reviewers sign it off or send it back for rework, with every role and handoff permissioned and approved work shipped in the client's own format. Weekly output rose from about 100 tasks to 500 to 800, once reaching 1,000, while client rejections fell.",
          "**Ran OSWorld desktop benchmarks on isolated Ubuntu and Windows VMs**, first on GKE pods through QEMU, then on AWS after leading the move to OSWorld V2. Up to 10 desktops run at once across as many as 10 nodes, with each run taking 3 to 4 hours.",
          "**Added VM checkpoints and state restore** so graders rerun on a saved desktop instead of replaying the whole run, cutting cost per task from about $400 to $50, and let human testers work inside the same VMs with live grading.",
          "**Integrated computer use agents from OpenAI, Anthropic and Gemini plus self hosted Qwen3-VL and UI-TARS on vLLM**, mapping every provider's actions and coordinates into one trajectory format under shared rules.",
          "**Designed layered grading** that checks each result with golden references, LLM evaluators, DOM and state assertions and graders inside the environment, so results are repeatable and valid alternative solutions still pass.",
          "**Ran 30+ long running agent tasks at once without duplicate dispatch**, recovering automatically from worker loss, using atomic claims, PostgreSQL advisory locks, Redis leases and watchdog sweeps.",
          "**Built the checks that accept a BrowseComp task only if models without internet fail it** (closed book), then rerun it with search in the same chat after approval to prove its evidence holds (answer back). Integrated OpenAI and Gemini agents into Harbor for these tasks.",
          "**Hardened the verification service** after a model's MCP tools were found running as root: disabled stdio MCP execution, moved every container to a non root user, closed SSRF and authorization gaps and cleared all High and Critical dependency alerts.",
          "**Caught a supply chain attack** that hid an obfuscated payload in the ESLint config of three team repos, reported it to management and removed it from every working branch within 30 minutes.",
          "**Reviewed teammates' pull requests and mentored new engineers** through onboarding.",
        ],
      },
      {
        title: "Software Engineer, Agentic RL Environments",
        short: "RL environments",
        period: "Jul 2024 to Aug 2025",
        lines: [
          "**Recreated production SaaS apps**, including Salesforce, another CRM, and healthcare and travel booking apps, as offline React clones with no outside dependencies, so agent runs are reproducible.",
          "**Designed sample multi step agent tasks, graded on the final state of the app** rather than the answer text, to test each environment and show the task team and the AI how the tools work.",
          "**Built prompt generation for each task type** and multi agent workflows that check tasks and submissions before a human reviewer sees them.",
        ],
      },
      {
        title: "Software Engineer, LLM Code Generation and Computer Use",
        short: "LLM coding",
        period: "Sep 2023 to Jun 2024",
        lines: [
          "**Wrote and graded Python solutions that became training and benchmark data for LLM coding models**, growing from single algorithm problems to Django and React apps built over several rounds.",
          "**Ran full development workflows with computer use agents on macOS, Ubuntu and Chromium**, writing targeted prompts that exposed where models failed at reading, changing and debugging code.",
        ],
      },
    ],
    stack: ["Python", "FastAPI", "Celery", "Redis", "PostgreSQL", "Next.js", "TypeScript", "GCP", "AWS", "Docker", "Kubernetes", "QEMU", "vLLM", "Playwright"],
  },
  {
    company: "Softaims",
    role: "Senior Software Engineer",
    period: "Aug 2021 to Jul 2024",
    summary:
      "Client product work across commerce, publishing and fintech, promoted every year from associate to senior engineer. The final ten months ran concurrently with the Turing contract, with both employers' knowledge.",
    roles: [
      {
        title: "Senior Software Engineer",
        short: "Senior engineer",
        period: "Aug 2023 to Jul 2024",
        lines: [
          "**Led architecture, delivery planning and releases for three concurrent client products** with a team of three engineers, reporting production risk directly to clients.",
          "**Took an upsell app rebuilt from a five year old codebase through Shopify App Store review**, with theme app extensions, order history based recommendations and a GraphQL rewrite for Shopify's API transition.",
          "**Planned and led my team's work on a rewards platform a client had bought from another team**, taking over its Node, TypeScript and Sequelize API, React dashboards, Chargebee billing and store scripts for Shopify, BigCommerce and WooCommerce.",
        ],
      },
      {
        title: "Software Engineer",
        short: "Engineer",
        period: "Aug 2022 to Aug 2023",
        lines: [
          "**Rebuilt delivery on GitLab CI/CD with Dockerised builds to Heroku**, so a non technical client running a network of German institutes could review every branch and ship it with one click.",
          "**Gave every institute its own subdomain on a shared Rails and React codebase**, rebuilt the interface on Tailwind and integrated the institutes' administration APIs.",
          "**Built a Shopify app with Stripe billing and idempotent webhooks**, so retries never charge a customer twice.",
          "**Rebuilt the upsell app's discounts on Shopify's GraphQL Admin API**: one discount service that applies several automatic discounts together, free shipping goals and post purchase offers, and removes them when an upsell is unpublished or archived.",
          "**Made the upsell app fast again at about 250 merchants** by working through every Bugsnag error and cutting database calls, including bulk upserts for synced orders, and fixed its ClickHouse recommendation tables so a refresh truncates and refills them instead of dropping them.",
          "**Upgraded the upsell app to Rails 7** and translated its merchant interface so each shop sees it in its own language.",
          "**Was the main developer on a multi tenant Rails SaaS that writes personalized sales emails with OpenAI**: users upload lead lists or pick Shopify stores, map the fields and choose a tone, and background jobs draft a subject and email for every lead, with campaigns, history, click tracking and Stripe billing.",
        ],
      },
      {
        title: "Associate Software Engineer",
        short: "Associate",
        period: "Aug 2021 to Aug 2022",
        lines: [
          "**Built an embeddable WebRTC support tool** that lets agents see a customer's screen with video and audio calling, plus a Chrome extension recording straight to storage via FFmpeg.",
          "**Cut page loads on an overloaded crypto platform from about 5 seconds to under 1** by moving the UI to Next.js and realtime third party fetching onto cached Redis workers.",
        ],
      },
    ],
    stack: ["Ruby on Rails", "Sidekiq", "RSpec", "OpenAI", "Hotwire", "React", "Node.js", "Next.js", "PostgreSQL", "ClickHouse", "Redis", "Tailwind", "GraphQL", "Shopify", "Stripe", "GitLab CI/CD", "Docker", "Heroku", "WebRTC", "FFmpeg"],
  },
];
