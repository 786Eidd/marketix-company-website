"use client";

import ServicePageTemplate, { ServicePageData } from "@/components/ServicePageTemplate";
import { FaPython, FaRobot, FaDatabase, FaCog, FaCloud, FaStream, FaCodeBranch, FaFlask } from "react-icons/fa";

const data: ServicePageData = {
  slug: "python-development",
  icon: <FaPython />,
  category: "Development",
  title: "Python Development",
  tagline: "Powerful Backends & Automation",
  heroDesc:
    "We build custom Python solutions that automate your workflows, process your data, and power your backend systems — saving you time and unlocking capabilities your business did not have before.",
  overview:
    "Python is one of the most versatile and powerful programming languages in the world — and we know how to use it. From automating repetitive business tasks and scraping data from the web, to building REST APIs, data pipelines, and AI-powered tools, our Python developers deliver clean, well-documented code that solves real problems. Every project is built with scalability and maintainability in mind.",
  benefits: [
    "Automation that eliminates hours of manual, repetitive work",
    "Clean, well-documented code you can maintain and extend",
    "Fast development cycles with rapid prototyping",
    "Scalable solutions that grow with your data and users",
    "Integration with any API, database, or third-party service",
    "Full source code ownership with no vendor lock-in",
  ],
  features: [
    { icon: <FaCog size={16} />, title: "Automation Scripts", desc: "Custom scripts that automate data entry, file processing, reporting, notifications, and any repetitive task." },
    { icon: <FaRobot size={16} />, title: "Web Scraping & Bots", desc: "Intelligent scrapers and bots using Scrapy, Playwright, and Selenium to extract data from any website." },
    { icon: <FaDatabase size={16} />, title: "Data Pipelines", desc: "ETL pipelines, data cleaning workflows, and processing systems that turn raw data into actionable insights." },
    { icon: <FaCloud size={16} />, title: "REST API Development", desc: "Fast, secure REST APIs built with FastAPI or Django REST Framework, fully documented and production-ready." },
    { icon: <FaStream size={16} />, title: "Backend Systems", desc: "Scalable Django and FastAPI backends with authentication, database design, and cloud deployment." },
    { icon: <FaFlask size={16} />, title: "Scripting & Tooling", desc: "Command-line tools, internal dashboards, and utilities that supercharge your team's productivity." },
  ],
  process: [
    { step: "01", title: "Problem Definition", desc: "We start by understanding exactly what you want to automate or build, mapping inputs, outputs, and edge cases." },
    { step: "02", title: "Architecture & Approach", desc: "We design the technical solution, select the right libraries, and define the project structure before coding." },
    { step: "03", title: "Build & Test", desc: "We develop in structured sprints with comprehensive unit tests, error handling, and code reviews at every stage." },
    { step: "04", title: "Deploy & Document", desc: "We deploy your solution, write thorough documentation, and provide a handover session so your team is fully equipped." },
  ],
  faqs: [
    { q: "What Python frameworks do you specialize in?", a: "We work extensively with FastAPI, Django, Flask, Scrapy, Pandas, Celery, and most popular Python libraries." },
    { q: "Can you integrate with our existing systems?", a: "Yes. We are experienced in connecting Python solutions with databases, ERPs, CRMs, and third-party APIs." },
    { q: "Do you write tests for your code?", a: "Always. We follow test-driven development practices with pytest, ensuring your code is reliable and maintainable." },
    { q: "Can you automate tasks on cloud platforms like AWS?", a: "Yes — we build Python-based Lambda functions, scheduled jobs, and serverless automation on AWS, GCP, and Azure." },
  ],
  relatedLinks: [
    { title: "AI Automation", href: "/services/ai-automation" },
    { title: "Web Development", href: "/services/web-development" },
    { title: "GHL / Go High Level", href: "/services/go-high-level" },
    { title: "Bookkeeping & Accounting", href: "/services/bookkeeping-accounting" },
  ],
};

export default function PythonDevelopmentPage() {
  return <ServicePageTemplate data={data} />;
}