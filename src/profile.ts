export interface Certification {
  title: string;
  issuer: string;
  date?: string;
  image?: string;
}

export const personalInfo = {
  name: "Shaik Zahid Hussain",
  title: "Python Backend Developer",
  email: "shaikzahidhussain6@gmail.com",
  location: "India",
  availability: "Open to Python backend and software development roles",
  linkedin: "https://www.linkedin.com/in/shaik-zahid-hussain/",
  github: "https://github.com/Shaik-Zahid-Hussain",
  instagram: "https://www.instagram.com/zahid_shaik_56?igsh=N2hhOHQ0dHE2YnFi",
};

export const certifications: Certification[] = [
  {
    title: "Cloud Computing Certification",
    issuer: "NPTEL / Swayam",
    image: "/Certificates/Cloud computing-1.png",
  },
  {
    title: "Python Development Certification",
    issuer: "Sri Vency Technologies",
    image: "/Certificates/Full Stack Python Devlopment Completion Certficate.jpg",
  },
  {
    title: "Python Programming Intern",
    issuer: "Motion Cut",
    image: "/Certificates/Python Intern at Motion Cut.jpg",
  },
  {
    title: "Web Development Intern",
    issuer: "Renu Sharma Foundation",
    image: "/Certificates/Renu Sharma Completion Cerficate.jpg",
  },
  {
    title: "Python Programming Internship",
    issuer: "Bharat Intern",
    image: "/Certificates/bharat intern.jpeg",
  },
  {
    title: "Java Programming Intern",
    issuer: "CodSoft",
    image: "/Certificates/codsoft intern.jpeg",
  },
  {
    title: "Oracle Certified Professional",
    issuer: "Oracle",
    image: "/Certificates/Oracle Certifiedprofessional.jpg",
  },
  {
    title: "Oracle GenAI Job Simulation",
    issuer: "Oracle / Forage",
    image: "/Certificates/06.png",
  },
  {
    title: "Quantitative Research Job Simulation",
    issuer: "JP Morgan Chase",
    image: "/Certificates/jp morgon .png",
  },
  {
    title: "GenAI Job Simulation",
    issuer: "BCGX / Forage",
    image: "/Certificates/bcgx.png",
  },
];
export const projects = [
  {
    title: "Document search API",
    repo: "High-Throughput-Async-RAG-Pipeline",
    stack: "Python · FastAPI · PostgreSQL / pgvector · Redis"
  },
  {
    title: "API rate limiter",
    repo: "Token-Bucket-Rate-Limiter-Service",
    description: "I used a Redis script to check and update request counts in one step, so simultaneous requests can’t spend the same token.",
    stack: "Python · FastAPI · Redis · PostgreSQL",
    detail: "The token bucket policy allows short bursts as tokens refill. The sliding window policy counts recent requests over a moving time interval."
  },
  {
    title: "E-commerce ETL pipeline",
    repo: "ecommerce-medallion-etl-databricks",
    description: "I built a three-stage pipeline in Databricks that cleans Brazilian e-commerce records and prepares sales metrics for a dashboard.",
    stack: "PySpark · Databricks · Delta Lake",
    detail: "The Bronze layer loads the Olist dataset. Silver cleans the records, and Gold prepares aggregates for the Databricks dashboard."
  }
];

export const internships = [
  ["Weintern", "Data Engineering Intern", "3 months", "Practiced SQL and PySpark in Databricks to transform data in basic ETL workflows."],
  ["Renu Sharma Foundation", "Web Development Intern", "Feb – May 2025", "Worked on web pages using HTML, CSS and JavaScript."],
  ["MotionCut", "Python Programming Intern", "Sep – Oct 2023", "Completed Python programming assignments and practiced debugging."]
];
