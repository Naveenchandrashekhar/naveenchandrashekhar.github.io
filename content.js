/*
  Edit this file to update your portfolio entries and contact links.
  Leave linkedinUrl or email blank until you have the exact public URL/address.
*/
window.PORTFOLIO = {
  profile: {
    name: "Naveen C",
    linkedinUrl: "https://www.linkedin.com/in/naveenc-acharya",
    email: "naveen.chandrashekhar1997@gmail.com"
  },

  entries: [
    {
      id: "pepsico-vsm",
      category: "Work",
      status: "Current role",
      title: "Value Stream Monitoring",
      meta: "TCS / PEPSICO · Business Analysis",
      description: [
        "Working on Value Stream Monitoring (VSM) for PepsiCo, connecting business transactions with application and infrastructure monitoring to improve visibility into critical supply chain processes.",
        "My focus areas include business process understanding, KPI identification, stakeholder alignment and cross-application dependencies."
      ],
      tags: ["Business analysis", "Value stream monitoring", "KPIs", "Stakeholders","Unified Observability","Enterprise Technology"],
      details: [
        "The initiative brings together Value Stream Mapping and Unified Observability to connect business activity with underlying IT telemetry. The objective is to gain better visibility into business impact, identify anomalies proactively and support faster issue investigation.",
        "My role as a Business Analyst involves understanding business processes, identifying relevant milestones and indicators, and working with stakeholders across applications to establish a common understanding of how the process operates.",
        "A key part of the work is aligning different stakeholder perspectives, clarifying transaction definitions and dependencies, and helping establish how monitoring alerts are consumed and escalated.",
        "This experience has strengthened my understanding of how business processes, people and technology come together in large enterprise environments."
      ]
    },

    {
      id: "automation-benefits",
      category: "Work",
      title: "Benefits tracking for an automation program",
      meta: "TCS · AIOps / automation program",
      description: "Worked with stakeholders to define benefit-tracking KPIs and develop a structured reporting template to monitor and communicate the value delivered through automation initiatives.",
      tags: ["Benefits realization", "KPIs", "Stakeholder communication"],
      details: [
        "The work focused on creating a consistent way to describe, capture and communicate the benefits associated with automation initiatives.",
        "The template was intended to help stakeholders review benefits using a common structure."
      ]
    },
       {
      id: "olist-analysis",
      category: "Project",
      status: "In progress",
      title: "E-commerce Business Performance & Customer Analytics",
      meta: "Business Analytics · Olist Dataset · MySQL · Power BI",
      description: [
        "An end-to-end business analytics case study using the Olist Brazilian e-commerce dataset. The project translates business requirements into analytical questions and explores sales, product performance, customer behaviour, merchant performance and delivery experience.",
        "The work covers business understanding, KPI definition, data modelling, data quality assessment and SQL-based analysis, with Power BI reporting and final recommendations in progress."
      ],
      tags: [
        "Business Analysis",
        "MySQL",
        "SQL",
        "Data Modelling",
        "Data Quality",
        "Power BI"
      ],
      details: [
        "Business Understanding: Defined the project scope, objectives, KPIs and 12 business questions across sales and products, customer behaviour, geography, merchant performance, payments and customer experience.",
        "Business Process: Mapped the e-commerce order lifecycle to understand how an order moves from purchase through fulfilment and delivery.",
        "Data Modelling: Designed a relational data model across nine tables and documented the entity relationships through an ER diagram.",
        "Data Quality: Performed data profiling and validation, examining missing relationships, duplicate or inconsistent records and limitations in the source dataset.",
        "SQL Analysis: Completed 12 business questions using MySQL, applying joins, CTEs, aggregations, subqueries and window functions to investigate business performance.",
        "One example explored how product categories rank by sales value compared with order volume. Watches & Gifts ranked second in sales value but seventh in order volume, contributing 8.83% of sales value from 5.71% of orders. Its higher average order value helps explain the difference.",
        "The analysis uses delivered orders from January 2017 to August 2018. Sales value represents merchandise item value, not Olist's revenue or profit.",
        "The project uses a public dataset and simulated stakeholder requirements; the findings should be interpreted within the dataset's scope and limitations.",
        "Next steps: Develop the Power BI dashboard and consolidate the findings into business insights and recommendations."
      ],
      links: [
        {
          label: "GitHub Repository",
          url: "https://github.com/Naveenchandrashekhar/olist-ecommerce-business-analytics"
        },
        {
          label: "Business Case Study (PDF)",
          url: "https://github.com/Naveenchandrashekhar/olist-ecommerce-business-analytics/blob/main/01_Business_Understanding/Olist_Business_Case_Study.pdf"
        },
        {
          label: "Database Schema & ER Diagram (PDF)",
          url: "https://github.com/Naveenchandrashekhar/olist-ecommerce-business-analytics/blob/main/02_Data_Modeling/Olist_Database_Schema.pdf"
        },
        {
          label: "SQL Analysis (PDF)",
          url: "https://github.com/Naveenchandrashekhar/olist-ecommerce-business-analytics/blob/main/03_SQL_Analysis/Olist_Business_Questions.pdf"
        }
      ]
    },
    
    
    {
      id: "the-phoenix-project",
      category: "Book",
      title: "The Phoenix Project",
      meta: "Gene Kim · Kevin Behr · George Spafford",
      description: [
        "The Phoenix Project explores how an IT organisation can move away from constant firefighting and build a more efficient, predictable way of working.",
        "What stood out to me most was the idea that improving a process is not about making every team work faster. It is about understanding how work flows through the system and addressing the constraints that limit the entire process."
      ],
      tags: [
        "DevOps",
        "Theory of Constraints",
        "Process Improvement",
        "IT Operations",
        "Continuous Learning"
      ],
      details: [
        "The story follows Bill Palmer, who takes charge of IT Operations at Parts Unlimited while the organisation struggles with operational issues and a delayed, business-critical project called Phoenix. As he navigates these challenges, he begins to recognise how much IT operations have in common with manufacturing. Both depend on the flow of work, effective coordination, and the ability to identify and resolve bottlenecks.",
        "One of my key takeaways was the importance of operational discipline. Knowledge articles help preserve and transfer knowledge instead of repeatedly depending on a few critical resources. Managing service requests helps teams understand and control their workload, while categorising change requests allows routine changes to move forward without unnecessary effort. The idea of documenting changes through job cards also reminded me of the discipline followed in manufacturing operations.",
        "The book introduces the Three Ways: Flow, Feedback and Continual Learning. These principles emphasise improving the flow of work through smaller batches, ensuring defects are not passed downstream, creating fast feedback loops, and building a culture of continuous learning.",
        "However, the concept that made the strongest impression on me was the Theory of Constraints. Improving activities around a bottleneck does not necessarily improve the performance of the overall system. The focus should be on identifying the constraint, making the best possible use of it, aligning other activities around it, increasing its capacity, and then identifying the next constraint. It is a useful way to think about prioritisation and process improvement.",
        "I also came across concepts such as the 4Ms — Man, Machine, Method and Measurement — and Takt Time, which connects the pace of operations with customer demand.",
        "My biggest takeaway: Optimising individual teams does not automatically optimise the organisation. Real improvement comes from understanding the system as a whole, identifying what limits it, and improving the flow of work."
      ]
    },
  
    {
      id: "beyond-ticket-metrics",
      category: "Work",
      title: "Beyond Ticket Metrics: Understanding IT Service Performance",
      meta: "Application Management Services · Service Performance",
    
      description: [
        "Reviewed and consolidated Critical Service Levels (CSLs) and Key Performance Indicators (KPIs) for an enterprise Application Management Services engagement.",
        "The exercise involved bringing service measures, definitions, calculation methods, target expectations and recommended practices into a structured reference for easier understanding and access."
      ],
    
      tags: [
        "Business Analysis",
        "IT Service Management",
        "Service Performance",
        "Application Management Services"
      ],
    
      details: [
        "This exercise gave me an opportunity to understand how enterprise AMS engagements define and evaluate service-provider performance.",
        "Beyond traditional measures such as incident response and resolution times, the framework covers several dimensions of service delivery, including quality, application availability, security and resilience, automation and innovation, compliance, governance and customer satisfaction.",
        "What I found particularly interesting was the broader perspective on service performance. The focus is not limited to how many tickets a team closes or how quickly it responds, but also includes the effectiveness of resolutions, prevention of recurring issues, service reliability and continuous improvement.",
        "My involvement was focused on reviewing and structuring the reference material, rather than tracking or evaluating actual service performance.",
        "It helped me understand how contractual service commitments translate into measurable expectations for IT service delivery."
      ]
    },    
  {
    id: "business-benefit-realization-management",
    category: "Work",
    title: "From IT Activities to Business Value: A BRM Framework",
    meta: "Business Analysis · Application Management Services",
  
    description: [
      "Developed a proposed Business Benefit Realization Management (BRM) framework for an enterprise Application Management Services engagement, focusing on how service delivery activities can be connected to measurable business benefits.",
      "The framework brought together benefit identification, delivery enablers, performance indicators, ownership, benefit tracking and governance into a structured approach for leadership review."
    ],
  
    tags: [
      "Business Analysis",
      "Benefit Realization Management",
      "IT Service Management",
      "Value Measurement"
    ],
  
    details: [
      "The exercise began with a fundamental question: beyond the tickets resolved, changes delivered and incidents prevented, what measurable value does the customer actually receive from the service?",
      "The proposed approach starts by identifying project objectives and the benefits expected from the engagement, such as cost savings, improved service reliability and operational efficiency. It then connects these benefits to the delivery enablers that can help achieve them, including shift-left initiatives, automation, self-healing and triaging, problem and change management, proactive monitoring and observability.",
      "For each benefit and its associated enablers, I structured the use of leading and lagging indicators. Leading indicators help assess whether activities are progressing in the intended direction, while lagging indicators measure the outcomes achieved. Together, they form a benefit map connecting activities to their intended business value.",
      "The framework also proposed clear benefit and enabler ownership, defined review and reporting frequencies, and a benefit dashboard to capture metrics, calculation methods, baselines, targets, current status and trends. Benefit profiles would provide additional context such as data sources, measurement frequency and dependencies, supported by an appropriate governance and review cadence.",
      "I developed this approach into a BRM implementation document and shared it with leadership for consideration. The framework was a proposal; its implementation and actual benefit measurement were not part of this exercise.",
      "My biggest takeaway was that successful IT service delivery should not be measured only by the volume of work completed. It should also be understood through the outcomes that work creates and the business value those outcomes deliver."
    ]
  }
  ]
};
