/* =====================================================================
   YOUR CONTENT LIVES HERE. Change the words between the quote marks,
   save the file, and refresh the browser. You never need to touch
   index.html, style.css or script.js to update your details.
   Empty "" values are skipped automatically.
   ===================================================================== */
window.PROFILE = {
  /* Opening introduction. "photo" is shown on screen, "lines" are spoken and shown as captions.
     To use your own recorded video later, put it in the media folder and write its path in "video", for example "media/intro.mp4". */
  intro: {
    photo: "media/manikanta.jpg",
    video: "",
    lines: [
      "Let me introduce myself!",
      "My name is Manikanta. I am currently pursuing my 3rd year of B.Tech in Computer Science and Engineering (Data Science) at Dhanekula Institute of Engineering and Technology.",
      "I have a strong interest in Artificial Intelligence, Data Science, and emerging technologies. I have basic knowledge of Python, SQL, and web development, and I am continuously improving my technical skills through hands-on projects and practical learning.",
      "I am a quick learner, a team player, and always willing to learn new things.",
      "My goal is to build a career in the field of Artificial Intelligence and Data Science.",
      "Thank you for giving me this opportunity."
    ]
  },
  profile: {
    name: "Manikanta Balaga",
    initials: "MB",
    headline: "AI Engineering Trainee and Data Science student",
    roles: ["Full-Stack Developer", "Data Science Student", "AI Engineering Trainee"],
    tagline: "Build. Ship. Learn.",
    lede: "I build full-stack products and machine-learning tools. Two are shipped: a paper-trading platform for new investors and a detector for fake job listings.",
    location: "Vijayawada, Andhra Pradesh, India",
    email: "manibalaga18@gmail.com",
    languages: ["English", "Telugu"]
  },
  about: [
    "I'm a third-year B.Tech student in Computer Science and Engineering (Data Science) at DIET Vijayawada, and an AI Engineering Trainee at Calibo AI Academy.",
    "I'm a full-stack developer who likes building intelligent, user-centric AI applications. I don't just learn tools, I build with them: my paper-trading platform and my fake-job detector are both shipped."
  ],
  strengths: ["Quick learner", "Problem solving", "Positive mindset"],
  links: {
    linkedin: "https://www.linkedin.com/in/balagamanikanta18",
    github: "https://github.com/manikantakarthik30-blip",
    resume: "https://drive.google.com/file/d/1xQhuC7uGmMrQMXEjrR94LyHOQ8ofHMl2/view?usp=sharing"
  },
  profiles: [
    { name: "LinkedIn", handle: "balagamanikanta18", url: "https://www.linkedin.com/in/balagamanikanta18" },
    { name: "GitHub", handle: "manikantakarthik30-blip", url: "https://github.com/manikantakarthik30-blip" }
  ],
  projects: [
    {
      id: "nishira-trade",
      name: "NISHIRA.TRADE",
      category: "Full-stack platform",
      period: "Jul 2026 to Aug 2026",
      status: "Shipped",
      tagline: "A paper-trading platform where first-time investors in India practise with real market data and virtual money.",
      problem: "First-time retail investors in India need a risk-free way to practise trading with real market data.",
      role: "Solo project. Designed and shipped end to end.",
      features: [
        "Gemini AI trading assistant",
        "Trilingual learning hub in English, Hindi and Telugu",
        "TradingView charts with real-time market data",
        "Virtual portfolio management with Excel export",
        "Secure authentication through Resend SMTP",
        "Custom Supabase triggers for virtual balance logic"
      ],
      tech: ["React.js", "Supabase (PostgreSQL)", "Finnhub API", "Alpha Vantage API", "TradingView", "Gemini API"],
      links: { live: "https://nishiratrade.lovable.app/", github: "https://github.com/manikantakarthik30-blip/nishiratrade" }
    },
    {
      id: "fake-job-detector",
      name: "Fake Job and Internship Detector",
      category: "Machine learning",
      period: "Apr 2026",
      status: "Live on Streamlit Cloud",
      tagline: "An ML tool that flags fraudulent job and internship listings to protect job seekers.",
      problem: "Job seekers need a way to tell fraudulent listings from genuine ones.",
      role: "",
      features: [
        "Compares Random Forest, XGBoost, Logistic Regression and Gradient Boosting",
        "Real-time prediction in a Streamlit interface",
        "Deployed publicly on Streamlit Cloud"
      ],
      tech: ["Python", "scikit-learn", "XGBoost", "Streamlit"],
      links: { live: "https://fake-job-detector-tstqnyuhfxkifey86hjk4e.streamlit.app/", github: "https://github.com/manikantakarthik30-blip/fake-job-detector" }
    }
  ],
  /* Public repositories shown in the GitHub section (from your GitHub profile) */
  repos: [
    {
      name: "nishiratrade", lang: "TypeScript", url: "https://github.com/manikantakarthik30-blip/nishiratrade",
      text: "A paper trading platform with simulated real-time stock data, portfolio analytics, leaderboards and Supabase authentication."
    },
    {
      name: "fake-job-detector", lang: "Python", url: "https://github.com/manikantakarthik30-blip/fake-job-detector",
      text: "A prototype for detecting fake job postings."
    },
    {
      name: "job-grief-counselor", lang: "Python", url: "https://github.com/manikantakarthik30-blip/job-grief-counselor",
      text: "A career support system built on Google's Agent Development Kit that helps job seekers with job-loss grief and resume feedback."
    },
    {
      name: "smart-canal-intelligence-system", lang: "TypeScript", url: "https://github.com/manikantakarthik30-blip/smart-canal-intelligence-system",
      text: "An AI-assisted canal monitoring concept focused on waste detection and video analysis."
    },
  ],
  experience: [
    {
      role: "AI Engineering Trainee", company: "Calibo AI Academy", start: "Aug 2026", end: "Present", mode: "Hybrid, Vijayawada",
      points: ["Working on applied AI concepts through hands-on practice, focused on building real solutions rather than only consuming content."]
    },
    {
      role: "Data Science Intern", company: "Datavalley Inc", start: "May 2026", end: "Jun 2026", mode: "Remote",
      points: [
        "Worked on real datasets: data analysis, model building and drawing insights from structured data.",
        "Built a fraud detection system for fake job and internship listings, comparing four machine-learning models to maximise accuracy."
      ]
    }
  ],
  education: [
    { school: "Dhanekula Institute of Engineering and Technology", degree: "B.Tech, Computer Science and Engineering (Data Science)", start: "Jul 2024", end: "Jul 2028", grade: "CGPA 8.3 / 10" },
    { school: "P.B. Siddhartha Junior College of Arts and Science", degree: "Intermediate, MPC stream", start: "Jul 2022", end: "Mar 2024", grade: "80.4%" }
  ],
  achievements: [
    "Coordinated registrations, volunteers and scheduling for Dhanush 2K26, a national-level techno-cultural symposium with 500+ participants over two days.",
    "Managed Data Science department enrollments for Idea Hub 2026, an ideathon organised by the DIET EDC-Cell.",
    "Won the Manthan Mini Hackthon Conducted by Calibo AI Academy"
  ],
  skills: [
    { group: "Languages", items: ["Python", "C", "JavaScript", "HTML", "CSS"] },
    { group: "AI and ML", items: ["Machine Learning", "Data Science", "Exploratory Data Analysis", "Prompt Engineering", "Gemini API", "GitHub Copilot", "Local LLMs"] },
    { group: "Web and data", items: ["React.js", "FastAPI", "Streamlit", "PostgreSQL", "Supabase", "UI/UX design"] },
    { group: "Tools", items: ["Git", "GitHub"] }
  ],
  certifications: [
    {
      title: "Microsoft AI Skills Fest 2026", issuer: "Microsoft", date: "Jun 2026", credentialId: "8cede0f2-0fbe-48fb-b3b6-a6bcfd235e99",
      url: "https://www.credly.com/badges/8cede0f2-0fbe-48fb-b3b6-a6bcfd235e99/linked_in_profile"
    },
    { title: "Data Science with AI (ML and DL) Internship", issuer: "Datavalley Inc", date: "Jun 2026", credentialId: "DV-874278f2", url: "" },
    { title: "TCS iON Career Edge: Young Professional", issuer: "TCS iON", date: "Jan 2026", credentialId: "240640-29336707-1016", url: "" }
  ],
  courses: [
    "Kaggle x Google 5-Day AI Agents Intensive (vibe coding course)",
    "Getting Started with Deep Learning",
    "AI Tools and ChatGPT workshop"
  ],
  history: [
    { date: "Dec 2026", text: "Rebuilt with plain HTML, CSS and JavaScript. GitHub profile added." },
    { date: "Oct 2026", text: "Portfolio created from resume and LinkedIn." },
    { date: "Oct 2026", text: "CGPA set to 8.3 (resume listed 8.16)." },
    { date: "Oct 2026", text: "Graduation date set to Jul 2028 (resume listed May 2028)." }
  ]
};
