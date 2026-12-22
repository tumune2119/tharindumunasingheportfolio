// Case-study content for the Projects page's project cards and each
// project's own /projects/[slug] page. Add a new entry here (and its cover/carousel
// images once you have them) to add a new project — the grid, the detail
// route, and its static params all just read this array.

// Anchor id for a section's heading (#slug), derived from its title so
// sections don't each need a hand-written slug.
export function sectionSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Pre-filled mailto for the "Request source access" button on a project
// page — the project's own title flows into the subject/body so this is one
// generic builder rather than a hardcoded link per project.
// A cover thumbnail is always one of the project's screenshots, so its alt
// text comes from that screenshot's entry rather than being repeated.
export function projectCoverAlt(project: Project): string {
  return (
    project.images.find((image) => image.src === project.coverImage)?.alt ??
    project.title
  );
}

export function sourceRequestMailto(projectTitle: string): string {
  const subject = `Source access request: ${projectTitle}`;
  const body = `Hi Tharindu,\n\nI'd like to request access to the source for ${projectTitle}.\n\n`;
  return `mailto:tumune2119@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

// One named block of a case study's body copy (Problem, Approach, Outcome,
// etc). `body` is a paragraph, `points` is a bullet list — either or both,
// so this covers everything from a plain paragraph to an intro + bullets.
export type ProjectSection = {
  title: string;
  body?: string;
  points?: string[];
};

export type ProjectLink = {
  label: string;
  href: string;
};

// One swatch in a project's design-system showcase. Every hex here is either
// a real design token (where the project's own spec states one, e.g. Scam
// Shield's measured verdict colors) or sampled directly from that project's
// own shipped screenshots (lib/projects.ts's images) — never invented, so
// what's shown always traces back to something real.
export type ProjectDesignSystemColor = {
  name: string;
  hex: string;
  usage: string;
};

// One named size/weight role, e.g. { name: "H1", spec: "700 · 48/56px" }.
// Pulled from each project's own source (a documented type-scale token where
// one exists, otherwise the role's real font-size/line-height/weight as
// written in its CSS) rather than estimated from a screenshot.
export type ProjectTypeRole = {
  name: string;
  spec: string;
};

export type ProjectTypography = {
  // The real font family from that project's own next/font import or
  // font-family declaration — never guessed from how a screenshot looks.
  fontFamily: string;
  roles?: ProjectTypeRole[];
};

// A real component, named after its actual source file. `image` — a PNG
// cropped straight from that project's own screenshots or rendered design
// files, never a mockup redrawn for this purpose — is only set for the few
// that got an actual crop; the rest render as a plain name.
export type ProjectComponentExample = {
  name: string;
  image?: string;
};

export type ProjectDesignSystem = {
  // One line on the system's guiding idea, same spirit as each project's
  // own "Design" section prose.
  principle: string;
  colors: ProjectDesignSystemColor[];
  typography?: ProjectTypography;
  // A representative sample of real components from that project's own
  // components/ directory — not exhaustive, not invented.
  components?: ProjectComponentExample[];
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  // Card thumbnail. Undefined shows a placeholder until a real image exists.
  coverImage?: string;
  // Carousel screenshots shown on the project's page. Empty shows a placeholder.
  images: ProjectImage[];
  role: string;
  status: string;
  platform: string;
  tools: string;
  techStack: string;
  // A standing notice that has to stay visible regardless of how far anyone
  // scrolls into the sections below — e.g. an unaffiliated concept project
  // naming the real company it reimagines. Rendered right under the
  // tagline, before "At a glance", not tucked into a section where it could
  // be missed.
  disclaimer?: string;
  // Rendered in this order — each case study's own natural structure
  // (Problem, Approach, Real Issues Caught, Outcome, ...) rather than a
  // fixed set of fields every project has to fit into.
  sections: ProjectSection[];
  // Shown as its own swatch section, between "At a glance" and "Sections" —
  // not part of `sections` since it's a visual block, not body copy.
  designSystem?: ProjectDesignSystem;
  // Real, working links (repo, docs, live site).
  links?: ProjectLink[];
  // Small print for links that aren't ready yet (e.g. a broken/private repo).
  sourceNote?: string;
};

export type ProjectImage = {
  src: string;
  alt: string;
};

export const projects: Project[] = [
  {
    slug: "sri-charge",
    title: "Sri Charge",
    tagline:
      "A design-led EV charging & booking platform for Sri Lanka, built to end the queue.",
    // 1-12 walk through the admin/operator web flow (login, adding a
    // station, managing it, reviews/amenities); 13-17 are the rider-facing
    // mobile app.
    coverImage: "/work/sri-charge/10-station-info-step.png",
    images: [
      { src: "/work/sri-charge/01-admin-login.png", alt: "Sri Charge admin login screen" },
      { src: "/work/sri-charge/02-add-station-form.png", alt: "Add-station form in the admin web app, with station detail fields" },
      { src: "/work/sri-charge/03-stations-list.png", alt: "Stations list in the admin dashboard" },
      { src: "/work/sri-charge/04-stations-list-expanded.png", alt: "Stations list with one station row expanded to show its details" },
      { src: "/work/sri-charge/05-update-station-modal.png", alt: "Update-station modal for editing an existing charging station" },
      { src: "/work/sri-charge/06-stations-list-collapsed.png", alt: "Stations list with rows collapsed for a compact overview" },
      { src: "/work/sri-charge/07-review-modal.png", alt: "Review modal for a charging station" },
      { src: "/work/sri-charge/08-amenities-modal-in-house.png", alt: "Amenities modal listing in-house amenities at a station" },
      { src: "/work/sri-charge/09-amenities-modal-nearby.png", alt: "Amenities modal listing nearby amenities around a station" },
      { src: "/work/sri-charge/10-station-info-step.png", alt: "Station information step of the add-station flow" },
      { src: "/work/sri-charge/11-plug-info-step.png", alt: "Plug information step of the add-station flow" },
      { src: "/work/sri-charge/12-operator-info-step.png", alt: "Operator information step of the add-station flow" },
      { src: "/work/sri-charge/13-mobile-map.png", alt: "Mobile app map showing nearby charging stations" },
      { src: "/work/sri-charge/14-mobile-filters.png", alt: "Mobile app filters for narrowing the station list" },
      { src: "/work/sri-charge/15-mobile-review.png", alt: "Mobile app review screen for a charging station" },
      { src: "/work/sri-charge/16-mobile-amenities.png", alt: "Mobile app amenities view for a charging station" },
      { src: "/work/sri-charge/17-mobile-plugs.png", alt: "Mobile app plug list for a charging station" },
    ],
    role: "Lead Designer (product design & UI), with the build supported by collaborating developers",
    status:
      "Design complete; core end-to-end flow (find + book a charger) built as a working MVP",
    platform: "React Native (mobile app)",
    tools: "Figma",
    techStack: "React Native · Figma",
    sections: [
      {
        title: "The Problem",
        body: "Electric vehicle charging stations exist across Sri Lanka, but there's no way to reserve one ahead of time. Drivers arrive without knowing whether a charger will be free, leading to long queues and unpredictable wait times, a friction point that undermines confidence in EV ownership as adoption grows.",
      },
      {
        title: "Approach",
        body: "Led the design process end-to-end: user research, journey mapping, and high-fidelity UI, working alongside developers who built out the app.",
        points: [
          "Researched how EV charging actually works in the Sri Lankan context (station types, operating models, and driver behavior), since off-the-shelf EV app patterns from other markets didn't map cleanly onto local conditions.",
          "Mapped user flows for the two core jobs: finding a nearby station and booking a charging slot in advance.",
          "Designed a station categorization system to structure how stations are organized and filtered, covering ownership, power type, automation level (manual/caretaker vs. semi- or fully-automated), plug types, capacity, and amenities.",
          "Produced high-fidelity UI screens and a lightweight design system (color, type, components) to hand off for development.",
        ],
      },
      {
        title: "Key Decisions & Challenges",
        points: [
          'Charging stations in Sri Lanka vary widely in how they\'re run, some are caretaker-operated, others semi- or fully-automated, so a flat "map of pins" model wasn\'t enough. The categorization system was designed to surface this variation to users in a way that\'s simple to scan.',
          'Booking needed to reflect real-world availability and queuing, not just station location, which shaped the flow beyond a typical "find on map" pattern.',
          "Kept the core flow tightly scoped (map + booking) rather than designing the full feature set up front, so there was a clear, buildable slice for the MVP.",
        ],
      },
      {
        title: "Outcome",
        body: "Delivered a complete set of user flows, a station categorization framework, and high-fidelity UI for the core experience. Using these designs, the development team built a working end-to-end flow for finding and booking a charging station, validating the core product concept as a functioning MVP.",
      },
    ],
    designSystem: {
      principle:
        "A clean, utility-first palette for a real-world logistics app: near-white surfaces, a single confident green carrying every primary action and live-status marker, and light tints reserved for selected states.",
      colors: [
        { name: "Surface", hex: "#FCFCFC", usage: "Page background and cards" },
        { name: "Primary Green", hex: "#30B430", usage: "Primary actions, live status, map pins" },
        { name: "Selected Tint", hex: "#C0E4C0", usage: "Selected rows and light highlights" },
        { name: "Border", hex: "#E4E4E4", usage: "Dividers and input borders" },
      ],
      components: [
        { name: "Buttons", image: "/work/sri-charge/components/buttons.png" },
        { name: "Form Input", image: "/work/sri-charge/components/input.png" },
      ],
    },
    // Both GitHub links in the source case study 404 (private repos or a
    // typo) — the case study itself suggests this wording instead of
    // publishing dead links.
    sourceNote: "Source available on request.",
  },
  {
    slug: "pickle-rush",
    title: "Pickle Rush",
    tagline:
      "A full-stack pickleball court booking, payment and venue management platform for Kandy, Sri Lanka, live in production with its own booking engine, admin dashboard and two independent point-of-sale systems.",
    coverImage: "/work/pickle-rush/home-hero.png",
    images: [
      { src: "/work/pickle-rush/home-hero.png", alt: "Pickle Rush homepage hero: Rally. Laugh. Repeat., with court stats for courts, hours and location" },
      { src: "/work/pickle-rush/about-story.png", alt: "About page telling Pickle Rush's story as Kandy's dedicated pickleball venue" },
      { src: "/work/pickle-rush/booking-flow.png", alt: "Online booking flow: pick a court, a date, a time and guest details" },
      { src: "/work/pickle-rush/pricing-rates.png", alt: "Hourly rates page with off-peak and peak pricing and what each includes" },
    ],
    role: "Full-stack owner: designed and built the entire platform solo, from the data model to the UI",
    status:
      "Live now at picklerush.lk: the public site, online booking and payments are in production. In-venue POS tills, staff operations and launch marketing are scheduled to complete December 2026.",
    platform: "Web app (public site and admin dashboard), plus two installable desktop POS apps for the court and restaurant tills",
    tools: "Claude Code · VS Code · Git · GitHub · Supabase · Vercel",
    techStack:
      "Next.js 16 · React · TypeScript · Tailwind CSS · PostgreSQL (Supabase) · Drizzle ORM · Supabase Auth · PayHere · Vercel · Framer Motion",
    sections: [
      {
        title: "The Problem",
        body: "Pickle Rush is Kandy's dedicated pickleball venue: three courts, a healthy-food snack bar, and a membership program. It needed a real booking and operations platform, not a brochure site: a public marketing site, an online booking engine with real payment processing, a role-based admin dashboard, and two separate point-of-sale systems for the court and the on-site restaurant, which is run by an independent operator.",
      },
      {
        title: "What I Built",
        points: [
          "Booking engine: three independently-scheduled courts, guest or member checkout, peak and off-peak pricing, online payment through PayHere with a short checkout hold on the slot, and a 4-week advance booking window for members against 5 days for guests.",
          "Membership system: tiered plans with admin-granted membership windows and renewal.",
          "Admin dashboard: bookings, customers, reports, court closures, refunds, staff invites, two-factor authentication, and a full audit log, with owner, manager and staff role boundaries enforced server-side.",
          "Two separate POS systems: the court till and a fully isolated restaurant till, since the restaurant is leased to a third-party operator, each installable as its own desktop app, with staff PIN logins scoped per till so one operator's staff can never reach the other's data or sales.",
          "Staff operations: clock in and out attendance tracking with PIN verification, monthly hours summaries, and an expense tracker with a monthly profit view, income minus expenses.",
          "Security and compliance: role-gated API routes, audit logging on every sensitive action, two-factor admin login, and site policies, Terms of Service and Privacy Policy, written to match what the platform actually does.",
        ],
      },
      {
        title: "Approach",
        body: "Owned the architecture end-to-end and directed implementation through Claude Code, reviewing and correcting output rather than accepting it at face value:",
        points: [
          "Designed the data model first (users, courts, bookings, payments, pricing, blackout dates, settings) with a database-level unique constraint on court, date and time as the actual double-booking guard, not just app-side logic.",
          "Structured the app with Next.js route groups to cleanly separate the public marketing site, auth flow, customer area, and admin portal, each with its own layout.",
          "Integrated Supabase Auth and wired up the non-obvious two-step login handshake: the server validates credentials, but the browser session has to be set separately via setSession, a step that silently breaks every \"who's logged in\" check if skipped.",
          "Built a PayHere payment integration from scratch, since no SDK exists for this gateway, implementing the MD5-of-MD5 checkout-hash and webhook-signature logic by hand.",
          "Kept a full developer guide tracking the real state of the system as it moved from early scaffolding to the production platform it is now, so a polished screen was never left implying more completeness than the code behind it actually had.",
        ],
      },
      {
        title: "Real Issues Caught & Fixed",
        body: "Part of building this closely with Claude Code was staying close enough to the code to catch what AI-generated output gets subtly wrong. A few examples documented along the way:",
        points: [
          "A stray page.tsx outside a Next.js route group silently shadowed the real homepage: Next/Turbopack didn't error on the conflict, it just picked the wrong file.",
          "Drizzle ORM's .where() only accepts one condition; chaining multiple silently produces wrong query behavior instead of a compile error unless conditions are combined with and(...).",
          "Supabase's transaction-mode connection pooler breaks Drizzle's prepared statements, which required switching to the session-mode pooler.",
          "Tailwind v4 renamed several utility classes used throughout the app (e.g. bg-opacity-* to color-opacity modifiers); old classes don't error, they just silently do nothing, so the failure mode is a broken-looking page, not a build failure.",
          "Login only completing server-side, and not also setting the browser session, meant every client-side auth check silently failed, invisible until traced through the actual flow.",
        ],
      },
      {
        title: "Outcome",
        body: "A live, full-stack venue management platform: a public marketing site, an online booking engine with real payment processing, a role-based admin dashboard, and two independent point-of-sale systems for the court and its restaurant tenant. The public site, booking and payments are in production at picklerush.lk now; the in-venue POS hardware rollout, staff operations and launch marketing are scheduled to complete by December 2026.",
      },
    ],
    designSystem: {
      principle:
        "A bold, high-contrast identity for a venue that wants to read as energetic rather than corporate: black and white carrying the structure, one electric blue for every action, and hand-drawn-sticker green for the playful call-outs.",
      colors: [
        { name: "Canvas White", hex: "#FFFFFF", usage: "Page background and nav" },
        { name: "Ink Black", hex: "#0A0A0A", usage: "Headings, stat bar and dark panels" },
        { name: "Electric Blue", hex: "#0A6EFC", usage: "Every primary action and link" },
        { name: "Rush Green", hex: "#6EE025", usage: "Sticker-style call-outs, e.g. #FeelTheRush, Most Popular" },
        { name: "Soft Sky", hex: "#DDEBFF", usage: "Section backgrounds and the highlighted pricing card" },
      ],
      typography: {
        fontFamily: "A bold condensed display face for headlines, such as \"RALLY. LAUGH. REPEAT.\", over a plain sans for body copy",
      },
      components: [
        { name: "Primary Button", image: "/work/pickle-rush/components/button.png" },
        { name: "Sticker Badge", image: "/work/pickle-rush/components/sticker-badge.png" },
        { name: "Pricing Card", image: "/work/pickle-rush/components/pricing-card.png" },
        { name: "BookingForm" },
        { name: "AdminBookingsTable" },
        { name: "AuditLogTable" },
        { name: "POSTillView" },
        { name: "StaffClockInPanel" },
        { name: "MembershipCard" },
      ],
    },
    links: [
      {
        label: "Live Site",
        href: "https://picklerush.lk",
      },
      {
        label: "GitHub",
        href: "https://github.com/tumune2119/pickle-ball-kandy",
      },
    ],
    sourceNote: "Full developer guide available on request.",
  },
  {
    slug: "portfolio",
    title: "This Portfolio",
    tagline:
      "This very site: a personal portfolio designed and built end-to-end with Claude Code assisting, one real feature at a time.",
    coverImage: "/work/portfolio/01-home.png",
    images: [
      { src: "/work/portfolio/01-home.png", alt: "This portfolio's homepage with the hero and role tags" },
      { src: "/work/portfolio/02-experience.png", alt: "Experience page with the work timeline and skills" },
      { src: "/work/portfolio/03-work.png", alt: "Projects page listing the case studies" },
      { src: "/work/portfolio/04-contact.png", alt: "Contact page with the contact card and form" },
      { src: "/work/portfolio/05-project-modal.png", alt: "Case study page with the screenshot carousel and project sections" },
    ],
    role: "Sole designer and developer, built end-to-end with Claude Code assisting",
    status: "Live and actively maintained",
    platform: "Web (responsive, desktop and mobile)",
    tools: "Claude Code · VS Code · Git · GitHub · Vercel",
    techStack: "Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · EmailJS · Vercel",
    sections: [
      {
        title: "The Problem",
        body: "A portfolio needed to exist: one place showing who Tharindu is, the real projects he's shipped, and a working way for people to actually reach him, built on a real design system instead of a generic template.",
      },
      {
        title: "Approach",
        body: "Built up in layers, starting with tokens and primitives before any page content existed:",
        points: [
          "Turned a supplied color palette and type scale (the Forest and Mint palette, an Inter type ramp) into actual CSS custom properties and Tailwind utilities, not just a reference document.",
          "Built a small component library first, a Button, NavLink, Navbar, and ThemeToggle, before writing any page content, so every later page reused the same primitives instead of one-off styles.",
          "Added a manual light/dark toggle on top of the system preference, using a data-theme override and an inline script so the stored theme applies before first paint instead of flashing the default.",
          "Wired the contact form straight to EmailJS with no backend, since a static portfolio has nowhere to run server code, then confirmed the same setup actually worked once deployed to Vercel, not just in local dev.",
        ],
      },
      {
        title: "Real Decisions & Fixes",
        body: "Part of using an AI coding agent well is checking its claims instead of accepting them. A few examples from this build:",
        points: [
          "React's ViewTransition component, documented for this Next.js version, turned out not to exist in the installed stable React build. That got checked with a one-line Node script before any code was written around it, rather than shipping something that would silently do nothing.",
          "The theme toggle's icon briefly mismatched between server and client, because its initial state read localStorage during render. Fixed by always rendering the same default on both sides and correcting it in a layout effect just before paint.",
          "Tapping a card or button on a phone left it visually stuck in its hover state until tapping elsewhere. Fixed once, site-wide, by redefining Tailwind's hover variant to require an actual hover-capable pointer.",
          "EmailJS's service ID, template ID, and public key are safe to keep in the client code itself. The whole integration runs in the browser, so an environment variable would not have hidden them any better; the real safeguard is the allowed-domains list in the EmailJS dashboard.",
        ],
      },
      {
        title: "Outcome",
        body: "A live, responsive portfolio with a real design system, working project case studies with an image carousel, and a working contact form, built with iterative assistance from Claude Code, with the developer checking claims and fixing what it got wrong along the way, rather than accepting output at face value.",
      },
    ],
    designSystem: {
      principle:
        "The Forest & Mint system this whole site runs on: one green that gets brighter in dark mode, a warm accent reserved for small highlights, and the same tokens driving every page.",
      colors: [
        { name: "Forest Green", hex: "#2D6A4F", usage: "Primary actions and links, light mode" },
        { name: "Mint Bright", hex: "#52B788", usage: "Primary actions and links, dark mode" },
        { name: "Canvas", hex: "#FFFFFF", usage: "Page background, light mode" },
        { name: "Deep Space", hex: "#1A1A2E", usage: "Page background, dark mode" },
        { name: "Warm Clay", hex: "#D4A373", usage: "Small accents, light mode" },
        { name: "Gold Accent", hex: "#E9C46A", usage: "Small accents, dark mode" },
      ],
      typography: {
        fontFamily: "Inter (body/UI), with Rajdhani for the HUD's display headings and JetBrains Mono for its readouts",
        roles: [
          { name: "H1", spec: "700 · 48/56px" },
          { name: "H2", spec: "700 · 36/44px" },
          { name: "H3", spec: "700 · 28/36px" },
          { name: "H4", spec: "700 · 22/30px" },
          { name: "Body", spec: "400 · 16/24px" },
          { name: "Caption", spec: "400 · 12/16px" },
        ],
      },
      components: [
        { name: "Button", image: "/work/portfolio/components/button.png" },
        { name: "Tag", image: "/work/portfolio/components/tag.png" },
        { name: "ProjectCard", image: "/work/portfolio/components/project-card.png" },
        { name: "NavLink" },
        { name: "Navbar" },
        { name: "ThemeToggle" },
        { name: "ImageCarousel" },
        { name: "HudFrame" },
        { name: "IntroGate" },
      ],
    },
    links: [
      {
        label: "GitHub",
        href: "https://github.com/tumune2119/tharindumunasingheportfolio",
      },
      {
        label: "Live Site",
        href: "https://tharindumunasingheportfolio.vercel.app",
      },
    ],
  },
  {
    slug: "mune-tasks",
    title: "MUNE TASKS",
    tagline:
      "A local-first AI project planner that turns a description into a phased, trackable to-do list in about 20 seconds.",
    coverImage: "/work/mune-tasks/04-new-project-draft-ready.png",
    images: [
      { src: "/work/mune-tasks/01-dashboard.png", alt: "MUNE TASKS dashboard listing active projects" },
      { src: "/work/mune-tasks/02-new-project-empty.png", alt: "New project form before a description is entered" },
      { src: "/work/mune-tasks/03-new-project-streaming.png", alt: "New project screen while the plan streams in" },
      { src: "/work/mune-tasks/04-new-project-draft-ready.png", alt: "Generated project plan, ready to review and save" },
      { src: "/work/mune-tasks/05-project-page-top.png", alt: "Project page with overall progress and the first sections" },
      { src: "/work/mune-tasks/06-project-page-subtasks.png", alt: "Project page with subtasks ticked off" },
      { src: "/work/mune-tasks/07-expand-into-steps-modal.png", alt: "Dialog for expanding a task into smaller steps" },
      { src: "/work/mune-tasks/08-claude-usage-dashboard.png", alt: "Usage dashboard of Claude requests, with cost and tokens" },
      { src: "/work/mune-tasks/09-settings.png", alt: "MUNE TASKS settings page" },
      { src: "/work/mune-tasks/10-project-complete-confetti.png", alt: "Completed project with a confetti celebration" },
      { src: "/work/mune-tasks/11-dashboard-archived.png", alt: "Dashboard with the archived projects tab open" },
    ],
    role: "Product owner, designer, and developer, built with Claude Code as an AI pair programmer",
    status: "Live, personal daily-use tool (local-first desktop web app)",
    platform:
      "Local web app on Windows, opened as a Chrome/Edge app window; also installable as a PWA",
    tools: "Claude Code · VS Code · Git",
    techStack:
      "Next.js 16 · TypeScript · Tailwind CSS v4 · shadcn/ui · Framer Motion · SQLite · Drizzle ORM · Anthropic SDK · Zod",
    sections: [
      {
        title: "The Problem",
        body: "Starting a project means breaking it into steps, and that planning work is slow and easy to skip. Generic to-do apps require typing every item by hand, while chat assistants produce a plan that still has to be copied somewhere and tracked manually. The goal was one tool that writes the plan from a free-text description and attached documents, then lets the actual work be tracked afterward.",
      },
      {
        title: "Approach",
        body: "Built as a fully local-first desktop web app on Windows: no account, no cloud database, no telemetry, with the server listening only on 127.0.0.1.",
        points: [
          "Generates a plan from a free-text prompt plus attached files (.md, .txt, code, .pdf, .docx), with a detail-level slider from vague milestones up to 5 to 15 minute steps and an optional target item count.",
          "Streams Claude's JSON response as it's written, parsing it with a tolerant partial-JSON parser so the plan's section and task tree builds up live instead of appearing after a long spinner.",
          "Every project gets its own page with an overall progress bar, per-section percentages, collapsible subtasks, drag-and-drop reordering, and an 'Original prompt' panel recording the prompt, settings, attachments, and that project's own Claude spend.",
          "Any task can be expanded into concrete 5 to 15 minute steps, and any section regenerated with optional guidance, both previewed in a dialog with their own cost shown before being applied.",
          "Logs every Claude request (tokens, cost, duration, retries, errors) to a usage dashboard with 7/30/90-day totals and breakdowns by feature, model, and project.",
        ],
      },
      {
        title: "Architecture & Key Decisions",
        points: [
          "Every Claude request passes through one AI layer that validates the response against Zod schemas and logs its cost; an invalid or off-schema response triggers exactly one retry with the validation errors fed back to the model.",
          "Running on a Claude subscription through the Claude Code CLI hit command-line length limits with large attachments and pulled in the CLI's own tools and settings. Fixed by piping the prompt over stdin, passing the system prompt through a temp file, and switching off tools, MCP servers, and settings, cutting per-request context from roughly 35k tokens to about 700.",
          "A Next.js proxy rejects foreign Host headers and cross-site origins on every write, since any page open in a browser can otherwise reach a server listening on localhost.",
          "Every edit on a project page (tick, rename, reorder, add, delete, replace a section) is one typed action validated by Zod and applied in a SQLite transaction, with the UI updating optimistically and requests queued so responses can't arrive out of order.",
        ],
      },
      {
        title: "Real Issues Caught & Fixed",
        points: [
          "The latest better-sqlite3 crashed on load because it only ships prebuilt Windows binaries for Node 22+, and compiling it needs Python and Visual Studio. Pinned to 12.9.0, the newest version with a Node 20 Windows binary.",
          "Renaming the app required moving the database file from its old name to mune-tasks.db, but most of the data was still sitting in SQLite's write-ahead log rather than the main file. Fixed by checkpointing the WAL into the main file before the rename, with a retry on next launch if the old file was still in use.",
        ],
      },
      {
        title: "Design",
        body: "A dark-only interface built around a deep navy background, slate-blue surface cards, and electric blue accents, with a soft glow on primary buttons and progress bars to draw the eye to the next action. Geist throughout, rounded-2xl cards, thin borders, generous spacing. Framer Motion draws the checkmark stroke, springs progress bars and rings to their new value, fades new tasks in, and bursts confetti at 100% completion (skipped under reduced motion). Fully keyboard-first: N for a new project, / for search, Space to tick the focused task, arrow keys or J and K to move between tasks, Enter to rename.",
      },
      {
        title: "Testing & Outcome",
        body: "A detailed plan arrives in about 20 seconds for roughly 3 cents of API-equivalent usage. An end-to-end Playwright script drives a real Chrome browser through the full flow: creating a project from a prompt plus an attached file, editing the plan before saving, ticking tasks and subtasks, using the keyboard shortcuts, renaming and adding tasks, restarting the server to confirm persistence, then completing and archiving the project. TypeScript, ESLint, and the production build all pass cleanly.",
      },
    ],
    designSystem: {
      principle:
        "A deep-navy, electric-blue interface built for long focus sessions, with one accent color carrying every primary action, progress indicator and status tag.",
      colors: [
        { name: "Deep Navy", hex: "#0B1123", usage: "Page background" },
        { name: "Slate Surface", hex: "#142037", usage: "Cards and panels" },
        { name: "Electric Blue", hex: "#4F8FF7", usage: "Primary actions, links, progress" },
        { name: "Priority Pink", hex: "#FFA1AD", usage: "High-priority tags" },
      ],
      typography: {
        fontFamily: "Geist",
      },
      components: [
        { name: "Button", image: "/work/mune-tasks/components/button.png" },
        { name: "PriorityBadge", image: "/work/mune-tasks/components/task-row.png" },
        { name: "AppShell" },
        { name: "ProjectBrowser" },
        { name: "PrioritySelect" },
        { name: "AnimatedCheckbox" },
        { name: "Progress" },
        { name: "TaskFiles" },
        { name: "UpNext" },
        { name: "Sidebar" },
        { name: "shadcn/ui primitives (Dialog, DropdownMenu, Tabs, Popover, Tooltip)" },
      ],
    },
    sourceNote: "Personal local-first tool; source available on request.",
  },
  {
    slug: "mune-splits",
    title: "MUNE Splits",
    tagline:
      "A local-first expense splitter that works out who owes whom in the fewest possible payments.",
    coverImage: "/work/mune-splits/02-event-overview.png",
    images: [
      { src: "/work/mune-splits/01-events-home.png", alt: "MUNE Splits events list with the Goa Trip summary" },
      { src: "/work/mune-splits/02-event-overview.png", alt: "Event overview with total spent, balance and spend charts" },
      { src: "/work/mune-splits/03-expenses.png", alt: "Expense list for the Goa Trip event" },
      { src: "/work/mune-splits/04-balances.png", alt: "Balances per person and who owes whom" },
      { src: "/work/mune-splits/05-settle-up.png", alt: "Suggested payments to settle up, with payment history" },
      { src: "/work/mune-splits/06-add-expense.png", alt: "Add-expense dialog with the equal split selected" },
      { src: "/work/mune-splits/07-add-expense-shares.png", alt: "Add-expense dialog with weighted shares per person" },
      { src: "/work/mune-splits/08-people.png", alt: "People list of reusable participants" },
      { src: "/work/mune-splits/09-settings.png", alt: "Settings page with theme, currency and backup options" },
      { src: "/work/mune-splits/10-print-report.png", alt: "Printable expense report with summaries and every expense" },
      { src: "/work/mune-splits/11-event-mobile.png", alt: "Event overview on a phone-width screen" },
      { src: "/work/mune-splits/12-events-home-light.png", alt: "Events list in light mode" },
    ],
    role: "Product owner, designer, and developer, with the app built from a written brief using an AI coding assistant",
    status: "Working local app with a demo trip, PDF and CSV export, and backup and restore",
    platform:
      "Local web app on Windows, installable as a PWA; runs without an internet connection",
    tools: "Claude Code",
    techStack:
      "Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Radix UI · SQLite (better-sqlite3) · Recharts · jsPDF · Vitest",
    sections: [
      {
        title: "The Problem",
        body: "Splitting trip costs is slow and easy to get wrong. One person paid for dinner, another covered the villa, and by the end nobody remembers who owes whom. Most splitting apps want an account, a cloud sync and your data on their servers. The goal was a personal tool that keeps everything on the computer and still works out the fewest payments needed to settle up.",
      },
      {
        title: "Approach",
        body: "Built as a local-first web app with no accounts, no cloud sync and no tracking. The server only listens on 127.0.0.1, and all data lives in a local SQLite file.",
        points: [
          "Create an event or trip, add the people, and log each expense with one payer or several, and a split mode: equal, weighted shares, exact amounts or percentages.",
          "Weights are set per expense, so a partner can count as two people and a half portion as 0.5.",
          "Simplified balances show the fewest payments that settle everyone, while the raw view lists each direct debt.",
          "Record full or partial settlements, undo any payment, and lock an event as settled once everyone is at zero.",
          "Export a PDF report, a CSV or a plain-text summary, and back up or restore everything as JSON, including receipt images.",
        ],
      },
      {
        title: "Key Decisions & Challenges",
        points: [
          "Money is stored as integer minor units (paise or cents), so there are no floating-point errors.",
          "Shares are rounded with the largest-remainder method, so they always add up exactly to the total.",
          "Debts are simplified greedily by matching the largest creditor with the largest debtor, which takes at most people minus one payments.",
          "The split and settle maths lives in a pure module with its own unit tests. The UI, PDF and CSV export all share the same balance code.",
          "Every event edit is one typed action validated on the server. A proxy rejects foreign Host headers and cross-site writes, so other websites can't drive the local server.",
        ],
      },
      {
        title: "Known Risks",
        points: [
          "better-sqlite3 is pinned to 12.9.0 because it ships prebuilt Windows binaries for Node 20, which avoids a local compile step.",
          "The data folder sits inside OneDrive, and syncing a live SQLite database can conflict. The app's own notes recommend pausing sync while it runs, or moving the data folder and relying on JSON backups.",
        ],
      },
      {
        title: "Design",
        body: "A dark-first interface with a light mode, an orange accent and rounded cards. Each event has its own emoji and colour, and a floating Add expense button keeps the main action in reach. Press N to add an expense or event. On phones the navigation moves to a bottom bar.",
      },
      {
        title: "Testing & Outcome",
        body: "A demo trip, Goa Trip, loads with four people, weighted shares, a multi-payer villa, every split mode and a partial settlement. The engine's unit tests cover equal, weighted with decimals, exact, percent, multi-payer, rounding remainders and partial settlements. The production build was run and the demo trip was walked through in Chrome, from the events list to the print report.",
      },
    ],
    designSystem: {
      principle:
        "A dark-first interface with one warm accent color doing double duty for primary actions and category highlights, and mint-green reserved for positive balances.",
      colors: [
        { name: "Near Black", hex: "#121215", usage: "Page background" },
        { name: "Surface", hex: "#343032", usage: "Cards and panels" },
        { name: "Orange", hex: "#FFA66B", usage: "Primary actions and category highlights" },
        { name: "Mint Green", hex: "#6FE3B4", usage: "Positive balances owed to you" },
      ],
      typography: {
        fontFamily: "Geist",
      },
      components: [
        { name: "Button", image: "/work/mune-splits/components/button.png" },
        { name: "Money", image: "/work/mune-splits/components/balance-row.png" },
        { name: "PeopleManager" },
        { name: "Avatar" },
        { name: "Fields" },
        { name: "Screens" },
        { name: "SettingsForm" },
        { name: "shadcn/ui primitives (Dialog, DropdownMenu, Tabs, Popover, Tooltip)" },
      ],
    },
    sourceNote: "Personal local-first tool; source available on request.",
  },
  {
    slug: "mune-ux",
    title: "MUNE UX",
    tagline:
      "A local-first UX-to-dev pipeline that takes a vague idea through 17 guided stages to a shipped release, and traces every task back to a real user need.",
    coverImage: "/work/mune-ux/07-journey-emotion-curve.png",
    images: [
      { src: "/work/mune-ux/01-dashboard.png", alt: "MUNE UX dashboard over the aurora wallpaper, with three projects at different depths" },
      { src: "/work/mune-ux/02-project-overview.png", alt: "Tidy project overview with progress, the next stage to continue, and gap warnings" },
      { src: "/work/mune-ux/03-discovery-questions.png", alt: "Discovery question card with risk-rated assumptions" },
      { src: "/work/mune-ux/04-personas.png", alt: "Persona cards for Priya and Sam, drafted from the Brief and Discovery answers" },
      { src: "/work/mune-ux/05-persona-detail.png", alt: "Persona detail with the editable fields and where the persona leads" },
      { src: "/work/mune-ux/06-empathy-map.png", alt: "Empathy map with says, thinks, does and feels quadrants" },
      { src: "/work/mune-ux/07-journey-emotion-curve.png", alt: "Journey swimlane with an emotion curve and promoted pain points and opportunities" },
      { src: "/work/mune-ux/08-problems-hmw.png", alt: "Problem statements built from pain points, with How might we questions" },
      { src: "/work/mune-ux/09-moscow-board.png", alt: "Feature prioritisation board with Must, Should, Could and Won't columns" },
      { src: "/work/mune-ux/10-impact-effort-matrix.png", alt: "Impact versus effort matrix with features placed in their quadrants" },
      { src: "/work/mune-ux/11-user-flows.png", alt: "User flow steps with a decision branch, beside the sitemap outline" },
      { src: "/work/mune-ux/12-usability-testing.png", alt: "Usability test plan with goals, tasks and severity-rated findings" },
      { src: "/work/mune-ux/13-handoff-spec.png", alt: "Design handoff spec showing every UI state and a done-when checklist" },
      { src: "/work/mune-ux/14-tech-plan.png", alt: "Tech planning with constraints, the stack and a decision record" },
      { src: "/work/mune-ux/15-backlog.png", alt: "Backlog with an epic and its user stories" },
      { src: "/work/mune-ux/16-user-story.png", alt: "User story editor with Given, When, Then acceptance criteria" },
      { src: "/work/mune-ux/17-build-board.png", alt: "Sprint board with tasks, branches and pull request status" },
      { src: "/work/mune-ux/18-why-chain.png", alt: "Why chain tracing a build task back to the original answers" },
      { src: "/work/mune-ux/19-qa-test-runs.png", alt: "QA test runs generated from acceptance criteria, with pass and fail results" },
      { src: "/work/mune-ux/20-release-changelog.png", alt: "Release checklist and the changelog generated from shipped stories" },
      { src: "/work/mune-ux/21-metrics-feedback.png", alt: "Measure stage with metric charts tracked against the Brief's targets" },
      { src: "/work/mune-ux/22-traceability.png", alt: "Traceability view with coverage figures and the chain for one feature" },
      { src: "/work/mune-ux/23-assistant.png", alt: "Optional AI assistant panel with suggested questions" },
      { src: "/work/mune-ux/24-background-settings.png", alt: "Background settings with the wallpaper preview, blur and dim" },
      { src: "/work/mune-ux/25-component-library-light.png", alt: "Glass component library in light mode" },
      { src: "/work/mune-ux/26-mobile-overview.png", alt: "Project overview at phone width" },
      { src: "/work/mune-ux/27-mobile-stage-rail.png", alt: "Stage navigation as a bottom sheet at phone width" },
    ],
    role: "Product owner, designer, and developer, built with Claude Code as an AI pair programmer",
    status: "Working local app, personal daily-use tool (local-first desktop web app)",
    platform: "Local web app on Windows, opened as a Chrome/Edge app window from a desktop shortcut; also installable as a PWA",
    tools: "Claude Code · VS Code · Playwright · Git",
    techStack:
      "Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · Radix UI · Dexie (IndexedDB) · Zustand · dnd-kit · Anthropic SDK · html-to-image",
    sections: [
      {
        title: "The Problem",
        body: "Most UX tools are blank canvases. Miro, FigJam and Notion templates give you space to think, but they don't guide the thinking, and every artifact lives on its own. A persona doesn't know which interview answer it came from, a feature doesn't know which pain point it solves, and by the time code ships nobody can say why a task exists. The goal was one tool that starts every project with questions and makes each stage feed the next. The chain runs from the first answer through to the release and the metric that measures it.",
      },
      {
        title: "Approach",
        body: "Built as a local-first desktop web app with no account, no cloud database and no telemetry. All data lives in the browser's IndexedDB.",
        points: [
          "Every project starts with 12 guided questions, one per card, across seven input types: short and long text, lists, single and multi choice, 1 to 5 scales, and a risk-rated assumption list.",
          "The work runs through 17 stages in six phases (Discover, Define, Design, Build, Ship, Learn). Quick, Standard and Deep depths include 10, 15 or all 17 stages. Stages can be skipped, reordered or added later, and the app warns about gaps but never blocks.",
          "Each stage feeds the next: personas are drafted from the answers and keep links back to them, journey pain points can be promoted to problem statements and opportunities to features, features become user stories with candidate acceptance criteria drafted from the user flow steps, and each criterion becomes a test case, a failed test becomes a pre-filled bug, and done stories generate the release changelog.",
          "The loop closes at the end: feedback logged in Measure & Iterate is sent back to Discovery as a new answer, which starts the next round.",
          'Exports cover Markdown, a printable PDF report, a JSON backup, PNG images of personas and journeys, Jira/Linear-ready CSV, GitHub issue Markdown, CHANGELOG.md, and a one-click "build brief" per story to paste into a coding assistant.',
        ],
      },
      {
        title: "Architecture & Key Decisions",
        points: [
          'Traceability is computed from the entities\' own references, not stored as a separate list of links. Every answer, persona, journey insight, problem, feature, story, task, test, release and metric is a node, so the graph can never drift out of sync with the data. It also powers the Traceability view and the "Why" popover on every story and task.',
          "AI is optional and off by default. When enabled, 10 structured tasks plus a streaming assistant run through one server route, each asking Claude for JSON that matches a strict schema. The API key stays server-side, refused requests fall back to another model, and anything the AI drafts is marked ✦ until you edit or accept it. Drafting, gap detection and the changelog all also work without a key.",
          "Built on Next.js 16 with Cache Components, which changed several defaults from older versions: visited routes stay mounted in the background so dialogs and side panels have to close themselves when hidden, pages that read URL parameters must render inside Suspense boundaries, and the desktop launcher's auto-exit flag is read at request time so a build never bakes it in.",
          "GitHub sync is read-only. A server route fetches pull requests and recent commits, then links any that mention #TASK-n or match a task's branch name, with tokens never reaching the browser.",
          'The desktop launcher follows the same pattern as my other MUNE apps: a hidden Windows script installs and rebuilds only when something changed, the app opens in a Chrome/Edge app window on 127.0.0.1, and the server shuts down when the last window closes, tracked by heartbeats and a "bye" beacon.',
        ],
      },
      {
        title: "Real Issues Caught & Fixed",
        points: [
          "Glass never frosted in Chrome or Edge. The CSS build merged the backdrop-filter and -webkit-backdrop-filter pair down to only the prefixed version, which Chromium ignores, so every glass panel was a flat tint. Fixed by writing only the standard property and letting the build add the prefix.",
          "The backdrop was invisible. The body had a solid background, and a fixed backdrop at z-index: -1 paints above the html background but below the body's. Moving the base colour to the html element revealed it.",
          "Rapid edits overwrote each other. Two quick changes to the same journey or checklist both wrote the whole array from a stale copy, so the second erased the first. An end-to-end test caught it when an emotion setting vanished; fixed with an atomic read-modify-write helper now used by every list edit.",
          "Lists came back in random order. Random UUIDs meant personas, features and stories reshuffled between sessions. Switched to time-ordered UUIDv7 ids, so storage order is creation order.",
          'Screenshot review found layout bugs no test checked for: matrix labels overlapping and scores sitting exactly on the quadrant dividing lines, long project titles cut off mid-word, the phone-width nav wrapping onto two lines, and stories reading "As a Priya." Each was fixed in the app, then the set was re-shot.',
          "Nested buttons on the boards. The drag-and-drop wrapper gave every card a button role around the card's own button, which breaks screen readers. Moved keyboard dragging to a separate grip handle and kept pointer dragging on the whole card.",
        ],
      },
      {
        title: "Design",
        body: 'The interface is dark glassmorphism: frosted translucent cards with soft white borders over a full-screen wallpaper. I generated the default "aurora" wallpaper in code, in a teal, moss, burnt orange and muted red palette, and you can upload your own with blur and dim controls. A purple accent (blue or green optional) glows under primary buttons and progress. Everything uses one set of tokens, so there\'s an optional light mode and a "reduce transparency" setting that swaps glass for solid surfaces. The journey editor draws a smooth emotion curve you set by clicking faces on each phase. On phones the stage list becomes a bottom sheet.',
      },
      {
        title: "Testing & Outcome",
        body: "An end-to-end script drives a real Edge browser through both acceptance checklists in the spec, 23 steps in all: creating a project and answering the questions, drafting and editing personas, building a journey with an emotion curve and promoting a pain point, dragging tasks across the board and attaching a branch and PR, turning a failed test into a bug, generating a changelog and exporting Markdown, CSV and the handoff spec, and checking that data survives a reload. All 23 steps pass with zero browser console errors. Separate checks cover the background settings and the desktop launcher's full lifecycle: first-run install, build, hidden start, Quit, and auto-exit when the window closes. TypeScript, ESLint and the production build all pass cleanly. The portfolio screenshots come from a scripted capture of a demo project loaded through the app's own Import feature, so the set can be regenerated after any design change. Not yet verified: AI features against the live API with a real key, and GitHub sync on a private repo. The app hasn't been tested with users yet.",
      },
    ],
    designSystem: {
      principle:
        "Dark glassmorphism over a full-screen generated wallpaper, with a purple accent by default and a green theme as an alternate, so the same frosted cards carry either one.",
      colors: [
        { name: "Glass Surface", hex: "#383E3C", usage: "Frosted cards over the wallpaper" },
        { name: "Purple Accent", hex: "#A36DFB", usage: "Primary accent, purple theme" },
        { name: "Green Accent", hex: "#3EDA85", usage: "Primary accent, green theme" },
        { name: "Pain-Point Maroon", hex: "#3E2B2A", usage: "Journey pain-point cards" },
      ],
      typography: {
        fontFamily: "Inter",
      },
      components: [
        { name: "Glass/Button", image: "/work/mune-ux/components/buttons.png" },
        { name: "Glass/Input", image: "/work/mune-ux/components/inputs.png" },
        { name: "Glass/Notification", image: "/work/mune-ux/components/notifications.png" },
        { name: "Glass/Tabs", image: "/work/mune-ux/components/tabs.png" },
        { name: "Glass/Card" },
        { name: "Glass/Dialog" },
        { name: "Glass/Accordion" },
        { name: "Glass/ChatBubble" },
        { name: "EmotionCurve" },
        { name: "ImpactMatrix" },
        { name: "MoscowBoard" },
        { name: "PersonaCard" },
      ],
    },
    sourceNote: "Personal local-first tool; source available on request.",
  },
  {
    slug: "scam-shield",
    title: "Scam Shield",
    tagline:
      "A fraud check for small shop owners, built in two weeks for the Google Cloud AI Builder Cup: paste a conversation or a payment-slip screenshot and get a STOP, VERIFY or SAFE verdict, the reasons, and what to do next.",
    coverImage: "/work/scam-shield/05-stop-result.png",
    images: [
      { src: "/work/scam-shield/01-check-empty.png", alt: "Check screen in its empty state, with upload and type-or-paste options beside a list of demo examples" },
      { src: "/work/scam-shield/02-check-filled-thread.png", alt: "Check screen with a multi-message conversation thread built up, ready to check" },
      { src: "/work/scam-shield/03-check-image-only.png", alt: "Check screen with a payment-slip image attached and ready to check" },
      { src: "/work/scam-shield/04-checking.png", alt: "Checking state: a designed waiting screen telling the owner what to avoid while the check runs" },
      { src: "/work/scam-shield/05-stop-result.png", alt: "STOP verdict for the cake-shop scam conversation, with the source thread and an escalation banner" },
      { src: "/work/scam-shield/06-verify-result.png", alt: "VERIFY verdict screen telling the owner to check before they act" },
      { src: "/work/scam-shield/07-safe-result.png", alt: "SAFE verdict screen reading \"No red flags found\" rather than claiming the message is genuine" },
      { src: "/work/scam-shield/08-long-thread-stop.png", alt: "STOP result for a long conversation thread with many evidence findings" },
      { src: "/work/scam-shield/09-your-records.png", alt: "Your records screen listing past checks for the shop" },
      { src: "/work/scam-shield/10-support-waiting.png", alt: "Supporting states board for waiting and validation errors" },
      { src: "/work/scam-shield/11-support-recovery.png", alt: "Supporting states board for service recovery, including network and rate-limit errors" },
      { src: "/work/scam-shield/12-mobile-stop-result.png", alt: "STOP verdict at mobile width, with the full source thread and image findings stacked below" },
      { src: "/work/scam-shield/13-mobile-safe-result.png", alt: "SAFE verdict at mobile width" },
      { src: "/work/scam-shield/14-color-palette.png", alt: "Design system color palette board, with trust blues and cool neutrals and their hex values" },
    ],
    role: "UI/UX designer and front-end engineer",
    status: "Shipped on time and live on Google Cloud Run, submitted to the Google Cloud AI Builder Cup 2026",
    platform: "Mobile-first web app, deployed on Google Cloud Run",
    tools: "Figma · Claude Code · VS Code · Git",
    techStack:
      "Next.js 16 (static export) · React 19 · TypeScript · FastAPI · Python · Gemini 2.5 Flash on Vertex AI · Google Cloud Run",
    sections: [
      {
        title: "The Problem",
        body: "Shop owners have seconds to decide whether to hand over goods or money, and scammers change tactics every time they're refused. Small merchants get fake payment slips, spoofed bank texts, phishing links, refund tricks and \"customer\" enquiries that push risky files, with no security team and a customer waiting at the counter. The project was shaped by a real case: a cake business was messaged on LinkedIn with a link to a fake meeting page, and when the owner refused to download it and asked to move to WhatsApp, the attacker switched approach and sent a disguised file with a two-hour payment deadline. A checker that reads one message at a time misses that kind of pattern; the owner doesn't need a threat report, she needs one word, the reasons, and what to do next. Existing checkers such as ARKA ScamCheck and Trend Micro ScamCheck are built for everyday consumers; Scam Shield is built for the merchant deciding whether to release goods or pay.",
      },
      {
        title: "Approach",
        body: "Built the front end and the whole design system in two weeks for the Google Cloud AI Builder Cup 2026, working alongside Sumala, who built the backend, security and evaluation. I owned everything the shop owner sees.",
        points: [
          "7 design-system boards in Figma: colour palette, typography, spacing and large controls, surfaces and accessibility, a component library of native Figma components, and composed examples.",
          "22 screen designs across 11 flows, each at 1440px desktop and 390px mobile: the check screen in its empty, filled-thread and image-only states, checking, the STOP/VERIFY/SAFE results, a long-thread STOP result, Your records, and two boards of supporting states for waiting, validation and service recovery.",
          "Every screen designed mobile-first, for someone standing at a counter with a phone in one hand: plain language instead of jargon like VBS or punycode, colour never used alone (every verdict pairs its colour with a word and an icon), calm pale-blue surfaces with red, amber and green kept strictly for verdicts, and room for longer Sinhala text to wrap instead of being cut off.",
          "Shipped the front end myself as a Next.js app built to static files and served by the FastAPI backend from the same Cloud Run container, plus the slides and the under-3-minute demo video for submission.",
        ],
      },
      {
        title: "Key Design Decisions",
        body: "The result screen had to be understood in about three seconds, and four decisions did most of that work.",
        points: [
          'SAFE never means "genuine." The system can only find red flags, not prove a slip or sender is real, so the best result reads "No red flags found" and tells the owner to confirm the payment in their banking app, and a payment-slip image always carries a note that a slip is not proof money arrived.',
          'Show what we saw and what to look for. The verdict is set in code; Gemini only adds limited evidence and writes the explanation, and that only builds trust if people can see it — every finding card shows where it came from (a known scam pattern, the shop\'s own records, a pattern across the conversation, or "AI noticed"), its severity, and an Observed/Expected pair in plain words. AI-only findings are labelled tentative and written as a clue, never as proof.',
          "Build a conversation, not a single message. The key signal is escalation, so the check screen builds an ordered thread of up to 20 items with a From them/From me toggle, and the owner's own replies let the system notice they pushed harder after you said no, which surfaces as a banner on the result.",
          "A check that can't finish never becomes SAFE. Image checks can take over a minute, so waiting is a designed screen that says what to avoid, not a spinner on a button, and network errors, rate limits, a missing business profile, a rejected image and a fallback explanation each get their own state, always saying plainly that no verdict was returned and keeping the thread so the owner can retry without rebuilding it.",
        ],
      },
      {
        title: "How It Works",
        body: "Scam Shield combines fixed security rules, knowledge of the shop's own business, and Gemini. The verdict is decided in code, so it comes with evidence rather than a guess.",
        points: [
          "A screenshot or payment slip is read into facts first (type, amount, date, reference, what it's asking the reader to do); Gemini only reads at this step, it never judges.",
          "Deterministic rules check lookalike and shortened links, risky or disguised file names, fake installers, urgency paired with a payment request, untraceable payment methods, advance fees, sign-in lures and payment-slip arithmetic.",
          "The message is compared against the shop's own suppliers' known domains, phones, bank accounts, normal amounts and usual channels, so a \"we changed our bank account\" message is judged against the shop's own history, not just against known scam patterns.",
          "A Gemini analyst reads the whole conversation for tactics no rule knows, but every finding must quote the conversation exactly, and code discards any finding whose quote isn't really there.",
          "One evidence-correlation engine tracks escalation across the thread, scores every piece of evidence, and sets the verdict: STOP needs a critical finding or a score of 60 or more together with at least one rule or business-context finding, VERIFY covers a score of 25 to 59 or any single high-severity rule, and SAFE means nothing was found.",
          "AI-only evidence is capped at 30 points, can lift a result to VERIFY at most, and can never lower a verdict or remove a finding. Gemini then writes the plain-English explanation, but never for a SAFE result, and a fixed template takes over if it fails its guardrails or times out.",
        ],
      },
      {
        title: "Front-End Build",
        body: "The front end is a Next.js app exported to static files and served by the FastAPI backend from the same Cloud Run container, so there's one deployment and no cross-origin setup. The browser sends the whole conversation with every check, and the server stores nothing between requests.",
        points: [
          "The UI never computes a verdict: it shows exactly the state the backend returns.",
          "Figma variables map one-to-one to CSS variables in tokens.css, including the three verdict colours and five severity levels.",
          "Static-export limits shaped the whole build: no API routes, server actions or dynamic result routes, so results live in client state, and trailingSlash stays on so reloading a route like /check still works.",
          "Images are checked in the browser first, with type, size and HEIC handled before upload and a clear message for each problem, and requests get a 120-second timeout since a multi-image check can take over a minute, with the thread surviving errors and reloads.",
          "labels.ts keeps the vocabulary in one place, turning API values like fake_page into words an owner actually understands.",
          "Code is organised by job: components/ for the UI parts (VerdictCard, EvidenceCard, ActionsList, ImageReadCard, SupplierCard), features/ for the check, result and records screens, and lib/ for the API client, thread building and image handling.",
        ],
      },
      {
        title: "Components & Accessibility",
        body: "Controls are at least 60px tall, focus is a 3px ring with a 3px offset, and contrast was measured for each exact colour pair rather than claimed for the system as a whole (exact hex values are in the design system above).",
        points: [
          'STOP: 6.85:1 contrast, "Do not open, click or pay."',
          'VERIFY: 6.24:1 contrast, "Check before you act."',
          'SAFE: 6.76:1 contrast, "No red flags found."',
          "Core pairs: primary text at 14.27:1 on white, secondary text at 7.29:1, and white on the action blue at 5.37:1.",
          "The component library covers buttons, text inputs, the conversation input with its direction toggle, image upload, verdict banners, evidence items tagged Rule or AI, tool-check rows, escalation and fallback banners, supplier cards and surfaces, every one a native Figma component with variants.",
        ],
      },
      {
        title: "Testing & Outcome",
        body: "Scam Shield shipped on time and is live on Cloud Run. Results are from the live evaluation on 10 October 2026: 88 synthetic messages, part of them written by a teammate who never read the rules, split into a dev half used to find and fix problems and a holdout half never looked at while fixing.",
        points: [
          "Caught 17 of 20 scams on the held-out half, up from 12 to 13 of 20 on the first deployed version, an improvement made using only the dev half, which suggests the fixes generalised rather than memorised the test set.",
          "1 of 7 harmless-but-pushy messages were wrongly flagged on the held-out half.",
          "Median time per text check was 5.0 seconds (95th percentile 6.6s) with Gemini 2.5 Flash and thinking disabled; a harmless message typically returned in about 2 seconds. Gemini 3.8 Flash was tried too, but a one-word request took 11 to 14 seconds in testing, too slow for a counter-top check.",
          "These are small samples, so a difference of one or two cases is within normal variation, and the tool finds red flags only: it can't confirm that anything is genuine.",
          "Built in two weeks, 4 to 18 October 2026: wireframes and the design system first, then the front-end plan written against the live backend with every result state designed before building, then the Next.js build connected to the live API, then the deck and demo video for the 18 October submission deadline.",
          "Next: test with real shop owners on their own phones, support Sinhala at scale, and read document content safely, which the prototype deliberately doesn't do yet.",
        ],
      },
    ],
    designSystem: {
      principle:
        "Calm pastel trust-blue with navy text, and red, amber and green used strictly as verdict colors, measured for contrast rather than claimed for the system as a whole.",
      colors: [
        { name: "Stop Red", hex: "#9E2828", usage: "Stop verdict text, on #FFF1F1" },
        { name: "Verify Amber", hex: "#805200", usage: "Verify verdict text, on #FFF6DF" },
        { name: "Safe Green", hex: "#17613F", usage: "Safe verdict text, on #EAF7EF" },
        { name: "Action Blue", hex: "#416D9F", usage: "Primary buttons and links" },
        { name: "Primary Text", hex: "#142B49", usage: "Headings and body text, on white" },
      ],
      typography: {
        fontFamily: "Inter",
        roles: [
          { name: "Display", spec: "700 · 32/40px — page title" },
          { name: "Title", spec: "700 · 22/30px — verdict word, section titles" },
          { name: "Heading", spec: "600 · 18/26px — card titles" },
          { name: "Body", spec: "400 · 18/28px" },
          { name: "Body Small", spec: "400 · 16/24px — secondary body" },
          { name: "Label", spec: "600 · 16/24px — field labels" },
          { name: "Caption", spec: "400 · 14/20px — hints, metadata" },
          { name: "Overline", spec: "600 · 13/18px — tags" },
        ],
      },
      components: [
        { name: "VerdictCard", image: "/work/scam-shield/components/verdict-banner.png" },
        { name: "Button", image: "/work/scam-shield/components/buttons.png" },
        { name: "Field", image: "/work/scam-shield/components/text-input.png" },
        { name: "EvidenceCard" },
        { name: "ActionsList" },
        { name: "ImageReadCard" },
        { name: "SourceThread" },
        { name: "SupplierCard" },
        { name: "DirectionToggle" },
        { name: "Banner" },
        { name: "Disclosure" },
        { name: "Tag" },
      ],
    },
    links: [
      {
        label: "GitHub",
        href: "https://github.com/SumalaMannage/trust-engine",
      },
    ],
  },
  {
    slug: "mo-marketplace",
    title: "MO Marketplace",
    tagline:
      "An independent redesign concept for a Sri Lankan marketplace's home screen, built for a take-home assessment around one idea: understand first, then promote, then browse.",
    coverImage: "/work/mo-marketplace/cover.jpg",
    images: [
      { src: "/work/mo-marketplace/cover.jpg", alt: "MO Marketplace redesign shown on desktop and iPhone: a greeting, a search bar, four entrance cards for Super Mall, Second Hand, Vehicles and Properties, and a campaign banner" },
      { src: "/work/mo-marketplace/current-app.jpg", alt: "The current MO app: home screen, Vehicle category and Properties category, with Vehicles and Properties sitting as ordinary category circles beside Women's Fashion" },
      { src: "/work/mo-marketplace/before-after.jpg", alt: "Before and after: the current app home screen next to the redesigned first viewport" },
      { src: "/work/mo-marketplace/iphone-home-full.jpg", alt: "The full redesigned iPhone home screen, split into three columns" },
      { src: "/work/mo-marketplace/desktop-home-top.jpg", alt: "Redesigned desktop home at 1440px, above the fold" },
      { src: "/work/mo-marketplace/desktop-home-rest.jpg", alt: "Desktop home continued: shelves, seller story, official stores, picks and the end state" },
      { src: "/work/mo-marketplace/design-system-foundations.jpg", alt: "Design system foundations: colour, typography, spacing and accessibility rules" },
      { src: "/work/mo-marketplace/design-system-components.jpg", alt: "MO design system components and their states, built as reusable named frame specimens" },
      { src: "/work/mo-marketplace/task2-discover.jpg", alt: "Task 2 screens: welcome, search results, pre-loved product detail and seller profile" },
      { src: "/work/mo-marketplace/task2-buy.jpg", alt: "Task 2 screens: seller chat, checkout review, payment recovery and order tracking" },
      { src: "/work/mo-marketplace/task2-after-sale.jpg", alt: "Task 2 screens: return request, sell review, account and Saved, and resilience states" },
      { src: "/work/mo-marketplace/filters-vehicles-properties.jpg", alt: "Filter sheets for vehicles (make, year, mileage, fuel) and properties (rent or sale, type, bedrooms, district)" },
      { src: "/work/mo-marketplace/desktop-product-detail.jpg", alt: "Desktop pre-loved product detail page" },
    ],
    role: "UI/UX Designer, working solo",
    status: "Independent concept for a take-home design assessment, not shipped and not affiliated with MO Marketplace",
    platform: "iOS app (390 × 844) and desktop web (1440)",
    tools: "Figma · HTML/CSS/JavaScript · Excel",
    techStack: "HTML · CSS · JavaScript (clickable prototype) · Figma (design & prototype)",
    disclaimer:
      "This is an independent concept I created for a take-home design assessment. I'm not affiliated with MO Marketplace, and the work was not shipped. Listings, prices, sellers and reviews in the designs are illustrative.",
    sections: [
      {
        title: "The Problem",
        body: "MO Marketplace is a Sri Lankan buy-and-sell app with four very different shops under one roof: Super Mall (brand-new stock from official stores), Second Hand (pre-loved and thrifted goods), Vehicles (cars, bikes and three-wheelers), and Properties (homes and land for sale or rent). Each serves a different shopper in a different frame of mind, but today a visitor can't tell that MO is four shops in one. In the app, Vehicles and Properties are category circles sitting next to Women's Fashion. Pre-loved items, MO's real differentiator, only appear at the bottom of an endless feed. On the website, the \"Vehicle\" category is 177 car accessories, and a banner says second-hand items are \"Available Only On APP\". The brief asked for a home screen redesign for app and web so a first-time visitor understands within seconds that MO offers four experiences and how to enter each one, plus a prioritised list of UX improvements across the rest of the app.",
      },
      {
        title: "How I Worked",
        body: "Before designing anything, I wanted to understand what MO already does well and where it falls down, so I spent part of the four days I had on three research passes before opening Figma.",
        points: [
          "App walkthrough: went through MO from first launch to selling, capturing 61 iPhone screenshots and logging 32 checks in a spreadsheet; 21 turned up an issue.",
          "Website audit: reviewed mo.lk at 1440px wide and compared it with the app check by check; 13 of the 32 checks had no web equivalent at all.",
          "Inspiration review: studied Depop, Etsy, Facebook Marketplace and Pinterest for patterns that solve MO's specific problems, rather than layouts to copy.",
          'The walkthrough corrected early assumptions: I had written that MO had no wishlist, no meet-up option and no payment step. All three exist, just hard to find — the wishlist is ninth in a profile menu next to a second, separate "Favourite Items" list, meet-up is a seller setting the buyer never sees, and payment happens after a button labelled "Place Order." That shifted much of the fix list toward surfacing what MO already has, not inventing new features.',
          "A seller with zero sales displayed a five-star rating, and all three of their reviews came from the same person. Free delivery started at Rs 599 in the app, Rs 2,500 in the website header and Rs 3,000 in the website cart. The last thing before \"Place Order\" was an \"I agree to no refunds\" checkbox, and the button actually opened payment.",
          "Some things already work well and stayed: typo-tolerant search, an editable AI listing draft, clear delivery choices for sellers, nine-step order tracking and chat quick replies.",
        ],
      },
      {
        title: "Reframing the Reference",
        body: 'MO supplied a reference design as a starting point: four tiles, a promotion, a flash sale and a shelf for each experience. It pointed in the right direction, but read closely it had seven problems, and I kept the structure and fixed these seven rather than starting over.',
        points: [
          "Two navigation systems: a chip row repeated the four tiles directly below it, with the last chip cut off.",
          'Claims MO can\'t back up: badges like "Quality checked" and "Verified sellers," when second-hand condition is declared by the seller and ID checks confirm identity only.',
          "Colour doing all the work: saturated blocks with small light text, and meaning carried by colour alone.",
          "Super Mall owns the prime space: the promotion and the flash sale were both Super Mall, pushing Second Hand down.",
          "Cards hide what decides a purchase: ratings without counts, no save button, illustrations instead of photos.",
          'Personalisation without a reason: a selected "For you" chip implied MO already knew a first-time visitor.',
          "No ending: the feed stopped without a next step, and the tab bar repeated Categories but had no Saved.",
        ],
      },
      {
        title: "The Home Screen",
        body: "The page answers three questions in order: What is MO? What's happening now? What's here for me? Greeting and location come first, since location changes what MO can offer. Search follows immediately, so people who know what they want don't have to scroll. Then four entrances under the line \"One MO. Four ways to find it.\", each with a name, an icon and a one-line description so no meaning depends on colour. One campaign banner sits after the entrances, not before them — one banner, not a rotating carousel. Below that, one shelf per experience in the same order as the entrances (Flash sale, Fresh pre-loved finds, Vehicles near you, A place to call yours), then Shop by budget starting with Free Stuff (previously buried inside Women's Fashion), a seller story and official stores, reasoned picks, and an ending state: \"You're all caught up.\" Each shelf gets cards built for its buyers — condition, locality and seller for pre-loved; mileage and fuel for vehicles; sale or rent, beds and baths for properties — and every card has a save button.",
        points: [
          "The trade-off I made on purpose: no product is visible in the first iPhone viewport. The brief's first goal was understanding the four experiences within seconds, and four clear entrances do that better than two product cards would. Search and the entrances are both one tap from products. If testing showed people missing products, the campaign is the first thing I'd shrink.",
        ],
      },
      {
        title: "One Product, Two Platforms",
        body: "The desktop version isn't a stretched phone. It keeps the same names, colours, icons, card anatomy and section order as the iPhone build, and uses the extra width for navigation and denser browsing: a top bar plus a row with the four experiences, Free Stuff and location (versus a tab bar for Home, Saved, Sell, Chat and Account on iPhone); one row of four entrances instead of a 2×2 grid; three to four cards per shelf row instead of two; and 64px gutters instead of 20pt gutters and 44pt touch targets. On desktop, the four experiences become permanent navigation on every page, not just on home. The current website only sells brand-new stock, so I labelled the desktop marketplace features as a phased concept rather than presenting them as a simple reskin.",
      },
      {
        title: "Beyond the Home Screen",
        body: "For the second task, I ranked 17 improvements from P0 to P2 by how directly they affect trust, cost or payment at the moment someone decides to buy, chat or sell, each with the evidence behind it, a business-impact hypothesis and a way to validate it. The top five:",
        points: [
          'Checkout wording and order: Review, then Payment, then Confirmation, with a buyer-protection summary instead of a "no refunds" checkbox.',
          "Payment recovery: when a card fails, the message stays on screen, typed details are kept, and the buyer can retry or switch to Koko, with whether MO Coins and Koko can be combined shown before choosing.",
          'Honest seller trust: identity is kept separate from rating, reviews are linked to real purchases, and new sellers show "New seller · Unrated."',
          "One cost policy: one business-owned source feeds every delivery estimate.",
          "Visible negotiation and safety: Chat and Make offer sit beside Buy on negotiable listings, and a safety notice appears in chat.",
          "Vehicles and properties also got their own filters, because someone buying a car asks different questions from someone renting a house.",
        ],
      },
      {
        title: "A Prototype With Real States",
        body: "Static click-throughs can't show what happens when something goes wrong, so alongside the Figma prototype I built a clickable HTML prototype for mobile and desktop, sharing one data set so saving an item on one shows up on the other. Reviewers can search for \"lether backpack\" and still find it, then filter by price, condition and location; make a low offer and get a counter-offer from the seller; ask the seller for a close-up of a mark and receive a photo in chat; have the first card payment fail on purpose, then recover without losing anything; track the order through four milestone groups and start a return; and turn on Reduce Transparency and larger text to see the accessible fallbacks.",
      },
      {
        title: "Design System",
        body: "A deliberately small system — warm, but with rules that make honest information easy to show. Pastel red is a warm surface colour only; deep red carries every action; text is always ink on opaque surfaces. Glass is reserved for chrome (the tab bar and navigation) — prices and trust information sit on solid surfaces, with an opaque fallback for Reduce Transparency. Components carry their own honesty rules: condition is labelled as seller-declared, \"NIC verified\" says \"Identity only,\" and ratings only appear with a review count, so a new seller shows \"New seller · Unrated\" rather than a fabricated empty five stars.",
        points: [
          "Contrast checked against WCAG: white text on deep red is 5.91:1, a pass; white on pastel red is 1.30:1, which is why that pairing is never used for text.",
          "Accessibility targets: 44pt minimum touch targets, visible 2px focus rings, text that reflows at larger sizes, and Lucide outline icons with accessible names.",
        ],
      },
      {
        title: "Decisions, Testing & What I Learned",
        body: 'Five decisions I\'d defend: removing the chip row (two routes to the same four places confuse people, and the entrances already do the job) over keeping chips as feed filters; entrances above products (comprehension within seconds was the first goal) over showing products above the fold; one campaign instead of an auto-rotating carousel (hidden slides get little attention and add motion); no "Verified sellers" badge (ID checks confirm identity, not quality, and badges must be true) over keeping the reference badge; and Saved in the tab bar rather than a Categories tab (categories are reachable through the entrances and search, while the existing wishlist was buried ninth in the profile menu).',
        points: [
          "Nothing here has been tested with users, and the business impacts are hypotheses. The first studies I'd run, with baselines from the current app: can people name MO's four experiences after five seconds on home? Can they find a pre-loved item and choose the right experience for a goal? Can they predict the total cost before paying? How do they read identity versus rating? I'd recruit across languages (Sinhala, Tamil and English), regions and accessibility needs.",
          "Walk the product before judging it: my first pass assumed features were missing that only needed surfacing. Checking the real app turned \"build this\" into \"show this,\" cheaper to ship and more respectful of the team's existing work.",
          "Honesty is a design material: the most valuable change on the home screen wasn't visual — it was removing claims the product couldn't keep, and designing components that can't display a misleading rating.",
          "A trade-off is only a decision if you say what would change it: writing down \"what would change my mind\" for each call made the rationale stronger and easier to discuss.",
        ],
      },
    ],
    designSystem: {
      principle:
        "Soft atmosphere, strong foundations: pastel red as a warm surface only, deep red carrying every action, and ink text on opaque surfaces so trust information never sits on glass.",
      colors: [
        { name: "Action / Deep Red", hex: "#B92F45", usage: "Every primary action and button" },
        { name: "Brand / Pastel Red", hex: "#F9DADD", usage: "Warm surface colour only, never small text" },
        { name: "Canvas / Warm Blush", hex: "#FFF8F7", usage: "Page background" },
        { name: "Content / White", hex: "#FFFFFF", usage: "Cards and content surfaces" },
        { name: "Text / Ink", hex: "#272125", usage: "Body and heading text" },
        { name: "Metadata / Muted", hex: "#73666B", usage: "Secondary and metadata text" },
      ],
      typography: {
        fontFamily: "Inter for MO's own UI, with native SF Pro in iOS chrome",
        roles: [
          { name: "Display", spec: "700 · 52/58px" },
          { name: "Section", spec: "650 · 32/38px" },
          { name: "iPhone Title", spec: "650 · 24/31px" },
          { name: "Body", spec: "400 · 17/24px" },
          { name: "Metadata", spec: "400 · 14/20px" },
          { name: "Label", spec: "600 · 12/17px" },
        ],
      },
      components: [
        { name: "Primary & Secondary Buttons", image: "/work/mo-marketplace/components/buttons.png" },
        { name: "Item Card", image: "/work/mo-marketplace/components/item-card.png" },
        { name: "Category Card", image: "/work/mo-marketplace/components/category-card.png" },
        { name: "Glass iPhone Tab Bar", image: "/work/mo-marketplace/components/tab-bar.png" },
        { name: "Search Field" },
        { name: "Condition Chips & Filter States" },
        { name: "Form Field" },
        { name: "Seller Trust Card" },
        { name: "Desktop Navigation" },
        { name: "Alert & Recovery" },
        { name: "Icon Library (Lucide outline)" },
      ],
    },
    sourceNote: "Figma file (view-only) and the hosted HTML prototype available on request.",
  },
  {
    slug: "mune-tokens",
    title: "MUNE Tokens",
    tagline:
      "A local design-system generator that turns a product brief into Figma variables, styles and components, plus matching code tokens, in a few minutes with Claude.",
    coverImage: "/work/mune-tokens/01-dashboard.png",
    images: [
      { src: "/work/mune-tokens/01-dashboard.png", alt: "MUNE Tokens dashboard with three systems, their token counts and recent exports, over a pure black interface" },
      { src: "/work/mune-tokens/02-new.png", alt: "New system screen with a product brief, attachments, generation checkboxes for colours through motion, ramp steps, modes and contrast target" },
      { src: "/work/mune-tokens/03-draft.png", alt: "Colour ramps panel mid-generation, with the neutral and brand ramps streaming in as Claude writes them" },
      { src: "/work/mune-tokens/04-colors-edited.png", alt: "Colour ramps panel with a brand base colour edited by hand and the change marked unsaved" },
      { src: "/work/mune-tokens/05-semantic.png", alt: "Semantic colours tab with a live WCAG contrast checker grading every text and background pair in Light and Dark" },
      { src: "/work/mune-tokens/06-typography.png", alt: "Typography tab with Inter and JetBrains Mono as the font pair and a ten-row type scale" },
      { src: "/work/mune-tokens/07-spacing.png", alt: "Spacing tab with a 4px base scale from space/0 to space/20 shown as named tokens with pixel values" },
      { src: "/work/mune-tokens/08-shadows.png", alt: "Shadows tab with four elevation levels, each with stacked layers of x, y, blur, spread, colour and opacity" },
      { src: "/work/mune-tokens/09-export.png", alt: "Export tab with clean preview pages for Figma, downloadable tokens.json, tokens.css, tailwind.css and UI-CONFIG.md, and the two routes into Figma" },
      { src: "/work/mune-tokens/10-export-colors-light.png", alt: "Generated colour documentation page in Light mode, with primitive ramps and semantic colour groups bound to their values" },
      { src: "/work/mune-tokens/11-export-colors-dark.png", alt: "The same colour documentation page in Dark mode, with every semantic group remapped to its dark value" },
      { src: "/work/mune-tokens/12-export-type.png", alt: "Generated typography documentation page with the font pair and the full type scale set in real sample text" },
      { src: "/work/mune-tokens/13-uiconfig-banner.png", alt: "Conflict banner reading that UI-CONFIG.md was edited outside the app, with options to keep the edits as a new version or overwrite from the app" },
    ],
    role: "Designer, product owner and developer, built with Claude Code as an AI pair programmer",
    status: "Working personal tool, used for my own UI/UX projects (local desktop app on Windows)",
    platform: "Local desktop app on Windows, plus a private Figma plugin",
    tools: "Claude Code · VS Code · Figma · html.to.design",
    techStack:
      "Next.js 16 · TypeScript · Tailwind CSS v4 · shadcn/ui · SQLite + Drizzle · Zod · culori (OKLCH colour) · Figma Plugin API · Claude, via the Claude Code CLI or the Anthropic API",
    sections: [
      {
        title: "The Problem",
        body: "Setting up a design system by hand is the most repetitive part of starting a project. For every new product I made colour ramps, mapped semantic colours for Light and Dark, checked contrast, built a type scale and spacing, created Figma variables and styles, and then built components on top. Figma's AI features help, but every attempt costs credits, and the result still has to be described again to whoever writes the code. I wanted one tool that does the groundwork from a brief, keeps me in control of every value, and hands the same system to Figma and to code under the same names.",
      },
      {
        title: "Goals",
        points: [
          "Generate a full token set from a short brief, an attached logo or a brand PDF.",
          "Keep every value editable, with contrast checked against WCAG AA or AAA as I go.",
          "Plan and build the components a specific product needs, not a generic UI kit.",
          "Create real Figma variables, modes, styles and component sets, not flat pictures of them.",
          "Write files developers and AI coding tools can use directly: tokens JSON, CSS, Tailwind and a plain-language spec.",
          "Stay local and cheap: no account, no Figma AI credits, and the cost of each Claude request visible.",
        ],
      },
      {
        title: "How It Works",
        body: "Claude handles the judgement calls (a brand colour, a mood, which components a product needs) and the app does the maths. Every output is generated from the same saved system, so Figma, code and the AI spec never drift apart. One brief becomes three outputs at once: a Figma file with variables, Light and Dark modes, styles, component sets and a documentation page; code as tokens.json, tokens.css and tailwind.css; and an AI-readable UI-CONFIG.md under the same names, so the AI tool that builds the product starts from the same system I designed.",
      },
      {
        title: "Key Features",
        points: [
          "A brief instead of a blank canvas: I describe the product, its mood, brand colour, fonts and accessibility target, and can attach up to six logos, screenshots or brand PDFs. I choose what to generate (colours, typography, spacing, radius, shadows, breakpoints, motion), the ramp steps, Light, Dark or both, and AA or AAA contrast. Swatches and type samples stream into a live preview as Claude writes them. AI is optional: I can also start blank or import an existing tokens file.",
          "Colour ramps built in OKLCH: Claude only picks a base colour for each ramp. The app builds the eleven steps in OKLCH so they look evenly spaced to the eye, and I can adjust any step. Keeping the model to one value per ramp also keeps responses short and cheap. Alternative brands, such as a \"night\" sub-brand, swap only the ramps they override and share everything else.",
          "Semantic colours with a live contrast checker: semantic tokens such as color/text/default point at a primitive for each mode, so Figma keeps the alias. Each foreground colour names the background it sits on, and the checker grades every pair in Light and Dark with its ratio, grade and an icon, never colour alone. Failures are listed first.",
          "Components planned from the project idea: I describe the product, for example a budgeting app for freelancers, and Claude lists the components it needs, grouped as foundations, primitives, composites and product-specific, each with why it's needed, where it's used, its variants and states, and its estimated cost. Nothing is created until I untick what I don't want and add the rest. Each component then gets its own spec, written one per AI call: anatomy, variant properties, states, token bindings per part and state, and accessibility and content rules, rendered as a full variant by state grid built only from token values, in Light and Dark.",
          "Files for developers and AI coding tools: every save writes a project folder of tokens.json (W3C Design Tokens), tokens.css, tailwind.css for Tailwind v4, static preview pages, and UI-CONFIG.md, written for an AI reader with rules, every token's Light and Dark value, CSS variable and Figma name, and the Ready components. Names match one to one, so color/bg/default is the same in Figma, in CSS as --color-bg-default, and in the spec. Every save also keeps a version with a token-by-token diff and restore.",
        ],
      },
      {
        title: "The Figma Side",
        body: "A private Figma plugin, run from Figma desktop with no publishing and no fees, reads the system straight from the running app and builds a working Figma file. Running it again updates everything in place. For the test system built while verifying this, one import created 22 primitive and 11 semantic colours, 24 dimension and 7 motion variables, 11 text styles, 4 effect styles, and three component sets with 116 variants across a button, a badge and a product-specific row component. Switching a frame to Dark mode restyles every component through the variables, with no second set of components to maintain. It also works in reverse: the plugin can export the file's variables and styles as tokens JSON, and the app shows a token-level diff of what changed in Figma before anything is applied. For pixel-exact reference frames, any preview page opens in the browser for capture with html.to.design.",
      },
      {
        title: "Design Decisions",
        points: [
          "Monochrome, dark-only interface: the app's own chrome is pure black and white, so the only colour on screen is the system being built. Nothing in the tool biases how I judge a palette.",
          "The AI suggests, I decide: every generation lands as an editable draft, and nothing is saved until I press Save. Regenerating one group, or revising one component, opens a preview with its cost before anything changes.",
          "Designed dark mode, not inverted: the prompt and the semantic layer treat Dark as its own mapping, with surfaces around steps 900 to 950, text around 50 to 200, and the brand slightly lighter.",
          "Accessible states: contrast results always show a ratio, a grade and an icon. Component specs carry roles, keyboard behaviour and a 44px minimum target.",
          "One name everywhere: token paths use a slash so they become Figma groups, and map directly to CSS variables and the UI config. Designers, developers and AI tools never translate between naming schemes.",
          "Keyboard-first: N for a new system, G to regenerate a group, O to open its preview in the browser, J and K to move between tokens, Ctrl+S to save.",
        ],
      },
      {
        title: "Challenges & Solutions",
        points: [
          "Uneven AI colour ramps: asking the model for every step produced uneven ramps and long, costly responses. Fixed by having the model give one base colour per ramp, with the app building the steps in OKLCH so they stay perceptually even.",
          "Contrast depends on context: a text colour can't be checked without knowing what it sits on. Fixed by having each foreground token name its background, so the checker grades every pair in both modes.",
          "Imported pages aren't a design system: html.to.design brings in layers, not variables or components. Fixed by writing a private Figma plugin that creates variables, modes, aliases, styles and bound component sets, and keeping html.to.design for reference frames only.",
          "Components collapsing in Figma: in a real file, parts set to fill collapsed to 1px inside hugging frames, and width changes threw a read-only property error. Fixed by building every part at its natural size first, setting widths through resize(), then stretching parts in a second pass once the parent's width is known.",
          "Unreliable AI specs: a spec could reference a token that doesn't exist, or break the schema. Fixed by checking every response with Zod and against the system's own token names, then retrying once with the errors fed back. Specs are written one component per call, so one bad answer doesn't redo the library.",
          "Figma's free plan allows only one mode per collection. Fixed by having the plugin detect it and put Dark values in a separate \"Semantic (Dark)\" collection.",
        ],
      },
      {
        title: "Results & What I Learned",
        body: "A full design system now takes minutes and a few cents instead of an afternoon, and lands in Figma as real variables and components rather than pictures of them. On my Claude subscription none of this is billed per request, and no Figma AI credits are used.",
        points: [
          "Request cost, as the API-equivalent price: a full token system from a brief runs about 4 to 6 cents, a component plan for a product costs about 3 cents, and one component spec costs 3 to 7 cents.",
          "An automated end-to-end test drives the app in a real browser through creating, editing, contrast checking, typography, spacing, shadows and every export, and the Figma plugin was verified in a real file: variables, 11 text styles, 4 effect styles and three component sets, all switching to Dark through the variables.",
          "Let the model choose, let code calculate: Claude is good at taste (a brand colour, a mood, which components a product needs), and code is better at maths (ramps, contrast, sizes). Splitting the work that way made output cheaper and more reliable.",
          "A design system is a naming problem: most of the value came from one name meaning the same thing in Figma, CSS and the AI spec.",
          "Test in the real tool: the component sizing bugs only showed up inside Figma, not in the app's own preview.",
          "Write specs for the next AI, too: UI-CONFIG.md means the AI that builds the product starts from the same system I designed in Figma.",
          "Next steps: a shared base library that new projects extend, an icon set bound into components, and syncing Figma edits back automatically.",
        ],
      },
    ],
    designSystem: {
      principle:
        "A monochrome, dark-only chrome so the only colour on screen is the system being designed: pure black and white for the app itself, with the brand colour appearing only in the system it's building.",
      colors: [
        { name: "Canvas / Pure Black", hex: "#000000", usage: "App background" },
        { name: "Surface / Near Black", hex: "#0A0A0A", usage: "Cards and panels" },
        { name: "Content / White", hex: "#FFFFFF", usage: "Primary buttons, headings, active text" },
        { name: "Metadata / Neutral", hex: "#737373", usage: "Secondary text, timestamps, progress track" },
        { name: "Example / Brand Teal", hex: "#0D9488", usage: "The sample brand colour shown throughout these screenshots, generated by the tool, not part of the app's own chrome" },
      ],
      typography: {
        fontFamily: "Inter for the app's own UI; Inter and JetBrains Mono as the default generated sans and mono pair",
        roles: [
          { name: "Display", spec: "700 · 56/64px" },
          { name: "Heading", spec: "600 · 32/40px" },
          { name: "Body", spec: "400 · 16/24px" },
          { name: "Label", spec: "500 · 14/20px" },
          { name: "Caption", spec: "400 · 12/16px" },
          { name: "Code", spec: "400 · 14/20px, JetBrains Mono" },
        ],
      },
      components: [
        { name: "Primary Button", image: "/work/mune-tokens/components/button.png" },
        { name: "Search Field", image: "/work/mune-tokens/components/search-field.png" },
        { name: "Shadow Specimen", image: "/work/mune-tokens/components/shadow.png" },
        { name: "Colour Ramp Row", image: "/work/mune-tokens/components/ramp.png" },
        { name: "Contrast Badge (AA/AAA)" },
        { name: "Type Scale Row" },
        { name: "Component Spec Card" },
        { name: "Version Diff Banner" },
        { name: "Export Page" },
      ],
    },
    sourceNote: "Personal local-first tool; source available on request.",
  },
  {
    slug: "fixnow",
    title: "FixNow",
    tagline:
      "A category-first home services marketplace concept with an AI assistant, Fixmon, that turns a described problem into a reasoned shortlist, designed for a take-home UI/UX assessment.",
    coverImage: "/work/fixnow/cover.png",
    images: [
      { src: "/work/fixnow/cover.png", alt: "FixNow cover: \"An assistant that guesses out loud, never quietly,\" with three Fixmon chat screens on a teal background" },
      { src: "/work/fixnow/booking-flow-grid.png", alt: "A grid of Fixmon chat screens continuing past the vendor shortlist: choosing a plumber, the plumber being assigned, live job tracking, and a post-service rating" },
      { src: "/work/fixnow/reference-wireframes-01.png", alt: "Paper wireframes for the welcome, login, register and terms screens, sketched before opening Figma" },
      { src: "/work/fixnow/reference-wireframes-02.png", alt: "Paper wireframes for the home screen and an error state, sketched before opening Figma" },
      { src: "/work/fixnow/registration-login.png", alt: "Ten-screen registration and login flow: welcome, get started, create account, Google sign-in, terms and conditions, one last step, welcome back, checking your details, a verification error, and the home screen" },
      { src: "/work/fixnow/find-a-service.png", alt: "Ten-screen manual discovery flow: find a service, browse services, what needs fixing, describe the problem, show us the issue, where is the job, when works for you, anything else to add, choose your plumber, and a vendor profile" },
      { src: "/work/fixnow/fixmon-assistant.png", alt: "Ten-screen Fixmon AI assistant flow: describing the issue, a voice note, a tentative interpretation, a correction, adding evidence, address and timing, and matching vendors" },
      { src: "/work/fixnow/edge-cases.png", alt: "Edge case wireframes covering navigation, profile, settings and saved-payment flows, kept intentionally low-fidelity" },
      { src: "/work/fixnow/foundations.png", alt: "Design system foundations: colour roles, typography scale, spacing, radius and the action hierarchy for buttons and inputs" },
      { src: "/work/fixnow/icon-library.png", alt: "Icon library grouped into eight categories, one outline family across all four FixNow workflows" },
      { src: "/work/fixnow/icon-components.png", alt: "Full grid of icon components at their 16, 20 and 24px sizes" },
      { src: "/work/fixnow/component-library.png", alt: "Native component library: button, input, professional card and chip variants built as reusable Figma components" },
    ],
    role: "UI/UX Designer, working solo",
    status: "Independent concept for a take-home UI/UX assessment, not shipped",
    platform: "iOS app concept, iPhone 17 Pro (402 × 874)",
    tools: "Figma · paper and pen for early wireframes",
    techStack: "Figma (design, prototype and the native component library)",
    disclaimer:
      "This is an independent concept I designed for a take-home UI/UX assessment. It was not shipped, and every vendor, review, price and location shown is illustrative test data.",
    sections: [
      {
        title: "The Problem",
        body: "The brief asked for FixNow: a reliable, minimal home services marketplace. Users browse service categories such as plumbing, electrical, cleaning and appliance repair, then get matched to nearby vendors ranked by expertise first and proximity second. The brief pointed at Uber Eats' category-first discovery as a reference, but asked for a simpler, more focused version of it, with fewer choices and a clear next step on every screen. A second entry point, Fixmon, is an AI assistant that takes a written problem description and optional photos and turns that into a service category and a shortlist of vendors, explaining why each one was suggested.",
      },
      {
        title: "Starting on Paper",
        body: "Before opening Figma, I sketched the core screens on paper: welcome, login, register, terms and conditions, the home screen, and an error state. Paper kept the early structural decisions reversible before any screen carried real colour, type or copy.",
      },
      {
        title: "Registration, the Honest Way",
        body: "The registration and login flow runs ten screens: a welcome screen, a choice between registering and logging in, account creation (name, email, phone, password and confirmation), a Google sign-in preview, Terms & Conditions, a final review-and-accept step, a returning-user login, a checking-your-details loading state, a couldn't-verify-your-account error, and arrival at the home screen with location, search and the Fixmon entry point.",
        points: [
          "The Terms & Conditions screen is labelled on its face as placeholder legal content for wireframe review, not a legal policy, so nobody mistakes a filler paragraph for an approved document.",
          "The verification error offers a plain retry and a way back to the registration or login choice, rather than a dead end.",
        ],
      },
      {
        title: "Finding a Service the Manual Way",
        body: "The manual discovery flow also runs ten screens: find a service, browse services, what needs fixing, describe the problem, show us the issue (optional photo), where is the job, when works for you, anything else to add, a ranked list of plumbers, and a vendor profile with service area, reviews and a primary action. Vendors are ordered by expertise match first and proximity second, and the handoff is explicit that submitting this criteria only finds matching vendors. It doesn't book or charge anything; viewing or selecting a profile isn't a submission either.",
      },
      {
        title: "Fixmon: Assisted, Never Assuming",
        body: "The Fixmon flow is a chat: describe the issue in free text or a voice note, attach optional photos or video, and Fixmon reflects back a tentative interpretation, worded as a guess rather than a diagnosis, for example \"This may be a pipe or seal leak. I'm not certain.\" The user can confirm or correct that interpretation before address and timing are collected, and the vendor matches that follow explain the reasoning behind each one. Nothing is shared with a vendor until the user explicitly consents to sharing that description and those photos, and no booking happens automatically at any point in the chat.",
      },
      {
        title: "Honest Feedback, Not Fabricated Confidence",
        body: "Both flows share one set of feedback states: location access denied, no matching professionals, loading, results unavailable, a failed upload, and a sent request. Every state pairs an icon with a label rather than relying on colour alone, and offers a recovery action. \"Request sent to Alex\" is deliberately followed by \"Awaiting a response. This is not a confirmed booking,\" so the wording never claims more than what actually happened. A separate 69-frame wireframe set covers secondary flows I kept intentionally low-fidelity: profile, settings, saved payments, language and region, login security, and account deletion.",
      },
      {
        title: "Design System",
        body: "Six colours carry the whole product: Deep Navy for trust and primary text, Teal for every action, Off-White for the page background, White for cards, Slate for secondary text and icons, and a Soft Cyan reserved only for Fixmon's own accents, so the AI assistant reads as a distinct voice rather than another button colour. Inter runs the full type scale across seven named styles, from a 28/36 Title down to a 12/16 Caption. Spacing is a 4px-based scale from 0 to 64, radius runs from 0 to a full 999px pill, and every control respects a 44px minimum touch target.",
        points: [
          "The icon library is one outline family, 81 product glyphs across 8 categories, Lucide-based at a 2px stroke, with one canonical source per glyph rather than a different icon per screen for the same meaning.",
          "The native component library is built as real Figma components, not static pictures: a button with 14 variants, an input with 5 states, professional and chat cards, a 5-variant chip, 9 status labels, 6 feedback states, 3 AI-assistance variants, and the message composer.",
        ],
      },
      {
        title: "The Developer Handoff",
        body: "I wrote a basic developer handoff, not a full production spec, and labelled every line by its evidence: \"Observed\" for what the designs actually show, \"Implementation guidance\" for a recommended handling that isn't a working feature yet, and \"Open\" for a product or engineering decision that still needs making. That stopped a sample screen from being read as a rule.",
        points: [
          "Flagged, not silently fixed: the final screens show white text on teal buttons, but the semantic token names navy as the colour that sits on an action surface. The handoff names that conflict directly and asks for a measured contrast check rather than a guess, since a white override on teal is not the same thing as accessibility approval.",
          "Request, job, payment and review status are kept as four separate states with a recommended event-by-event mapping, because the component library's own copy says \"Awaiting a response. This is not a confirmed booking\" in one place, while the checkout flow says \"Booking confirmed\" immediately in another. Shipping both meanings for the same event was flagged as a decision to make, not something to resolve quietly in code.",
          "Every piece of mismatched sample content is called out by name: a profile screen pairing \"Average response\" with \"1 photo attached,\" an AI summary naming a different vendor than the one actually chosen. None of it is a valid content mapping to build from.",
          "Duplicate prevention and failure recovery get real implementation guidance: disable submit while a request is in flight, but back it with a server-side idempotency key, since disabling a button in the UI alone doesn't stop a duplicate booking from a retried request on a flaky connection.",
        ],
      },
      {
        title: "What's Still Open",
        body: "This is a basic handoff, not production sign-off. Several categories of decision are explicitly left open rather than resolved by guesswork:",
        points: [
          "The booking boundary: exactly when a request becomes a confirmed, paid booking, and what happens on a partial failure.",
          "Payment policy: processor hold and capture, wallet ledger behaviour, cancellation fees, and refund timing are all unverified against a real provider.",
          "Upload limits conflict: the manual flow states a 20MB cap per file, while another screen shows a 30.8MB example ready to send. The two numbers need reconciling, not picking at random.",
          "Visual conflicts beyond the button colour: a card radius of 16 in one alias against 8 in the shipped UI, and a composer radius of 12 in the component master against 8 in the actual screen.",
          "Every vendor, review, price, date and address in these screens is illustrative test data, not real coverage, identity or availability, and the assistant is still named Fixman in the foundations file even though the brief and most screens call it Fixmon.",
          "Registration rules, password and OTP policy, language and region support, and the support channel and its response times are all unresolved.",
        ],
      },
    ],
    designSystem: {
      principle:
        "Six colours and no extra status hues: Deep Navy for trust, Teal for every action, and a Soft Cyan reserved only for Fixmon, so the AI assistant reads as its own voice rather than another button colour.",
      colors: [
        { name: "Primary / Deep Navy", hex: "#142D45", usage: "Trust, primary text" },
        { name: "Action / Teal", hex: "#16A6A0", usage: "Actions, buttons, efficiency" },
        { name: "Background / Off-White", hex: "#F4F6F5", usage: "Main background" },
        { name: "Surface / White", hex: "#FFFFFF", usage: "Cards and surfaces" },
        { name: "Secondary / Slate", hex: "#64748B", usage: "Secondary text and icons" },
        { name: "Fixmon / Soft Cyan", hex: "#42C6D9", usage: "Fixmon AI accents only" },
      ],
      typography: {
        fontFamily: "Inter, 400 Regular / 500 Medium / 600 Semi Bold",
        roles: [
          { name: "Title", spec: "600 · 28/36px" },
          { name: "Heading", spec: "600 · 22/28px" },
          { name: "Subheading", spec: "600 · 18/24px" },
          { name: "Body", spec: "400 · 16/24px" },
          { name: "Label", spec: "600 · 16/24px" },
          { name: "Caption", spec: "500 · 12/16px" },
        ],
      },
      components: [
        { name: "Button (14 variants)", image: "/work/fixnow/components/button.png" },
        { name: "Input (5 variants)", image: "/work/fixnow/components/input.png" },
        { name: "Professional Card", image: "/work/fixnow/components/professional-card.png" },
        { name: "Chip (5 variants)", image: "/work/fixnow/components/chip.png" },
        { name: "Navigation (Top/Bottom)" },
        { name: "Status (9 variants)" },
        { name: "Feedback (6 variants)" },
        { name: "AI Assistance (3 variants)" },
        { name: "Chat Composer" },
      ],
    },
    sourceNote: "Figma file (view-only) available on request; the full developer handoff and edge-case wireframe set are not included here.",
  },
  {
    slug: "fenrir-clips",
    title: "Fenrir Clips",
    tagline:
      "A desktop AI editing desk that turns a raw stream clip into a captioned, reframed 9:16 short with per-platform post text, stopping to ask only when a decision needs a person.",
    coverImage: "/work/fenrir-clips/pipeline-ready.png",
    images: [
      { src: "/work/fenrir-clips/pipeline-ready.png", alt: "Pipeline view of a finished clip at stage 7 of 7, Ready to post, with the 9:16 draft, a revision box and per-platform post text" },
      { src: "/work/fenrir-clips/pipeline-new.png", alt: "Pipeline view of a brand new clip at stage 1 of 7, with the campaign picker and the raw footage preview" },
      { src: "/work/fenrir-clips/library.png", alt: "Library grid of finished drafts with TikTok, Instagram and YouTube upload tracking under each one" },
      { src: "/work/fenrir-clips/campaigns.png", alt: "Campaigns view listing four campaign rules files, each pasted in as a brief and read by the AI editor" },
      { src: "/work/fenrir-clips/raw-frame.jpg", alt: "Raw 2560x1440 Twitch stream frame with the webcam inset, minimap and a burned-in live caption" },
      { src: "/work/fenrir-clips/raw-crop-boxes.jpg", alt: "The same raw stream frame with the webcam and gameplay crop boxes marked for the 9:16 reframe" },
      { src: "/work/fenrir-clips/short-after.jpg", alt: "Finished 1080x1920 short with the webcam on top, gameplay below, campaign logo and a word-by-word caption with one keyword in accent yellow" },
      { src: "/work/fenrir-clips/logo.png", alt: "Fenrir Clips wolf-head logo mark" },
    ],
    role: "Product design, development and editing pipeline, working solo",
    status: "Working personal tool, tested on real stream clips (local desktop app)",
    platform: "Windows desktop app (Electron)",
    tools: "Claude Code · VS Code · FFmpeg · faster-whisper",
    techStack:
      "Electron · Claude Code (headless) · FFmpeg 9.1 + libass · faster-whisper · Python 3.13 · Node 26 · yt-dlp · plain HTML, CSS and JavaScript, no front-end framework",
    sections: [
      {
        title: "The Problem",
        body: "Streamer clipping campaigns pay creators for views on short clips of a streamer's broadcast. ClipUp pays $0.30 per 1,000 views; marathon \"pool\" campaigns split a fixed prize pool by approved views. Volume and speed win, but every clip still needs the same careful work:",
        points: [
          "Watch and transcribe 30 to 60 seconds of stream audio buried under game sound.",
          "Cut dead air and slips, but keep silences that are the punchline.",
          "Reframe a 16:9 stream into 9:16: webcam on top, gameplay below.",
          "Caption word by word; censor slurs, blur nudity.",
          "Follow each campaign's rules: one requires its logo on every frame, others ban all logos.",
          "Write and track posts for three platforms and keep them up for 60 days.",
        ],
      },
      {
        title: "The Goal",
        body: "One folder in, finished shorts out. The editor, Claude Code, does the craft: it measures cut points against the audio level, checks its own renders frame by frame, and writes the post copy. The person makes the calls that matter, such as unclear words, censoring and which campaign a clip is for, and approves the result.",
      },
      {
        title: "What I Built",
        body: "An editing pipeline (transcription, audio-snapped cuts, captions, reframing, loudness), a desktop app that watches the raw folder and drives the AI editor step by step, and campaign management with per-platform post text and upload tracking. Tested against real stream clips: 9 finished 9:16 drafts, a 29% runtime cut overall (225 seconds raw down to 159 seconds), loudness normalized in two passes to a consistent −14 LUFS, across 4 campaigns, each its own rules file the editor follows.",
      },
      {
        title: "Seven Stages, One Person in the Loop",
        body: "The pipeline runs as seven stages, with exactly one of them mine. New: a file lands in raw/, gets an id and a NEW tag once it's fully copied. Transcribing: a contact sheet and word timestamps from Whisper with voice-activity detection. Needs answers, the one stage that waits on a person: doubtful words, censoring, blur, which campaign a clip fits. Planning cuts: cuts made by hand, snapped to the quietest 10 milliseconds. Rendering: reframe, captions, logo, bleeps, −14 LUFS. Self-check: frames, the logo on the first and last frame, loudness, notes. Ready to post: the draft plus TikTok, Instagram and YouTube text.",
      },
      {
        title: "Files as the Contract",
        body: "The desktop app, built in Electron, watches raw/, shows each clip's stage, progress and logs, collects answers and revision notes, and tracks uploads. It never talks to the AI editor directly. It starts or resumes Claude Code headless (claude -p --resume, one session per clip, so a revision keeps the clip's own context, streaming progress back as JSON), which runs Python and FFmpeg editing scripts (transcription, seam detection, cut snapping, a one-pass render with libass captions), which write plain files: status.json, questions.json, answers.json, post.json, draft-vN.mp4. Nothing is lost if the app closes, and every state is inspectable and testable without the UI.",
        points: [
          "Ask, don't guess: before burning in subtitles, the editor writes its doubts to questions.json and stops. The app turns them into a form, pre-filled with the editor's own guesses.",
        ],
      },
      {
        title: "From a 16:9 Stream to a Ready-to-Post Short",
        body: "A raw 2560×1440 Twitch clip gets two crops: the webcam to a 1080×860 strip on top, the gameplay to a 1080×1060 strip below, leaving out the chat, minimap, donation alert and the stream's own live captions. Captions are written word by word, with one keyword in accent yellow, placed just under the campaign logo and never on top of it. The campaign's own logo file runs at a uniform scale from the first frame to the last, and the self-check verifies both ends. The hook line lands in the first 2.5 seconds, with the first word appearing within 0.15 seconds. Cuts snap to audio minima so no word gets clipped, while silence that is itself the payoff is kept. Sound is high-pass filtered, compressed, de-essed and loudness-normalized in two passes to −14 LUFS / −1 dBTP. Slurs are shown as **** and bleeped; nudity is blurred, except the facecam.",
      },
      {
        title: "The App",
        body: "Three views cover the whole job. Pipeline shows one clip at a time: a new file is locked to a campaign before editing starts, so it can never end up with the wrong logo rules, and the player shows raw footage letterboxed in a dashed frame until the first draft exists, so it's never mistaken for a finished edit. Once a draft is ready, the same view shows the seven-stage progress bar, a tab per version, a plain-language revision box, \"What should change?\", that resumes the clip's own AI session, and the per-platform post text underneath. Library is one grid for every clip, new drafts and the existing archive together, filterable by folder and posted state, with a \"Mark uploaded\" button per platform that starts a 60-day keep-up countdown, the minimum time campaigns require a post to stay live. Campaigns turns a pasted brief into the rules file the editor reads before cutting a clip for it; ClipUp requires its logo on every frame, while the Clix, Lacy and YourRAGE pools ban all logos, and the same render pipeline follows whichever rules file a clip was given. Deletes ask first and move the file to a _deleted folder, so a campaign can always be restored.",
      },
      {
        title: "Under the Hood",
        points: [
          "Human-in-the-loop by default: the editor stops for answers instead of guessing at captions or censoring.",
          "One session per clip: revisions resume the same AI session, so \"cut the first 2 seconds\" needs no re-explaining.",
          "Campaign rules as text files: a new campaign is a pasted brief, not new code.",
          "Safe by default: deletes are soft, moved to a _deleted folder, one app window open at a time, and links only open if they're real web links.",
        ],
      },
      {
        title: "What Testing Caught",
        body: "Automated tests cover the file contract itself: broken or half-written JSON, half-copied videos, upload marks, campaign names. The editor checks its own renders too: the logo on the first and last frame, caption overlap, loudness, and that every bleep fully replaces the word it covers. Every app screen was verified from real screenshots during development, which caught a script crash and two layout bugs before release.",
      },
      {
        title: "What's Next",
        body: "A Windows installer, view tracking per post to see which hooks actually perform, and a batch start for a whole raw folder at once.",
      },
    ],
    designSystem: {
      principle:
        "A dark command-deck interface: near-black panels, one sky-blue accent for every primary action, and a muted status palette, so the editor's attention-grabbing colours stay reserved for the footage, not the chrome.",
      colors: [
        { name: "Canvas / Near Black", hex: "#080C10", usage: "App background" },
        { name: "Surface / Panel", hex: "#101820", usage: "Sidebar, cards and panels" },
        { name: "Accent / Sky Blue", hex: "#6CC4FC", usage: "Every primary action and button" },
        { name: "Status / Ready Green", hex: "#7FD8A4", usage: "Ready to post status" },
        { name: "Caption / Hook Yellow", hex: "#F5C451", usage: "The one highlighted keyword in burned-in captions" },
        { name: "Text / Muted", hex: "#8898AC", usage: "Secondary text, filenames, metadata" },
      ],
      typography: {
        fontFamily: "Segoe UI / system-ui for the app itself; Cascadia Mono for filenames, stage numbers and campaign rules files",
      },
      components: [
        { name: "Primary Button", image: "/work/fenrir-clips/components/button.png" },
        { name: "Status Pills (New / Ready to Post)", image: "/work/fenrir-clips/components/status-pills.png" },
        { name: "Seven-Stage Tracker", image: "/work/fenrir-clips/components/stage-tracker.png" },
        { name: "Campaign Rules Card", image: "/work/fenrir-clips/components/campaign-card.png" },
        { name: "Revision Box" },
        { name: "Version Tabs" },
        { name: "Upload Tracking Row" },
        { name: "Clip List Item" },
      ],
    },
    sourceNote: "Personal tool built for real clipping campaigns; source available on request.",
  },
  {
    slug: "kuppi-padama",
    title: "Kuppi & Padama",
    tagline:
      "A two-part design task: make an AI-generated study app human, then design one place for a Sri Lankan tuition class.",
    coverImage: "/work/kuppi-padama/kuppi-cover.png",
    images: [
      { src: "/work/kuppi-padama/kuppi-cover.png", alt: "Cover of the Figma file, showing the two parts of the task: Kuppi and Padama" },
      { src: "/work/kuppi-padama/kuppi-before-ai-generated.png", alt: "The AI-generated home screen I was given" },
      { src: "/work/kuppi-padama/kuppi-critique-annotated-pins.png", alt: "The AI screen with 19 numbered pins, colour-coded by category" },
      { src: "/work/kuppi-padama/kuppi-critique-pins-detail.png", alt: "Close-up of the annotated AI screen, showing all 19 numbered pins against the gradient home screen" },
      { src: "/work/kuppi-padama/kuppi-critique-first-glance-notes.png", alt: "First-glance notes that turned into the redesign direction" },
      { src: "/work/kuppi-padama/kuppi-critique-issue-cards.png", alt: "Issue cards, each with the problem and why it matters to a student" },
      { src: "/work/kuppi-padama/kuppi-brand-directions.png", alt: "Three brand directions: Padama, Kuppi and Nena" },
      { src: "/work/kuppi-padama/kuppi-lowfi-wireframes.png", alt: "Low-fidelity wireframes for Android and iPhone, with the idea each section tests" },
      { src: "/work/kuppi-padama/kuppi-before-after.png", alt: "Before and after on the same iPhone size: the AI screen, Kuppi dark and Kuppi light" },
      { src: "/work/kuppi-padama/kuppi-final-dark.png", alt: "Final first screens in dark: Android English, iPhone English and Android Sinhala medium" },
      { src: "/work/kuppi-padama/kuppi-final-light.png", alt: "The same screens in light mode" },
      { src: "/work/kuppi-padama/kuppi-full-scroll.png", alt: "Full scroll of the home screen across platforms, themes and languages" },
      { src: "/work/kuppi-padama/kuppi-colour-tokens.png", alt: "Kuppi colour primitives and semantic tokens, dark and light" },
      { src: "/work/kuppi-padama/kuppi-typography.png", alt: "Text styles for English, Sinhala and Tamil" },
      { src: "/work/kuppi-padama/kuppi-spacing-platform.png", alt: "Spacing, radius, stroke and the Android/iOS platform tokens" },
      { src: "/work/kuppi-padama/kuppi-components.png", alt: "Kuppi components: buttons, subject card, suggestion card, stat tiles, medium switch, bars and navigation" },
      { src: "/work/kuppi-padama/kuppi-accessibility-audit.png", alt: "WCAG 2.2 AA audit: contrast, target size, focus, use of colour, language and more" },
      { src: "/work/kuppi-padama/padama-problem-breakdown.png", alt: "Problem breakdown: who the users are, what each needs most, the key insight and the idea" },
      { src: "/work/kuppi-padama/padama-flow.png", alt: "How the two sides connect when the teacher uploads Lesson 12's recording" },
      { src: "/work/kuppi-padama/padama-lowfi-teacher-overview.png", alt: "Low-fi: the teacher's class overview on desktop, iPhone and Android" },
      { src: "/work/kuppi-padama/padama-lowfi-student-pay-fees.png", alt: "Low-fi: a student paying the monthly fee" },
      { src: "/work/kuppi-padama/padama-colour-tokens.png", alt: "Padama colour primitives and semantic tokens, light and dark" },
      { src: "/work/kuppi-padama/padama-components-dark.png", alt: "Padama components in dark mode: buttons, fields, lesson status, live class card, attachment rows, upload, fee and homework cards and more" },
      { src: "/work/kuppi-padama/padama-hifi-board.png", alt: "The full high-fidelity board: desktop and mobile, light and dark" },
      { src: "/work/kuppi-padama/padama-desktop-t1-overview.png", alt: "Teacher overview on desktop" },
      { src: "/work/kuppi-padama/padama-desktop-t2-post-lesson.png", alt: "Posting a lesson on desktop" },
      { src: "/work/kuppi-padama/padama-desktop-t3-verify-fee-slips.png", alt: "Assistant verifying a bank slip on desktop" },
      { src: "/work/kuppi-padama/padama-desktop-t4-mark-homework.png", alt: "Marker scoring Paper 12 on desktop" },
      { src: "/work/kuppi-padama/padama-desktop-s1-today.png", alt: "Student's Today feed on desktop" },
      { src: "/work/kuppi-padama/padama-desktop-s2-lesson.png", alt: "Lesson page on desktop" },
      { src: "/work/kuppi-padama/padama-desktop-s3-pay-fees.png", alt: "Paying a monthly fee on desktop" },
      { src: "/work/kuppi-padama/padama-desktop-s4-homework.png", alt: "Homework hand-in and marks on desktop" },
      { src: "/work/kuppi-padama/padama-desktop-dark-t1-overview.png", alt: "Teacher overview in dark mode" },
      { src: "/work/kuppi-padama/padama-desktop-dark-t3-verify-fee-slips.png", alt: "Fee slip verification in dark mode" },
      { src: "/work/kuppi-padama/padama-desktop-dark-s2-lesson.png", alt: "Lesson page in dark mode" },
      { src: "/work/kuppi-padama/padama-mobile-t1-overview.png", alt: "Teacher overview: iPhone and Android" },
      { src: "/work/kuppi-padama/padama-mobile-t2-post-lesson.png", alt: "Posting a lesson: iPhone and Android" },
      { src: "/work/kuppi-padama/padama-mobile-t3-verify-fee-slips.png", alt: "Verifying a fee slip: iPhone and Android" },
      { src: "/work/kuppi-padama/padama-mobile-t4-mark-homework.png", alt: "Marking homework: iPhone and Android" },
      { src: "/work/kuppi-padama/padama-mobile-s1-today.png", alt: "Student Today feed: iPhone and Android" },
      { src: "/work/kuppi-padama/padama-mobile-s2-lesson.png", alt: "Lesson page: iPhone and Android" },
      { src: "/work/kuppi-padama/padama-mobile-s3-pay-fees.png", alt: "Paying fees: iPhone and Android" },
      { src: "/work/kuppi-padama/padama-mobile-s4-homework.png", alt: "Homework: iPhone and Android" },
      { src: "/work/kuppi-padama/padama-mobile-dark-teacher-row.png", alt: "Teacher-side mobile screens in dark mode" },
      { src: "/work/kuppi-padama/padama-mobile-dark-student-row.png", alt: "Student-side mobile screens in dark mode" },
    ],
    role: "UI/UX and product design, end to end",
    status:
      "Independent design task for a UI/UX Designer role at an EdTech and SaaS startup, completed in 3 days, not shipped",
    platform: "Android first, iPhone, desktop web",
    tools: "Figma (variables, modes, component properties, auto layout)",
    techStack: "Figma only — design system, variables and prototype; no code was written",
    disclaimer:
      "This was a 3-day design task for a UI/UX Designer role application, not a shipped product. The AI-generated home screen shown as the 'before' is the brief's own starting point, not my work — everything after the critique is mine.",
    sections: [
      {
        title: "The Brief",
        body: "Two parts, both about the same people: Sri Lankan students preparing for their A/Ls. Part 1 handed me a home screen an AI tool had generated for an A/L study app and asked me to make it human. Part 2 asked me to solve a real problem of my own choosing. I treated the two as one story: Kuppi is the app a student opens to study alone, and Padama is the tuition class they pay for every month.",
      },
      {
        title: "Part 1 — Critiquing the AI Screen",
        body: "I pinned every problem directly onto the AI-generated screen, numbered it and tagged it by type — copy, UX, visual, accessibility or context — writing down why each one matters to a student rather than a designer. That came to 19 issues.",
        points: [
          "The most valuable space on the screen was a sign-up pitch, shown to someone already enrolled.",
          "Two competing main actions — \"Start Learning Now\" and the Continue cards — and neither said what it would open.",
          "XP, points and a leaderboard rank, none connected to the actual exam; what a student tracks is days left, syllabus covered and weak areas.",
          "Progress bars with no percentage, lesson name or time left, so a student can't tell where they stopped.",
          "Emoji used as icons and an unlabelled bottom nav, so screen readers announce \"test tube emoji\" and students have to guess.",
          "Contrast failures: pale yellow text on a lavender gradient, light purple labels on purple.",
          "Nothing built for Sri Lanka — no Sinhala or Tamil medium, Physics missing from the Physical Science stream, and heavy gradients that cost real money to render on a budget Android phone.",
        ],
      },
      {
        title: "Part 1 — Kuppi: Make It Human",
        body: "The first-glance notes became the redesign brief: Android first, one brand, fewer colours and emoji, 'Continue' at the top, and WCAG 2.2 AA. I explored three brand directions on one primary colour, one accent and neutrals, and chose Kuppi — the Sri Lankan word for a group study session — over an indigo direction (Padama) that became Part 2's brand instead. A deep teal carries the focus; a single coral accent is saved for the one moment that matters, the streak.",
        points: [
          "A real greeting (name and stream) replaces the doubled \"Hello, Superstar!\" and its duplicate avatar.",
          "Progress is tied to the exam — days to A/L, syllabus %, streak — and XP and the leaderboard are gone.",
          "\"Continue where you left off\" is the first thing below the greeting, with one Resume button.",
          "\"Stuck on a question?\" turns the AI Study Buddy from a pep talk into an actual tool: snap a photo or type the question.",
          "One teal and one accent replace the rainbow gradient; custom line icons replace emoji.",
          "The language switch (English, සිංහල, தமிழ்) is one tap away, and Physics is suggested to Combined Maths students who haven't started it.",
        ],
      },
      {
        title: "Part 2 — The Problem",
        body: "A Sri Lankan A/L student usually attends two to four tuition classes at once, each run by a different teacher. The class lives scattered across WhatsApp groups, Zoom links, Drive folders, photographed bank slips, and a lot of \"Sir, where is the recording?\" The teacher has the opposite problem: hundreds of students, fees to chase, papers to mark, and the same questions answered again and again, with no shared place for the assistants and markers big classes already rely on.",
      },
      {
        title: "Part 2 — Padama: The Lesson Is the Unit",
        body: "The insight: every question is about a lesson. The recording, notes, paper, homework, even \"have I paid this month?\" all belong to one weekly lesson, and the tools feel scattered only because nothing ties them to it. Padama makes the lesson the unit — the teacher posts it once, and every student gets one status-driven update, the way a ride app moves you through driver assigned → arriving → on trip: Recording ready → Watched → Homework sent → Marked.",
        points: [
          "A two-sided model borrowed from ride-hailing: teachers, assistants and markers get role-based workspaces; students get one feed across all their classes.",
          "Fees are linked to access — a paid month unlocks that month's lessons, and a bank-slip upload goes straight to the assistant's queue.",
          "Deliberately left out: our own live video (Zoom already works, so it's linked), group chat, a teacher marketplace, a parent app, and points or leaderboards.",
        ],
      },
      {
        title: "Part 2 — Eight Use Cases, Four Roles",
        body: "I wireframed eight use cases — four on the teacher side, four on the student side — each for desktop, iPhone and Android, then built a second design system: deep indigo for the work, marigold as the single accent, and green, red and blue carrying fee and lesson status. The components are domain-specific rather than generic: Lesson Status, Live Class Card, Fee Card, Homework Card, Queue Item, Role Card. On Android the \"+ Lesson\" button became a floating action button; on iPhone it stayed in the header — same feature, native to each platform.",
        points: [
          "Teacher overview: what's due this week and a Needs-attention queue that names who it's assigned to, so the owner sees the team's work without doing it.",
          "Assistant verifying fee slips: the slip sits next to the details it has to match, with a reference code the student wrote on it, so matching takes seconds.",
          "Marker scoring homework: pen and tick tools, a score per question, written feedback the student sees, and a way to flag a paper for the teacher.",
          "Student Today feed: one live class to join, where they left off, homework due and fees, across every class they're enrolled in.",
        ],
      },
      {
        title: "Accessibility, Checked Rather Than Assumed",
        body: "I measured every text layer and icon against the colour actually behind it, in both themes, on both platforms, rather than trusting the palette on paper. Kuppi came to 336 checks with no failures (lowest contrast 5.1:1 in light, 6.6:1 in dark). Padama came to 2,500 checks across 48 screens with no failures (lowest 4.76:1). Touch targets came from platform tokens — 48dp on Android, 44pt on iOS — and I wrote developer notes for what a static file can't prove on its own: accessible names for icon-only buttons, tab semantics for the bottom nav, and setting the app language per medium so TalkBack and VoiceOver pronounce Sinhala and Tamil correctly.",
      },
      {
        title: "What I Learned",
        points: [
          "Critique the screen from the student's chair — writing \"why it matters to a student\" next to every issue stopped me from fixing things that only bothered me as a designer.",
          "Find the unit. Part 2 got simpler the moment I saw that everything belongs to a lesson; navigation, notifications, access and queues all followed from that.",
          "Tokens are how one design serves many contexts. Two themes, three languages and three platforms only stayed manageable because every colour, size and touch target came from a variable instead of being set by hand.",
        ],
      },
      {
        title: "How I Worked With AI",
        body: "I used AI as an assistant for production work, not for the decisions. The problem framing, critique findings, design direction and final calls are mine. AI helped generate the design tokens and text styles from decisions I'd already set, organise the file and documentation for handover, research supporting details against my own notes, assemble high-fidelity screens from my wireframes and components, and run the first pass of the WCAG 2.2 AA check before I applied the fixes.",
      },
    ],
    designSystem: {
      principle:
        "One Figma file, two brands: Kuppi's deep teal for calm evening study sessions, Padama's indigo and marigold for a teacher working at a desk in daylight. Every component uses semantic colour tokens, never a raw value, so switching a frame between Dark and Light re-themes the whole UI.",
      colors: [
        { name: "Kuppi / Teal", hex: "#0F766E", usage: "Primary action colour in light mode — the Resume button, active nav state" },
        { name: "Kuppi / Canvas (Dark)", hex: "#0A1614", usage: "App background in dark mode, Kuppi's primary theme" },
        { name: "Kuppi / Coral Accent", hex: "#C2410C", usage: "Reserved for the one moment that matters, like the day streak" },
        { name: "Padama / Indigo", hex: "#3730A3", usage: "Primary action colour across the teacher, assistant and marker dashboards" },
        { name: "Padama / Marigold Accent", hex: "#E08E0B", usage: "The single accent, reserved for fee and payment status" },
        { name: "Padama / Canvas (Light)", hex: "#F6F6FB", usage: "Dashboard background in light mode, Padama's primary theme" },
        { name: "Status / Paid", hex: "#22A55B", usage: "Paid fee status, shared across teacher and student views" },
        { name: "Status / Overdue", hex: "#B91C1C", usage: "Overdue fee and rejected-slip status" },
      ],
      typography: {
        fontFamily:
          "Manrope for English, Yaldevi for Sinhala and Noto Sans Tamil for Tamil in Kuppi, each with its own text styles; Padama's desktop-first dashboards use a plain system sans",
      },
      components: [
        { name: "Resume Lesson Button (Kuppi)" },
        { name: "Subject Card with Progress (Kuppi)" },
        { name: "Suggestion Card — Add Physics (Kuppi)" },
        { name: "Lesson Status Stepper (Padama)" },
        { name: "Fee Card / KPI Card (Padama)" },
        { name: "Live Class Card (Padama)" },
        { name: "Queue Item (Padama)" },
        { name: "Role Card (Padama)" },
      ],
    },
    links: [
      {
        label: "Figma file",
        href: "https://www.figma.com/design/QY052H6XiMi5502BtSJnPT/IdeaCipher-%E2%80%93-UI-UX-Design-Task-%E2%80%93-Tharindu-Munasinghe?node-id=74-449",
      },
    ],
  },
];
