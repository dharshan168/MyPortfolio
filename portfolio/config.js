/* ==========================================================================
   config.js  —  EDIT THIS FILE to personalise the portfolio.
   All content on the page (text, projects, skills, links) comes from here,
   so you rarely need to touch index.html or app.js.
   ========================================================================== */
window.PORTFOLIO_CONFIG = {

  /* ---------- Supabase (leave blank to run in demo mode) ----------------
     1. Create a project at supabase.com
     2. Run supabase-setup.sql in the SQL editor
     3. Paste Project URL + anon (public) key below. The anon key is SAFE to
        expose: Row Level Security protects your data.                    */
  supabase: {
    url: "https://skpanoxfntzlkizaqgaw.supabase.co",   // base URL only: NO /rest/v1/ at the end
    anonKey: "sb_publishable__tnI_II4Fa5llNYCyBY3_A_CzTPjTEz",   // publishable/anon key (safe to expose)
    bucket: "certificates"
  },

  /* ---------- Hidden admin panel ----------------------------------------
     Open  https://<your-site>/#/studio-ds  to reach the login screen.
     Change the hash to anything secret-ish. Real security comes from
     Supabase Auth + RLS, not from the URL being hidden.                  */
  adminHash: "#/admin-dharshan-7x4q",

  /* ---------- Contact form ----------------------------------------------
     provider: "mailto" | "emailjs" | "edge"
     Switching later only needs a change here (see Contact service in app.js) */
  contact: {
    provider: "mailto",
    to: "shdharshankumar@gmail.com",          // <-- change
    emailjs: { serviceId: "", templateId: "", publicKey: "" },
    edgeFunctionUrl: ""                     // Supabase Edge Function / Resend proxy
  },

  /* ---------- Certificate categories (filter chips + admin dropdown) ---- */
  certificateCategories: ["Programming", "Web Development", "Data & AI", "Cloud", "Design & Creative", "Workshop / Event", "Other"],

  /* ---------- Demo certificates (shown only when Supabase isn't set up) - */
  demoCertificates: [
    { id: "d1", title: "Sample: Python Programming", issuer: "Your Issuer", category: "Programming", issue_date: "2026-03-01", description: "Replace by uploading real certificates from the admin panel.", file_type: "image" },
    { id: "d2", title: "Sample: Responsive Web Design", issuer: "Your Issuer", category: "Web Development", issue_date: "2026-01-15", description: "Demo card – appears only until Supabase is connected.", file_type: "pdf" },
    { id: "d3", title: "Sample: Video Editing Workshop", issuer: "Your Issuer", category: "Design & Creative", issue_date: "2025-11-20", description: "Demo card – appears only until Supabase is connected.", file_type: "image" }
  ],

  /* ---------- Profile --------------------------------------------------- */
  profile: {
    name: "Dharshankumar S S",
    initials: "DS",
    photo: "assets/profile.jpg",           // drop your photo here (portrait, ~800x1000)
    resume: "assets/resume.pdf",           // drop your resume PDF here
    roles: ["Computer Engineering Student", "Web Developer", "AI & Data Enthusiast", "Creative Designer", "Problem Solver"],
    tagline: "2nd Year Computer Engineering student building clean web experiences, practical AI projects and polished creative work.",
    motto: "Design. Develop. Innovate.",
    availability: "Open to internships & collaborations",
    status: "2nd Year · 3rd Semester",

    stats: [
      { value: "4", label: "Projects built" },
      { value: "3rd", label: "Semester, B.E." },
      { value: "2", label: "Skill tracks: Tech & Creative" }
    ],

    socials: [
      { name: "GitHub",   icon: "github",   handle: "github.com/dharshan168", hint: "Code & projects", url: "https://github.com/dharshan168" },
      { name: "LinkedIn", icon: "linkedin", handle: "linkedin.com/in/dharshankumar-s-s-bab7aa363", hint: "Let's connect", url: "https://www.linkedin.com/in/dharshankumar-s-s-bab7aa363" },
      { name: "Email",    icon: "mail",     handle: "shdharshankumar@gmail.com", hint: "Say hello", url: "mailto:shdharshankumar@gmail.com" }
    ],

    about: {
      lead: "I'm a 2nd year, 3rd semester Computer Engineering student who enjoys turning ideas into things people can actually use.",
      paragraphs: [
        "My curiosity sits where software meets the real world — programming and web development on one side, AI, data visualisation and embedded systems on the other. I like understanding how things work, then building something clean on top of it.",
        "Beyond code, I design: video editing, graphic design and presentation design are part of how I communicate ideas, and they shape how I think about user experience."
      ],
      highlights: [
        { title: "Academic status", text: "B.E. Computer Engineering, 2nd Year (3rd Semester)" },
        { title: "Passionate about", text: "Programming, AI, web development, data visualisation, embedded systems" },
        { title: "Strength", text: "Problem-solving with a creative eye for detail" }
      ]
    },

    /* Leave detail/cgpa empty ("") to hide a line. */
    education: [
      { title: "Bachelor of Engineering — Computer Engineering", place: "Your College Name", period: "2025 – 2029 (expected)", detail: "Currently in 2nd Year, 3rd Semester", cgpa: "", current: true },
      { title: "Pre-University Course (PUC)", place: "Your PU College", period: "Year – Year", detail: "", cgpa: "", current: false },
      { title: "Secondary School (SSLC)", place: "Your School", period: "Year", detail: "", cgpa: "", current: false }
    ],

    /* Each skill group becomes a glass card with animated chips */
    skills: [
      { group: "Programming",            mono: "</>", items: ["C", "C++", "Python", "Java", "JavaScript"] },
      { group: "Web Development",        mono: "WW",  items: ["HTML5", "CSS3", "JavaScript ES6+", "AngularJS", "Responsive Design"] },
      { group: "Database",               mono: "DB",  items: ["SQL", "MySQL", "Supabase (PostgreSQL)"] },
      { group: "Tools",                  mono: "⌘",   items: ["Git & GitHub", "VS Code", "Linux", "Raspberry Pi"] },
      { group: "Data & Emerging Tech",   mono: "AI",  items: ["Data Visualisation", "Machine Learning basics", "Embedded Systems", "IoT"] },
      { group: "Problem Solving",        mono: "∑",   items: ["Data Structures", "Algorithms", "Logical Thinking", "Debugging"] },
      { group: "Creative Skills",        mono: "✦",   items: ["Video Editing", "Graphic Design", "Presentation Design", "UI Sense"] }
    ],

    projects: [
      { title: "Veridoc AI", summary: "An AI-powered solution built for the Smart India Hackathon (SIH) as a team, designed and shipped under hackathon deadlines.", tags: ["AI", "SIH Hackathon", "Team Project"], github: "", demo: "" },
      { title: "Personal Portfolio", featured: true, summary: "This site: a Supabase-powered, single-page portfolio with a hidden admin dashboard for managing certificates.", tags: ["HTML5", "CSS3", "AngularJS", "Supabase"], github: "", demo: "" },
      { title: "Mindscape", summary: "An original game I designed around human emotions, exploring how feelings shape choices and gameplay.", tags: ["Game Design", "Emotions", "Original Project"], github: "", demo: "" },
      { title: "Vehicle Management System", summary: "A team project I contributed to: a system for managing vehicle records and day-to-day operations.", tags: ["Team Project", "Database", "Contribution"], github: "", demo: "" },
      { title: "More coming soon", placeholder: true, summary: "Upcoming academic and personal projects will be added here as I build them.", tags: ["In progress"], github: "", demo: "" }
    ],

    achievements: [
      { year: "2026", title: "Smart India Hackathon project", text: "Built Veridoc AI with a team for the SIH hackathon." },
      { year: "2026", title: "Creative + technical balance", text: "Combined video, graphic and presentation design with engineering work." },
      { year: "2025", title: "Started B.E. Computer Engineering", text: "Began the journey with a focus on programming, web and emerging technologies." }
    ]
  }
};
