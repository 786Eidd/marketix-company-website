"use client";

import ServicePageTemplate, { ServicePageData } from "@/components/ServicePageTemplate";
import { FaCalculator, FaFileInvoiceDollar, FaChartPie, FaMoneyCheckAlt, FaBalanceScale, FaReceipt, FaRegCalendarAlt, FaUserTie } from "react-icons/fa";

const data: ServicePageData = {
  slug: "bookkeeping-accounting",
  icon: <FaCalculator />,
  category: "Operations",
  title: "Bookkeeping & Accounting",
  tagline: "Clean Books, Clear Mind",
  heroDesc:
    "We keep your finances organized, accurate, and tax-ready — so you can focus on running your business instead of drowning in spreadsheets and receipts.",
  overview:
    "Accurate financial records are the backbone of a healthy business. Our bookkeeping and accounting service gives you a clear, real-time picture of your financial position — with clean books, reconciled accounts, timely reports, and tax-ready records. Whether you are a solo entrepreneur or a growing company, we handle the numbers so you can make smarter business decisions with confidence.",
  benefits: [
    "Always know exactly where your money is going",
    "Tax-ready financials that eliminate year-end stress",
    "Timely monthly reports to inform business decisions",
    "Reduced risk of costly accounting errors and penalties",
    "Clear cash flow visibility for confident planning",
    "Dedicated bookkeeper who understands your business",
  ],
  features: [
    { icon: <FaReceipt size={16} />, title: "Monthly Bookkeeping", desc: "Regular reconciliation of all accounts, categorization of transactions, and clean monthly close processes." },
    { icon: <FaChartPie size={16} />, title: "Financial Reporting", desc: "Profit and loss statements, balance sheets, and cash flow reports delivered on a clear monthly schedule." },
    { icon: <FaFileInvoiceDollar size={16} />, title: "Tax Preparation", desc: "Year-end financial compilation and tax-ready reports coordinated with your accountant or CPA." },
    { icon: <FaMoneyCheckAlt size={16} />, title: "Payroll Management", desc: "Accurate payroll processing, payslip generation, and payroll tax compliance for your team." },
    { icon: <FaBalanceScale size={16} />, title: "Accounts Payable/Receivable", desc: "Invoice tracking, vendor payments, and collections management to keep your cash flow healthy." },
    { icon: <FaRegCalendarAlt size={16} />, title: "Budget & Forecasting", desc: "Monthly budget tracking and forward-looking financial forecasts to guide strategic decisions." },
  ],
  process: [
    { step: "01", title: "Financial Onboarding", desc: "We review your existing records, set up your accounting software (QuickBooks / Xero), and establish clean systems." },
    { step: "02", title: "Catch-Up Bookkeeping", desc: "We reconcile and clean up any backlog in your books so we start from a solid, accurate foundation." },
    { step: "03", title: "Ongoing Monthly Work", desc: "Every month we reconcile accounts, categorize transactions, and deliver your financial reports by a set date." },
    { step: "04", title: "Review & Advisory", desc: "Monthly check-ins to walk through your reports, answer questions, and flag any financial issues early." },
  ],
  faqs: [
    { q: "What accounting software do you use?", a: "We primarily work with QuickBooks Online and Xero, but can adapt to Wave, FreshBooks, or your existing system." },
    { q: "Do you handle tax filing?", a: "We prepare and organize all financial records for tax season. For actual tax filing, we coordinate with your CPA or can recommend trusted partners." },
    { q: "I am behind on my books — can you catch up?", a: "Yes. Catch-up bookkeeping is one of our specialties. We will get your books fully reconciled and current no matter how far behind you are." },
    { q: "Is my financial data kept confidential?", a: "Absolutely. We operate under strict confidentiality agreements and use bank-level secure platforms for all financial data." },
  ],
  relatedLinks: [
    { title: "AI Automation", href: "/services/ai-automation" },
    { title: "Python Development", href: "/services/python-development" },
    { title: "GHL / Go High Level", href: "/services/go-high-level" },
    { title: "Digital Marketing", href: "/services/digital-marketing" },
  ],
};

export default function BookkeepingAccountingPage() {
  return <ServicePageTemplate data={data} />;
}