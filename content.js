// THIS IS THE ONLY FILE YOU EDIT TO UPDATE YOUR SITE.
// To add something: copy one block inside "entries", paste it at the top, change the text.
// Keep the commas and quotes exactly as they are.

const SITE = {
  profile: {
    name: "Naveen C",
    tagline: "Business Analyst. I connect business problems to technology.",
    about: "I started in mechanical engineering, did an MBA in Finance & Business Analytics, worked in banking, and now work as a Business Analyst at TCS. This site is where I share my work, projects, books and thinking.",
    links: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/naveenc-acharya" },
      { label: "GitHub", url: "https://github.com/your-username" }
    ]
  },

  // Add a new type here if you need one (it becomes a filter button).
  types: ["Work", "Project", "Book", "Thought", "Learning"],

  entries: [
    {
      type: "Work",
      title: "Making critical supply chain processes visible",
      meta: "TCS · PepsiCo · Business Analyst",
      status: "Current role",
      body: "I work on value stream monitoring for a global supply chain: giving business and support teams a clear view of whether key business transactions are flowing as expected. My part is the business side: working with stakeholders on what matters, agreeing the KPIs, and helping teams adopt it.",
      tags: ["Business analysis", "KPIs", "Stakeholders"]
    },
    {
      type: "Work",
      title: "Benefits tracking for an automation program",
      meta: "TCS · AIOps / automation program",
      status: "",
      body: "Helped define KPIs and created a template so stakeholders can understand and track the benefits of the program.",
      tags: ["BRM", "KPIs", "Stakeholder communication"]
    },
    {
      type: "Project",
      title: "E-commerce Sales & Customer Analysis",
      meta: "End-to-end SQL project · Olist dataset · MySQL",
      status: "In progress",
      body: "A real-world BA engagement, from business case to recommendations. Done so far: business case, 12 KPIs, ER diagram, data profiling, database build and the sales and product analysis. Next: customer behaviour, business report and a Power BI dashboard.",
      tags: ["MySQL", "KPI design", "Data modelling"],
      links: [] // e.g. [{ label: "View on GitHub", url: "https://github.com/..." }]
    },
    {
      type: "Book",
      title: "Benefits Realization Management (replace with the book title)",
      meta: "Book",
      status: "",
      body: "Add your key takeaways here, and where you applied them at work.",
      tags: ["BRM"]
    }
  ]
};
