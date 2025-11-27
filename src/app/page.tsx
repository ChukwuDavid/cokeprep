"use client";

import React, { useState, useEffect, useMemo } from "react";
import "./globals.css";
import {
  CheckCircle,
  BookOpen,
  Brain,
  Users,
  Award,
  RefreshCw,
  Play,
  Pause,
  ArrowLeft,
  Star,
  LucideIcon,
  TrendingUp,
} from "lucide-react";

// --- TYPES & INTERFACES ---

type CategoryType =
  | "Business Math"
  | "Data Analysis"
  | "Verbal"
  | "Logic"
  | "Management"
  | "Brain Teasers/Game";
type ModuleId = "mod1" | "mod2" | "mod3";

interface Question {
  id: string;
  category: CategoryType;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

interface InterviewQuestion {
  id: number;
  trait: string;
  prompt: string;
  tip: string;
}

interface CaseStudy {
  id: number;
  title: string;
  domain: string;
  context: string;
  complication: string;
  task: string;
  modelAnswer: string;
}

interface SectionData {
  id: number;
  title: string;
  theme: string;
  mod2: InterviewQuestion[];
  mod3: CaseStudy;
}

interface ModuleCardProps {
  icon: LucideIcon;
  title: string;
  desc: string;
  active: boolean;
  onClick: () => void;
}

// --- MODULE 1: 100 UNIQUE QUESTIONS (10 PER SECTION) ---

const MODULE1_CONTENT: Record<number, Question[]> = {
  1: [
    // Foundation & Strategy
    {
      id: "s1-1",
      category: "Business Math",
      question:
        "A brand has $50M revenue. It grows 10% in Year 1 and 20% in Year 2. What is the absolute revenue increase in Year 2 specifically?",
      options: ["$10M", "$11M", "$15M", "$16M"],
      correct: 1,
      explanation:
        "Y1 = 50 * 1.1 = 55. Y2 = 55 * 1.2 = 66. Increase in Y2 = 66 - 55 = 11.",
    },
    {
      id: "s1-2",
      category: "Verbal",
      question: "Which word implies 'a temporary pause in activity'?",
      options: ["Hiatus", "Nexus", "Impetus", "Genesis"],
      correct: 0,
      explanation: "Hiatus means a pause or gap.",
    },
    {
      id: "s1-3",
      category: "Logic",
      question:
        "If All Leaders are Visionary, and Some Visionaries are Risk-Takers, it follows that:",
      options: [
        "All Leaders are Risk-Takers",
        "Some Leaders might be Risk-Takers",
        "No Leaders are Risk-Takers",
        "All Risk-Takers are Leaders",
      ],
      correct: 1,
      explanation: "Logic overlap allows possibility, not certainty.",
    },
    {
      id: "s1-4",
      category: "Management",
      question: "What is the 'Pareto Principle' in sales?",
      options: [
        "Sell to everyone",
        "80% of sales come from 20% of clients",
        "Always discount 20%",
        "Growth is linear",
      ],
      correct: 1,
      explanation: "The 80/20 rule.",
    },
    {
      id: "s1-5",
      category: "Business Math",
      question: "Gross Margin is 40%. COGS is $60. What is the Selling Price?",
      options: ["$84", "$100", "$90", "$120"],
      correct: 1,
      explanation:
        "Price = Cost / (1 - Margin). 60 / (1 - 0.40) = 60 / 0.6 = 100.",
    },
    {
      id: "s1-6",
      category: "Data Analysis",
      question:
        "Market Share: Us 30%, Comp A 50%, Comp B 20%. If Comp A loses half their share to us, what is our new share?",
      options: ["55%", "80%", "45%", "60%"],
      correct: 0,
      explanation: "Comp A loses 25%. Us = 30 + 25 = 55%.",
    },
    {
      id: "s1-7",
      category: "Verbal",
      question: "Select the odd one out regarding corporate structure:",
      options: ["Subsidiary", "Affiliate", "Conglomerate", "Plaintiff"],
      correct: 3,
      explanation: "Plaintiff is a legal term, not a structure.",
    },
    {
      id: "s1-8",
      category: "Logic",
      question:
        "A is North of B. C is West of B. What is A's position relative to C?",
      options: ["South-East", "North-East", "North-West", "South-West"],
      correct: 1,
      explanation: "A is up, C is left. From C to A is North-East.",
    },
    {
      id: "s1-9",
      category: "Management",
      question: "SWOT Analysis: A new government tax on sugar is a:",
      options: ["Strength", "Weakness", "Opportunity", "Threat"],
      correct: 3,
      explanation: "External negative factor.",
    },
    {
      id: "s1-10",
      category: "Brain Teasers/Game",
      question: "Pattern: 100, 90, 95, 85, 90, ...?",
      options: ["80", "85", "75", "100"],
      correct: 0,
      explanation: "-10, +5 pattern. 90 - 10 = 80.",
    },
  ],
  2: [
    // Supply Chain
    {
      id: "s2-1",
      category: "Business Math",
      question:
        "A truck capacity is 1000 cases. We have 5200 cases. Truck rental is $500. Cost to ship all?",
      options: ["$2500", "$3000", "$2600", "$5200"],
      correct: 1,
      explanation: "Need 6 trucks (5 full, 1 partial). 6 * 500 = 3000.",
    },
    {
      id: "s2-2",
      category: "Data Analysis",
      question:
        "Production: Line A (100/hr), Line B (150/hr). If Line A runs 8hrs and Line B runs 4hrs, total output?",
      options: ["1400", "1200", "1000", "1600"],
      correct: 0,
      explanation: "(100*8) + (150*4) = 800 + 600 = 1400.",
    },
    {
      id: "s2-3",
      category: "Verbal",
      question: "Synonym for 'Bottleneck':",
      options: ["Vessel", "Constriction", "Expansion", "Foundation"],
      correct: 1,
      explanation: "A point of congestion.",
    },
    {
      id: "s2-4",
      category: "Logic",
      question:
        "FIFO means First-In-First-Out. If you stock milk on Monday, Wed, Friday. Which do you sell on Saturday?",
      options: ["Friday's", "Wednesday's", "Monday's", "Any"],
      correct: 2,
      explanation: "Oldest stock (Monday) goes first.",
    },
    {
      id: "s2-5",
      category: "Management",
      question: "Just-In-Time (JIT) inventory risks:",
      options: [
        "High storage costs",
        "Stockouts during supply shocks",
        "Spoilage",
        "Slow turnover",
      ],
      correct: 1,
      explanation: "Low inventory means zero buffer.",
    },
    {
      id: "s2-6",
      category: "Business Math",
      question:
        "Waste rate is 5%. We need 950 good units. How many must we produce (approx)?",
      options: ["1000", "995", "955", "900"],
      correct: 0,
      explanation: "1000 * 0.95 = 950.",
    },
    {
      id: "s2-7",
      category: "Verbal",
      question: "'Procurement' relates to:",
      options: ["Selling", "Hiring", "Acquiring goods", "Legal defense"],
      correct: 2,
      explanation: "Buying supplies.",
    },
    {
      id: "s2-8",
      category: "Logic",
      question:
        "If Route A is faster than B, but B is cheaper than A. We are late. Which route?",
      options: ["Route A", "Route B", "Neither", "Both"],
      correct: 0,
      explanation: "Priority is speed.",
    },
    {
      id: "s2-9",
      category: "Management",
      question: "What is 'Last Mile' delivery?",
      options: [
        "The final step to the consumer",
        "The longest part of the trip",
        "The return journey",
        "The factory load",
      ],
      correct: 0,
      explanation: "Logistics term.",
    },
    {
      id: "s2-10",
      category: "Brain Teasers/Game",
      question:
        "If 3 robots build 3 cars in 3 days. How long for 1 robot to build 1 car?",
      options: ["1 day", "3 days", "9 days", "6 days"],
      correct: 1,
      explanation: "Each robot takes 3 days per car.",
    },
  ],
  3: [
    // Commercial
    {
      id: "s3-1",
      category: "Business Math",
      question: "Elasticity is -1.5. If Price rises 10%, Volume drops...?",
      options: ["10%", "1.5%", "15%", "25%"],
      correct: 2,
      explanation: "10 * 1.5 = 15% drop.",
    },
    {
      id: "s3-2",
      category: "Data Analysis",
      question:
        "Promo A: Sales $10k, Cost $2k. Promo B: Sales $20k, Cost $15k. Which has better ROI?",
      options: ["Promo A", "Promo B", "Equal", "Cannot tell"],
      correct: 0,
      explanation: "A: 400% ROI (8/2). B: 33% ROI (5/15).",
    },
    {
      id: "s3-3",
      category: "Verbal",
      question: "What does 'Premiumization' mean?",
      options: [
        "Giving free gifts",
        "Moving customers to higher value items",
        "Increasing insurance premiums",
        "Cutting costs",
      ],
      correct: 1,
      explanation: "Driving value mix.",
    },
    {
      id: "s3-4",
      category: "Logic",
      question: "If Sales > Production, Inventory will...",
      options: ["Increase", "Decrease", "Stay Same", "Double"],
      correct: 1,
      explanation: "Depleting stock.",
    },
    {
      id: "s3-5",
      category: "Management",
      question: "A 'Loss Leader' is:",
      options: [
        "A failing manager",
        "Product sold at loss to drive traffic",
        "A lost shipment",
        "A bankrupt competitor",
      ],
      correct: 1,
      explanation: "Retail strategy.",
    },
    {
      id: "s3-6",
      category: "Business Math",
      question: "Buy 2 Get 1 Free is what % discount?",
      options: ["50%", "33.3%", "25%", "66%"],
      correct: 1,
      explanation: "Pay for 2, get 3. 1/3 free.",
    },
    {
      id: "s3-7",
      category: "Verbal",
      question: "Antonym for 'Lucrative':",
      options: ["Profitable", "Unprofitable", "Complex", "Simple"],
      correct: 1,
      explanation: "Lucrative means making money.",
    },
    {
      id: "s3-8",
      category: "Logic",
      question:
        "High Price usually lowers volume. Luxury goods sell more at high prices. Therefore:",
      options: [
        "Luxury goods violate standard demand curves",
        "Luxury goods are cheap",
        "Volume is irrelevant",
        "Prices don't matter",
      ],
      correct: 0,
      explanation: "Veblen goods.",
    },
    {
      id: "s3-9",
      category: "Management",
      question: "Channel conflict occurs when:",
      options: [
        "Direct sales undercut retail partners",
        "TV ads are too loud",
        "Employees fight",
        "Shipping is delayed",
      ],
      correct: 0,
      explanation: "RTM conflict.",
    },
    {
      id: "s3-10",
      category: "Brain Teasers/Game",
      question: "Complete: Jan, Mar, May, July, ...?",
      options: ["Aug", "Sep", "Oct", "Nov"],
      correct: 1,
      explanation: "Skipping one month.",
    },
  ],
  4: [
    // Strategy
    {
      id: "s4-1",
      category: "Business Math",
      question:
        "Acquisition cost $100M. Annual Synergy savings $25M. Years to break even?",
      options: ["2", "4", "5", "10"],
      correct: 1,
      explanation: "100 / 25 = 4.",
    },
    {
      id: "s4-2",
      category: "Data Analysis",
      question: "Market Growth 2%. Our Growth 5%. Conclusion?",
      options: [
        "We are losing share",
        "We are gaining share",
        "We are flat",
        "Market is crashing",
      ],
      correct: 1,
      explanation: "Growing faster than market = share gain.",
    },
    {
      id: "s4-3",
      category: "Verbal",
      question: "'Synergy' implies:",
      options: ["1+1=2", "1+1=3", "1+1=0", "1-1=0"],
      correct: 1,
      explanation: "Combined value is greater than sum of parts.",
    },
    {
      id: "s4-4",
      category: "Logic",
      question: "If Plan A requires Cash, and we have no Cash. We must:",
      options: [
        "Do Plan A",
        "Raise Cash or abandon Plan A",
        "Hide the problem",
        "Fire the planner",
      ],
      correct: 1,
      explanation: "Resource dependency.",
    },
    {
      id: "s4-5",
      category: "Management",
      question: "First Mover Advantage refers to:",
      options: [
        "Driving fast",
        "Entering a market before competitors",
        "Promoting employees quickly",
        "Shipping first",
      ],
      correct: 1,
      explanation: "Strategic timing.",
    },
    {
      id: "s4-6",
      category: "Business Math",
      question:
        "We own 10% of a $5B market. We want 15%. How much revenue must we add?",
      options: ["$250M", "$500M", "$750M", "$1B"],
      correct: 0,
      explanation: "Current $500M. Target $750M. Gap $250M.",
    },
    {
      id: "s4-7",
      category: "Verbal",
      question: "Divestiture means:",
      options: [
        "Buying a company",
        "Selling off a business unit",
        "Investing in stocks",
        "Hiring diverse staff",
      ],
      correct: 1,
      explanation: "Selling assets.",
    },
    {
      id: "s4-8",
      category: "Logic",
      question:
        "All strategies involve trade-offs. Cost Leadership usually trades off:",
      options: [
        "Volume",
        "Differentiation/Premium features",
        "Efficiency",
        "Speed",
      ],
      correct: 1,
      explanation: "Porter's strategies.",
    },
    {
      id: "s4-9",
      category: "Management",
      question: "KPI stands for:",
      options: [
        "Key Performance Indicator",
        "Key Person Insurance",
        "Keep People Informed",
        "Known Profit Index",
      ],
      correct: 0,
      explanation: "Metric.",
    },
    {
      id: "s4-10",
      category: "Brain Teasers/Game",
      question: "A is father of B. B is mother of C. A is C's...?",
      options: ["Father", "Grandfather", "Uncle", "Brother"],
      correct: 1,
      explanation: "Lineage logic.",
    },
  ],
  5: [
    // Digital
    {
      id: "s5-1",
      category: "Business Math",
      question: "CPC is $2. Conversion rate is 5%. Cost Per Acquisition (CPA)?",
      options: ["$10", "$20", "$40", "$50"],
      correct: 2,
      explanation: "Need 20 clicks for 1 sale. 20 * 2 = 40.",
    },
    {
      id: "s5-2",
      category: "Data Analysis",
      question:
        "Email Open Rate 20%. Click Rate 10% (of opens). If we send 1000 emails, how many clicks?",
      options: ["200", "100", "20", "50"],
      correct: 2,
      explanation: "1000 * 0.2 = 200 opens. 200 * 0.1 = 20 clicks.",
    },
    {
      id: "s5-3",
      category: "Verbal",
      question: "Omnichannel means:",
      options: [
        "Online only",
        "Offline only",
        "Seamlessly integrated online and offline",
        "TV marketing",
      ],
      correct: 2,
      explanation: "Unified experience.",
    },
    {
      id: "s5-4",
      category: "Logic",
      question:
        "If Algorithm X prefers Video, and we post Text. Algorithm X will...",
      options: [
        "Promote us",
        "Demote/Hide us",
        "Edit our post",
        "Delete our account",
      ],
      correct: 1,
      explanation: "Platform logic.",
    },
    {
      id: "s5-5",
      category: "Management",
      question: "Agile methodology prioritizes:",
      options: [
        "Comprehensive documentation",
        "Responding to change over following a plan",
        "Rigid contracts",
        "Waterfall steps",
      ],
      correct: 1,
      explanation: "Agile manifesto.",
    },
    {
      id: "s5-6",
      category: "Business Math",
      question: "LTV is $100. CPA is $30. Ratio?",
      options: ["3:1", "3.3:1", "1:3", "2:1"],
      correct: 1,
      explanation: "100/30 = 3.33.",
    },
    {
      id: "s5-7",
      category: "Verbal",
      question: "SEO stands for:",
      options: [
        "Search Engine Optimization",
        "Sales Executive Officer",
        "System Error Output",
        "Site Entry Order",
      ],
      correct: 0,
      explanation: "Digital marketing.",
    },
    {
      id: "s5-8",
      category: "Logic",
      question: "Cloud computing moves costs from:",
      options: [
        "Opex to Capex",
        "Capex to Opex",
        "Profit to Loss",
        "Sales to Marketing",
      ],
      correct: 1,
      explanation: "No server buying (Capex), just subscription (Opex).",
    },
    {
      id: "s5-9",
      category: "Management",
      question: "A 'Unicorn' in tech is:",
      options: [
        "A myth",
        "Startup valued over $1B",
        "A virus",
        "A rare employee",
      ],
      correct: 1,
      explanation: "VC term.",
    },
    {
      id: "s5-10",
      category: "Brain Teasers/Game",
      question: "Binary 101 equals decimal:",
      options: ["3", "5", "2", "4"],
      correct: 1,
      explanation: "4 + 0 + 1 = 5.",
    },
  ],
  6: [
    // Marketing
    {
      id: "s6-1",
      category: "Business Math",
      question: "CPM is $20. Budget $2000. How many impressions?",
      options: ["10,000", "100,000", "1,000", "200,000"],
      correct: 1,
      explanation: "2000/20 = 100 units. 1 unit = 1000. 100*1000 = 100k.",
    },
    {
      id: "s6-2",
      category: "Data Analysis",
      question:
        "NPS Scores: 50 Promoters, 30 Passives, 20 Detractors. What is NPS?",
      options: ["30", "50", "20", "80"],
      correct: 0,
      explanation: "%Promoters (50) - %Detractors (20) = 30.",
    },
    {
      id: "s6-3",
      category: "Verbal",
      question: "Brand Equity refers to:",
      options: [
        "The company's stock price",
        "Value derived from consumer perception",
        "The factory value",
        "Marketing budget",
      ],
      correct: 1,
      explanation: "Intangible asset.",
    },
    {
      id: "s6-4",
      category: "Logic",
      question:
        "If Brand Awareness is high but Sales are low, the problem is likely:",
      options: [
        "The Logo",
        "Conversion/Price/Availability",
        "The TV Ad",
        "The Name",
      ],
      correct: 1,
      explanation: "Funnel logic.",
    },
    {
      id: "s6-5",
      category: "Management",
      question: "The 4 P's of Marketing are:",
      options: [
        "Product, Price, Place, Promotion",
        "People, Profit, Plan, Power",
        "Price, Purchase, Payment, Process",
        "Plan, Pilot, Pivot, Proceed",
      ],
      correct: 0,
      explanation: "Classic framework.",
    },
    {
      id: "s6-6",
      category: "Business Math",
      question: "Customer Retention Rate 90%. Churn rate is?",
      options: ["10%", "90%", "100%", "0%"],
      correct: 0,
      explanation: "100 - 90 = 10.",
    },
    {
      id: "s6-7",
      category: "Verbal",
      question: "Demographics vs Psychographics:",
      options: [
        "Same thing",
        "Age/Gender vs Interests/Values",
        "Rich vs Poor",
        "Local vs Global",
      ],
      correct: 1,
      explanation: "Segmentation types.",
    },
    {
      id: "s6-8",
      category: "Logic",
      question: "A/B Testing requires:",
      options: [
        "Changing everything at once",
        "Changing only one variable",
        "No changes",
        "Two different products",
      ],
      correct: 1,
      explanation: "Scientific method.",
    },
    {
      id: "s6-9",
      category: "Management",
      question: "Share of Voice (SOV) compares:",
      options: [
        "Your ad spend vs Market total",
        "Internal shouting",
        "Employee feedback",
        "Customer complaints",
      ],
      correct: 0,
      explanation: "Competitive metric.",
    },
    {
      id: "s6-10",
      category: "Brain Teasers/Game",
      question: "Logo Color Psychology: Red usually implies:",
      options: ["Calm", "Trust", "Excitement/Urgency", "Nature"],
      correct: 2,
      explanation: "Coke Red.",
    },
  ],
  7: [
    // Finance
    {
      id: "s7-1",
      category: "Business Math",
      question:
        "Asset $100k. Useful life 10 years. Straight line depreciation per year?",
      options: ["$10k", "$5k", "$20k", "$1k"],
      correct: 0,
      explanation: "100 / 10 = 10.",
    },
    {
      id: "s7-2",
      category: "Data Analysis",
      question: "Q1 Profit $10. Q2 Profit $12. Q3 Profit $15. Trend?",
      options: ["Declining", "Volatile", "Growing", "Flat"],
      correct: 2,
      explanation: "Positive slope.",
    },
    {
      id: "s7-3",
      category: "Verbal",
      question: "Insolvent means:",
      options: [
        "Dissolved in water",
        "Unable to pay debts",
        "Very rich",
        "Solid",
      ],
      correct: 1,
      explanation: "Bankruptcy risk.",
    },
    {
      id: "s7-4",
      category: "Logic",
      question: "High Fixed Costs + Low Variable Costs favors:",
      options: ["Low Volume", "High Volume", "Niche Markets", "No Sales"],
      correct: 1,
      explanation: "Scale leverage.",
    },
    {
      id: "s7-5",
      category: "Management",
      question: "Zero-Based Budgeting means:",
      options: [
        "Budget is 0",
        "Starting every year from 0 and justifying every cost",
        "Copying last year's budget",
        "Cutting everything",
      ],
      correct: 1,
      explanation: "Cost control method.",
    },
    {
      id: "s7-6",
      category: "Business Math",
      question:
        "EBITDA is $200. D&A is $50. Interest $10. Tax $40. Net Income?",
      options: ["$100", "$150", "$90", "$200"],
      correct: 0,
      explanation: "200 - 50 - 10 - 40 = 100.",
    },
    {
      id: "s7-7",
      category: "Verbal",
      question: "Liquidity refers to:",
      options: [
        "Water assets",
        "Ability to convert assets to cash quickly",
        "Melting point",
        "Alcohol inventory",
      ],
      correct: 1,
      explanation: "Cash availability.",
    },
    {
      id: "s7-8",
      category: "Logic",
      question:
        "If Revenue is recognized before cash is received, Accounts Receivable...",
      options: ["Decreases", "Increases", "Stays flat", "Disappears"],
      correct: 1,
      explanation: "Accrual accounting.",
    },
    {
      id: "s7-9",
      category: "Management",
      question: "The 'Bottom Line' refers to:",
      options: ["Revenue", "Net Income", "COGS", "Marketing spend"],
      correct: 1,
      explanation: "Final profit.",
    },
    {
      id: "s7-10",
      category: "Brain Teasers/Game",
      question: "Compounding: 10% interest on $100 for 2 years?",
      options: ["$120", "$121", "$110", "$115"],
      correct: 1,
      explanation: "100 * 1.1 * 1.1 = 121.",
    },
  ],
  8: [
    // People
    {
      id: "s8-1",
      category: "Business Math",
      question: "Salary $50k. 20% Tax. 5% Pension. Net Pay?",
      options: ["$37.5k", "$40k", "$45k", "$35k"],
      correct: 0,
      explanation: "25% deductions. 50 * 0.75 = 37.5.",
    },
    {
      id: "s8-2",
      category: "Data Analysis",
      question:
        "Team A: 5 people, 100 units output. Team B: 10 people, 180 units output. Who is more efficient?",
      options: ["Team A", "Team B", "Same", "Neither"],
      correct: 0,
      explanation: "A: 20/head. B: 18/head.",
    },
    {
      id: "s8-3",
      category: "Verbal",
      question: "Attrition refers to:",
      options: [
        "Employee reduction/turnover",
        "Hiring spree",
        "Training",
        "Promotion",
      ],
      correct: 0,
      explanation: "HR metric.",
    },
    {
      id: "s8-4",
      category: "Logic",
      question:
        "If high morale correlates with low errors. We want to reduce errors. We should:",
      options: [
        "Ignore morale",
        "Improve morale",
        "Fire everyone",
        "Stop counting errors",
      ],
      correct: 1,
      explanation: "Causal link.",
    },
    {
      id: "s8-5",
      category: "Management",
      question: "Servant Leadership prioritizes:",
      options: [
        "The Leader's ego",
        "The team's needs and growth",
        "Strict rules",
        "Profits only",
      ],
      correct: 1,
      explanation: "Leadership style.",
    },
    {
      id: "s8-6",
      category: "Business Math",
      question:
        "Budget $1M. Headcount cost $100k/person. Recruiting fee 20%. How many hires?",
      options: ["10", "8", "9", "5"],
      correct: 1,
      explanation: "Cost per hire = 120k. 1M / 120k = 8.33 -> 8.",
    },
    {
      id: "s8-7",
      category: "Verbal",
      question: "Onboarding vs Orientation:",
      options: [
        "Long-term integration vs One-day intro",
        "Same thing",
        "Orientation is for boats",
        "Onboarding is firing",
      ],
      correct: 0,
      explanation: "HR distinction.",
    },
    {
      id: "s8-8",
      category: "Logic",
      question: "Span of Control is narrow. This implies:",
      options: [
        "Flat hierarchy",
        "Tall hierarchy (many layers)",
        "No managers",
        "One manager for everyone",
      ],
      correct: 1,
      explanation: "Org structure.",
    },
    {
      id: "s8-9",
      category: "Management",
      question: "360-Degree Feedback involves:",
      options: [
        "Only boss feedback",
        "Peers, subordinates, and managers",
        "Customer feedback only",
        "Self-reflection only",
      ],
      correct: 1,
      explanation: "Review method.",
    },
    {
      id: "s8-10",
      category: "Brain Teasers/Game",
      question: "Trust Equation: (Credibility + Reliability + Intimacy) / ?",
      options: ["Self-Orientation", "Profit", "Time", "Speed"],
      correct: 0,
      explanation: "Self-interest reduces trust.",
    },
  ],
  9: [
    // Innovation
    {
      id: "s9-1",
      category: "Business Math",
      question:
        "Market test cost $50k. Rollout cost $500k. Probability of success 50%. Expected Value if success = $2M profit?",
      options: ["$450k", "$1M", "$500k", "$200k"],
      correct: 0,
      explanation: "(2M * 0.5) - 550k = 1M - 550k = 450k.",
    },
    {
      id: "s9-2",
      category: "Data Analysis",
      question:
        "Survey: 60% want flavor A, 30% flavor B, 10% flavor C. We can only launch one.",
      options: ["Launch A", "Launch B", "Launch C", "Mix them"],
      correct: 0,
      explanation: "Majority preference.",
    },
    {
      id: "s9-3",
      category: "Verbal",
      question: "Disruptive Innovation:",
      options: [
        "Improves existing products",
        "Creates new markets/displaces leaders",
        "Is annoying",
        "Breaks laws",
      ],
      correct: 1,
      explanation: "Clayton Christensen.",
    },
    {
      id: "s9-4",
      category: "Logic",
      question: "Innovation requires Risk. Large Corps hate Risk. Therefore:",
      options: [
        "Large corps struggle to innovate",
        "Large corps are innovative",
        "Startups fail",
        "Risk is good",
      ],
      correct: 0,
      explanation: "Innovator's Dilemma.",
    },
    {
      id: "s9-5",
      category: "Management",
      question: "MVP stands for:",
      options: [
        "Most Valuable Player",
        "Minimum Viable Product",
        "Maximum Value Project",
        "Mini Video Production",
      ],
      correct: 1,
      explanation: "Lean Startup.",
    },
    {
      id: "s9-6",
      category: "Business Math",
      question:
        "Adoption curve: 2.5% are Innovators. Population 100M. How many Innovators?",
      options: ["2.5M", "25M", "250k", "1M"],
      correct: 0,
      explanation: "100 * 0.025.",
    },
    {
      id: "s9-7",
      category: "Verbal",
      question: "Cannibalization in innovation is:",
      options: [
        "Eating competitors",
        "New product stealing sales from own existing product",
        "Bad PR",
        "Illegal",
      ],
      correct: 1,
      explanation: "Trade-off.",
    },
    {
      id: "s9-8",
      category: "Logic",
      question: "If 'Fail Fast' is the motto, it means:",
      options: [
        "Rush and make mistakes",
        "Learn quickly from small failures to save money",
        "Give up",
        "Speed is irrelevant",
      ],
      correct: 1,
      explanation: "Agile philosophy.",
    },
    {
      id: "s9-9",
      category: "Management",
      question: "Blue Ocean Strategy means:",
      options: [
        "Competiting in crowded markets",
        "Creating uncontested market space",
        "Sailing",
        "Deep diving",
      ],
      correct: 1,
      explanation: "Strategy term.",
    },
    {
      id: "s9-10",
      category: "Brain Teasers/Game",
      question: "Which comes first? Prototype, Ideation, Launch, Scale.",
      options: ["Ideation", "Prototype", "Launch", "Scale"],
      correct: 0,
      explanation: "Innovation lifecycle.",
    },
  ],
  10: [
    // Executive
    {
      id: "s10-1",
      category: "Business Math",
      question: "Stock price $100. EPS $5. PE Ratio?",
      options: ["20", "5", "500", "10"],
      correct: 0,
      explanation: "100/5 = 20.",
    },
    {
      id: "s10-2",
      category: "Data Analysis",
      question: "GDP Growth 2%. Inflation 5%. Real Growth?",
      options: ["7%", "3%", "-3%", "2.5%"],
      correct: 2,
      explanation: "2 - 5 = -3%.",
    },
    {
      id: "s10-3",
      category: "Verbal",
      question: "Macroeconomics deals with:",
      options: [
        "Individual companies",
        "Economy-wide phenomena (rates/growth)",
        "Small details",
        "Accounting",
      ],
      correct: 1,
      explanation: "Big picture.",
    },
    {
      id: "s10-4",
      category: "Logic",
      question:
        "If Interest Rates rise, borrowing becomes expensive. Investment usually:",
      options: ["Increases", "Decreases", "Stays same", "Explodes"],
      correct: 1,
      explanation: "Cost of capital.",
    },
    {
      id: "s10-5",
      category: "Management",
      question: "Stakeholder Capitalism prioritizes:",
      options: [
        "Shareholders only",
        "All parties (employees, community, environment)",
        "Government",
        "Competitors",
      ],
      correct: 1,
      explanation: "Modern governance.",
    },
    {
      id: "s10-6",
      category: "Business Math",
      question: "Company A buys Company B. A's stock falls. Market thinks:",
      options: [
        "Deal is good",
        "Deal is bad/overpriced",
        "Market is closed",
        "No opinion",
      ],
      correct: 1,
      explanation: "Value destruction signal.",
    },
    {
      id: "s10-7",
      category: "Verbal",
      question: "Fiduciary Duty:",
      options: [
        "Duty to make friends",
        "Legal obligation to act in best interest of another",
        "Duty to pay taxes",
        "Duty to sell",
      ],
      correct: 1,
      explanation: "Board/Exec obligation.",
    },
    {
      id: "s10-8",
      category: "Logic",
      question: "Sunk Cost Fallacy implies:",
      options: [
        "We should finish what we start",
        "Past costs should not influence future decisions",
        "Costs sink profits",
        "Always recover costs",
      ],
      correct: 1,
      explanation: "Rational decision making.",
    },
    {
      id: "s10-9",
      category: "Management",
      question: "VUCA stands for:",
      options: [
        "Volatile, Uncertain, Complex, Ambiguous",
        "Value, Understanding, Cost, Analysis",
        "Very Ugly Corporate Assets",
        "Virtual User Case Analysis",
      ],
      correct: 0,
      explanation: "Strategic context.",
    },
    {
      id: "s10-10",
      category: "Brain Teasers/Game",
      question: "Prisoner's Dilemma: If both confess...",
      options: [
        "Both go free",
        "Both get moderate sentences",
        "One goes free",
        "Both get max sentence",
      ],
      correct: 1,
      explanation: "Game theory equilibrium.",
    },
  ],
};

// --- DATA: MODULE 2 & 3 (EXECUTIVE LEVEL) ---

const SECTIONS_DATA: SectionData[] = [
  {
    id: 1,
    title: "Foundation & Strategy",
    theme: "The Coca-Cola Way",
    mod2: [
      {
        id: 1,
        trait: "Curious",
        prompt:
          "Identify a global trend that threatens our core soda business. How would you turn this threat into an opportunity?",
        tip: "Think beyond 'health'. Consider water scarcity, plastic regulation, or geopolitical fragmentation.",
      },
    ],
    mod3: {
      id: 101,
      title: "The Portfolio Dilemma",
      domain: "Strategy",
      context:
        "You manage the 'Sparkling' category. Volume is declining -2% YoY, but Revenue is flat due to price hikes.",
      complication:
        "Retailers are pushing back on price. A low-cost competitor has entered with a 'Cola' that tastes 90% similar but costs 30% less.",
      task: "Do you drop price to defend share, or hold price to protect margin? Justify.",
      modelAnswer:
        "HOLD PRICE. Dropping price starts a 'race to the bottom' that devalues the brand equity built over 100 years. Strategy: 1) Launch a 'fighter brand' or value-pack (Pack-Price Architecture) to compete at the low end without discounting the core Red Coke. 2) Increase marketing spend on 'Coke with Meals' to justify the premium. 3) Accept slight volume loss to maintain Profit Pool.",
    },
  },
  {
    id: 2,
    title: "Supply Chain Resilience",
    theme: "Operational Excellence",
    mod2: [
      {
        id: 2,
        trait: "Empowered",
        prompt:
          "A key supplier has declared force majeure due to a hurricane. Production stops in 3 days. Walk me through your next 24 hours.",
        tip: "Immediate mitigation (stock transfer), alternative sourcing, stakeholder comms, and long-term redundancy planning.",
      },
    ],
    mod3: {
      id: 201,
      title: "The Plastic Paradox",
      domain: "Supply Chain",
      context:
        "EU legislation requires 50% rPET (recycled plastic) by next year. Current supply is only enough for 30%.",
      complication:
        "Buying the remaining supply on the spot market will wipe out the entire division's profit for the year.",
      task: "Propose a solution to the Board.",
      modelAnswer:
        "The 'Hybrid' Approach: 1) Secure maximum available rPET for premium SKUs (Smartwater/Coke) where consumers pay more. 2) Switch secondary brands to Glass or Aluminum (infinitely recyclable) to offset the plastic target. 3) Lobby for 'mass balance' accounting. 4) Invest vertically in a recycling plant for long-term security (Capex vs Opex).",
    },
  },
  {
    id: 3,
    title: "Commercial & RGM",
    theme: "Revenue Growth",
    mod2: [
      {
        id: 3,
        trait: "Inclusive",
        prompt:
          "Your sales team is demoralized because targets were raised by 20% while the market is shrinking. How do you motivate them?",
        tip: "Don't just say 'cheerlead'. Talk about unblocking them—giving them new tools, data, or simpler packs to sell.",
      },
    ],
    mod3: {
      id: 301,
      title: "The Inflation Squeeze",
      domain: "Sales",
      context:
        "Inflation is 10%. Input costs are up 12%. Consumers have less disposable income.",
      complication:
        "If we pass on the full cost, volume will crash. If we absorb it, we miss profit targets.",
      task: "Construct a Revenue Growth Management (RGM) plan.",
      modelAnswer:
        "The 'Magic Price Point' Strategy: 1) Downsize the single-serve bottle from 600ml to 500ml to keep the street price at $1.50 (psychological threshold). 2) De-engineer cost: Remove secondary packaging (cardboard trays) to save margin. 3) Shift mix: Push high-margin Energy drinks over low-margin bulk water.",
    },
  },
  {
    id: 4,
    title: "Digital Transformation",
    theme: "Data & Tech",
    mod2: [
      {
        id: 4,
        trait: "Agile",
        prompt:
          "We have terabytes of consumer data but no insights. Propose a pilot project to monetize this data within 3 months.",
        tip: "Focus on a specific use case: e.g., 'Predictive stocking for Mom & Pop stores' to prevent stockouts.",
      },
    ],
    mod3: {
      id: 401,
      title: "The B2B App Struggle",
      domain: "Digital",
      context:
        "We launched an app for shopkeepers to order Coke directly (bypassing phone sales). Adoption stalled at 15%.",
      complication:
        "Shopkeepers prefer the relationship with the sales rep and trust them to give 'secret discounts'.",
      task: "How do you drive adoption to 50% without firing sales reps?",
      modelAnswer:
        "Change the Rep's Role: 1) Turn Reps into 'Business Consultants' who use the app to show shopkeepers *their* profit margin. 2) App Exclusives: Offer 'Flash Sales' only available on the app. 3) Gamification: Loyalty points for app ordering redeemable for shop equipment (coolers/racks).",
    },
  },
  {
    id: 5,
    title: "Finance & Crisis",
    theme: "P&L Management",
    mod2: [
      {
        id: 5,
        trait: "Empowered",
        prompt:
          "You discover a $10M accounting error that inflated last quarter's results. The CFO is presenting to Wall Street tomorrow. What do you do?",
        tip: "Integrity is non-negotiable. You must report it immediately, but come with a root-cause analysis and a fix, not just the problem.",
      },
    ],
    mod3: {
      id: 501,
      title: "Currency Meltdown",
      domain: "Finance",
      context:
        "You operate in a market where the local currency just devalued 40% overnight against the USD.",
      complication:
        "We buy concentrate in USD but sell soda in local currency. We are now bleeding cash on every bottle sold.",
      task: "Immediate and medium-term actions?",
      modelAnswer:
        "Immediate: 1) Halt all non-essential Capex/Marketing. 2) Immediate price increase (daily if needed). Medium-Term: 1) Localize supply chain (source sugar/packaging locally to match revenue currency). 2) Launch 'Returnable Glass Bottles' (RGB) to eliminate packaging cost from the transaction.",
    },
  },
  {
    id: 6,
    title: "Marketing & Innovation",
    theme: "Brand Love",
    mod2: [
      {
        id: 6,
        trait: "Curious",
        prompt:
          "Gen Z sees 'Big Soda' as the enemy. Pitch a new beverage concept that wins them back without looking like 'greenwashing'.",
        tip: "Authenticity. Functional benefits (mental clarity, stress relief) + Radical transparency in supply chain.",
      },
    ],
    mod3: {
      id: 601,
      title: "The Metaverse Flop",
      domain: "Marketing",
      context:
        "Competitors successfully launched NFTs. We spent $5M on a Metaverse concert that nobody attended.",
      complication: "CMO wants to double down. Finance wants to kill it.",
      task: "Conduct a post-mortem and recommend the next move.",
      modelAnswer:
        "The 'Phygital' Pivot: Pure digital failed because Coke is a physical sensory experience. Recommendation: Stop pure virtual events. Pivot to 'Scan & Score'—physical bottles unlock exclusive digital assets (gaming skins/music) for popular games (Fortnite/Roblox). Leverage existing communities rather than building empty new ones.",
    },
  },
  {
    id: 7,
    title: "People & Culture",
    theme: "Leadership",
    mod2: [
      {
        id: 7,
        trait: "Inclusive",
        prompt:
          "You are leading a cross-functional team. Sales wants Speed. Legal wants Safety. They are at a deadlock. How do you intervene?",
        tip: "Find the 'Third Way'. Is there a 'Safe Speed'? Use data to quantify the risk of speed vs the cost of delay.",
      },
    ],
    mod3: {
      id: 701,
      title: "The Merger Integration",
      domain: "HR/People",
      context:
        "We acquired a hip Startup Energy Drink brand. 6 months later, all their key talent is quitting.",
      complication:
        "They cite 'Corporate Bureaucracy' and 'Slow Decision Making' as reasons.",
      task: "How do you stop the brain drain?",
      modelAnswer:
        "The 'Ring-Fence' Strategy: 1) Physically and operationally separate the Startup from the Mothership. Give them autonomy on product/marketing. 2) Only integrate back-office (Payroll/Legal) where scale helps. 3)Create a 'Founder's Board' where their leaders advise Coke Execs, giving them status and influence rather than reporting lines.",
    },
  },
  {
    id: 8,
    title: "Sustainability (ESG)",
    theme: "World Without Waste",
    mod2: [
      {
        id: 8,
        trait: "Agile",
        prompt:
          "A water shortage in a local community is being blamed on our bottling plant. The data says we are efficient, but the community is angry. How do you respond?",
        tip: "Perception is reality. Don't argue with data. Show empathy. Announce a 'Water Replenishment' community project immediately.",
      },
    ],
    mod3: {
      id: 801,
      title: "Water Neutrality",
      domain: "ESG",
      context:
        "Our flagship plant is in a high water-stress zone. Government threatens closure.",
      complication:
        "Relocating the plant costs $500M. Staying requires cutting water usage by 50%, which is technically impossible with current tech.",
      task: "Strategic Plan?",
      modelAnswer:
        "Community Water Partnership: 1) Don't just focus on *plant* efficiency. 2) Invest in fixing the *community's* leaking pipes and agriculture irrigation (which waste 80% of water). 3) By saving the community 2x the water the plant uses, we become 'Water Positive'. 4) PR campaign to showcase the shared benefit.",
    },
  },
  {
    id: 9,
    title: "Customer & Retail",
    theme: "Route to Market",
    mod2: [
      {
        id: 9,
        trait: "Curious",
        prompt:
          "Retailers are creating their own 'Private Label' colas. They give them better shelf space than Coke. How do we fight back?",
        tip: "Category Captaincy. Prove to them that the *Category* shrinks when they hide Coke. People come to the store *for* Coke.",
      },
    ],
    mod3: {
      id: 901,
      title: "The Vending Machine Reset",
      domain: "Sales/Ops",
      context:
        "We have 50,000 vending machines. They are profitable but sales are declining -5% YoY as people carry water bottles.",
      complication: "Maintenance costs are fixed. Margins are eroding.",
      task: "Revitalize the Vending Channel.",
      modelAnswer:
        "Smart Vending & Product Mix: 1) Retrofit machines with telemetry to optimize restocking (cut OpEx). 2) Change mix: Remove 50% of sodas, add premium Coffee/Protein shakes (higher price point). 3) Enable App-based subscription: 'Coke Pass' - $10/month for 1 drink a day (drives habit/loyalty).",
    },
  },
  {
    id: 10,
    title: "Executive Capstone",
    theme: "Global Vision",
    mod2: [
      {
        id: 10,
        trait: "Empowered",
        prompt:
          "The CEO asks: 'What is the one thing Coke is NOT doing today, that will kill us in 20 years if we don't start?'",
        tip: "Think: Personalized Nutrition (DNA-based drinks) or Total Hydration Ecosystems (home appliances).",
      },
    ],
    mod3: {
      id: 1001,
      title: "The Alcohol Pivot",
      domain: "Executive Strategy",
      context:
        "For 130 years, Coke avoided alcohol. Now, 'Hard Seltzer' is the fastest-growing category.",
      complication:
        "Launching alcohol risks our family-friendly brand image and incurs complex 'sin tax' regulations. Not launching means missing the biggest growth engine.",
      task: "Go or No-Go? If Go, How?",
      modelAnswer:
        "GO, but Shielded. 1) Do NOT put alcohol in the 'Coca-Cola' red can (Brand Safety). 2) Launch via 'Topochico' or partnership (e.g., Jack & Coke RTD) where the alcohol context is established. 3) Create a separate legal entity for distribution to manage regulatory compliance without slowing down the main soft-drink business.",
    },
  },
];

// --- COMPONENTS ---

const Header = () => (
  <header className="header-main">
    <div className="absolute top-0 right-0 opacity-10 transform translate-x-10 -translate-y-10">
      <div className="w-32 h-32 rounded-full border-4 border-white"></div>
    </div>
    <div className="max-w-6xl mx-auto flex items-center justify-between relative z-10">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">
          COCA-COLA PREP HUB
        </h1>
        <p className="text-sm font-medium opacity-90 mt-1">
          Global Management Trainee Program • 2025 Edition
        </p>
      </div>
      <div className="hidden md:block">
        <span className="bg-white text-(--coke-red) px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
          v5.0 Ultimate
        </span>
      </div>
    </div>
  </header>
);

const SectionGrid = ({
  onSelect,
  completedIds,
}: {
  onSelect: (id: number) => void;
  completedIds: number[];
}) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 animate-fade-in-up">
    {SECTIONS_DATA.map((s) => {
      const isCompleted = completedIds.includes(s.id);
      return (
        <button
          key={s.id}
          onClick={() => onSelect(s.id)}
          className={`relative p-4 rounded-xl border-2 text-left transition-all hover:shadow-xl hover:-translate-y-1 group ${
            isCompleted
              ? "bg-red-50 border-(--coke-red)"
              : "bg-white border-gray-200 hover:border-red-300"
          }`}
        >
          <div className="flex justify-between items-start mb-3">
            <span
              className={`text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider ${
                isCompleted
                  ? "bg-(--coke-red) text-white"
                  : "bg-gray-100 text-gray-500"
              }`}
            >
              Section {s.id}
            </span>
            {isCompleted && (
              <CheckCircle className="text-(--coke-red)" size={16} />
            )}
          </div>
          <h3 className="text-lg font-bold text-gray-800 group-hover:text-(--coke-red) mb-1 leading-tight">
            {s.title}
          </h3>
          <p className="text-xs text-gray-500 mb-3">{s.theme}</p>

          <div className="flex gap-2 text-[10px] text-gray-400">
            <span className="flex items-center">
              <Brain size={10} className="mr-1" /> 10 Qs
            </span>
            <span className="flex items-center">
              <TrendingUp size={10} className="mr-1" /> Case
            </span>
          </div>
        </button>
      );
    })}
  </div>
);

const ModuleCard = ({
  icon: Icon,
  title,
  desc,
  active,
  onClick,
}: ModuleCardProps) => (
  <button
    onClick={onClick}
    className={`nav-card ${active ? "nav-card-active" : "nav-card-inactive"}`}
  >
    <div
      className={`nav-icon-wrapper ${
        active ? "bg-(--coke-red) text-white" : "bg-gray-300 text-gray-500"
      }`}
    >
      <Icon size={24} />
    </div>
    <div className="text-left">
      <h3 className={`font-bold ${active ? "text-black" : "text-gray-500"}`}>
        {title}
      </h3>
      <p className="text-xs text-gray-400">{desc}</p>
    </div>
  </button>
);

const QuizModule = ({
  sectionId,
  onComplete,
}: {
  sectionId: number;
  onComplete: (score: number) => void;
}) => {
  // Retrieve hardcoded questions for this section
  const questions = useMemo(
    () => MODULE1_CONTENT[sectionId] || [],
    [sectionId]
  );

  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [completed, setCompleted] = useState(false);

  const handleAnswer = (index: number) => {
    if (showFeedback) return;
    setSelectedOption(index);
    setShowFeedback(true);
    if (index === questions[currentQ].correct) setScore(score + 1);
  };

  const nextQuestion = () => {
    setShowFeedback(false);
    setSelectedOption(null);
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      setCompleted(true);
      onComplete(
        score + (questions[currentQ].correct === selectedOption ? 1 : 0)
      );
    }
  };

  if (questions.length === 0)
    return <div>No questions found for this section.</div>;

  if (completed) {
    return (
      <div className="text-center py-12 animate-fade-in">
        <div className="bg-gray-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
          <Award size={48} className="text-(--coke-red)" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Section Complete</h2>
        <p className="text-gray-600 mb-6 text-xl">
          Score:{" "}
          <span className="font-bold text-black">
            {score} / {questions.length}
          </span>
        </p>
        <button
          onClick={() => {
            setCompleted(false);
            setCurrentQ(0);
            setScore(0);
            setShowFeedback(false);
          }}
          className="btn-secondary"
        >
          Retry Section
        </button>
      </div>
    );
  }

  const q = questions[currentQ];

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex justify-between text-xs text-gray-400 mb-2">
        <span>
          Question {currentQ + 1} of {questions.length}
        </span>
        <span>Score: {score}</span>
      </div>
      <div className="progress-bar">
        <div
          className={`progress-fill [--progress-width:${
            ((currentQ + 1) / questions.length) * 100
          }%]`}
        />
      </div>

      <div className="mb-4 inline-flex items-center px-3 py-1 bg-gray-100 rounded-full text-xs font-bold text-(--coke-red) uppercase tracking-wide">
        <Brain size={14} className="mr-2" /> {q.category}
      </div>
      <h3 className="text-xl font-bold mb-6 text-gray-800 leading-snug">
        {q.question}
      </h3>
      <div className="space-y-3">
        {q.options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => handleAnswer(idx)}
            className={`quiz-option ${
              showFeedback
                ? idx === q.correct
                  ? "quiz-option-correct"
                  : idx === selectedOption
                  ? "quiz-option-incorrect"
                  : "quiz-option-dimmed"
                : "quiz-option-default"
            }`}
          >
            <span>{opt}</span>
            {showFeedback && idx === q.correct && (
              <CheckCircle size={20} className="text-green-600" />
            )}
          </button>
        ))}
      </div>
      {showFeedback && (
        <div className="mt-6 bg-gray-900 text-white p-4 rounded-lg animate-fade-in-up">
          <p className="font-bold text-sm mb-1 text-(--coke-red)">
            Expert Analysis
          </p>
          <p className="text-sm opacity-90 mb-4">{q.explanation}</p>
          <button onClick={nextQuestion} className="w-full btn-secondary">
            Next Challenge
          </button>
        </div>
      )}
    </div>
  );
};

const InterviewModule = ({ questions }: { questions: InterviewQuestion[] }) => {
  const [timeLeft, setTimeLeft] = useState(120);
  const [isActive, setIsActive] = useState(false);
  const [showTip, setShowTip] = useState(false);
  const q = questions[0];

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsActive(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive]);

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <div className="flex-1 bg-white border-l-4 border-(--coke-red) p-6 rounded shadow-sm">
        <span className="text-xs font-bold text-gray-400 uppercase">
          Growth Behavior: {q.trait}
        </span>
        <h3 className="text-xl font-bold mt-2 mb-4">{q.prompt}</h3>
        <button
          onClick={() => setShowTip(!showTip)}
          className="text-sm text-(--coke-red) underline font-bold"
        >
          {showTip ? "Hide Coach's Tip" : "Show Coach's Tip"}
        </button>
        {showTip && (
          <div className="coach-tip-box">
            <strong>💡 STAR Method Hint:</strong> {q.tip}
          </div>
        )}
      </div>
      <div className="w-full md:w-64 bg-black text-white rounded-xl p-6 text-center shadow-xl">
        <div className="text-sm opacity-70 mb-2">TIMER</div>
        <div className="text-5xl font-mono mb-6 text-(--coke-red)">
          {Math.floor(timeLeft / 60)}:
          {(timeLeft % 60).toString().padStart(2, "0")}
        </div>
        <div className="flex gap-2 justify-center">
          <button
            onClick={() => setIsActive(!isActive)}
            className="bg-(--coke-red) p-3 rounded-full"
          >
            {isActive ? <Pause size={20} /> : <Play size={20} />}
          </button>
          <button
            aria-label="Reset"
            onClick={() => {
              setIsActive(false);
              setTimeLeft(120);
            }}
            className="bg-gray-700 p-3 rounded-full"
          >
            <RefreshCw size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

const CaseModule = ({ cases }: { cases: CaseStudy }) => {
  const [revealed, setRevealed] = useState(false);
  const activeCase = cases; // Single case per section

  return (
    <div className="case-card p-8 cursor-default hover:shadow-none animate-fade-in">
      <div className="mb-6 border-b pb-4 border-gray-100">
        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
          Domain: {activeCase.domain}
        </h4>
        <h3 className="text-2xl font-bold text-gray-900">{activeCase.title}</h3>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div>
          <h5 className="font-bold text-(--coke-red) mb-2 text-sm uppercase">
            Context
          </h5>
          <p className="text-gray-700 text-sm leading-relaxed">
            {activeCase.context}
          </p>
        </div>
        <div>
          <h5 className="font-bold text-(--coke-red) mb-2 text-sm uppercase">
            Complication
          </h5>
          <p className="text-gray-700 text-sm leading-relaxed">
            {activeCase.complication}
          </p>
        </div>
      </div>

      <div className="mb-8 bg-gray-50 p-5 rounded-lg border-l-4 border-(--coke-red)">
        <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
          Your Task
        </h4>
        <p className="font-bold text-gray-900 text-lg">{activeCase.task}</p>
      </div>

      {!revealed ? (
        <button
          onClick={() => setRevealed(true)}
          className="btn-primary w-full"
        >
          Reveal Strategic Solution
        </button>
      ) : (
        <div className="animate-fade-in bg-green-50 p-6 rounded-xl border border-green-100">
          <h4 className="text-xs font-bold text-green-700 uppercase tracking-wider mb-3 flex items-center">
            <Award size={16} className="mr-2" /> Model Executive Answer
          </h4>
          <p className="text-sm text-gray-800 leading-relaxed whitespace-pre-line">
            {activeCase.modelAnswer}
          </p>
        </div>
      )}
    </div>
  );
};

const CokePrepApp = () => {
  const [activeSectionId, setActiveSectionId] = useState<number | null>(null);
  const [activeModule, setActiveModule] = useState<ModuleId>("mod1");
  const [completedSections, setCompletedSections] = useState<number[]>([]);
  const [sectionScores, setSectionScores] = useState<Record<number, number>>(
    {}
  );

  const activeSection = SECTIONS_DATA.find((s) => s.id === activeSectionId);

  const handleSectionComplete = (score: number) => {
    if (activeSectionId) {
      setSectionScores((prev) => ({ ...prev, [activeSectionId]: score }));
      if (!completedSections.includes(activeSectionId)) {
        setCompletedSections((prev) => [...prev, activeSectionId]);
      }
    }
  };

  return (
    <div className="min-h-screen pb-12">
      <Header />

      <main className="coke-container">
        {!activeSection ? (
          <>
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">
                Executive Assessment Dashboard
              </h2>
              <p className="text-gray-500">
                Select a competence domain to begin your evaluation.
              </p>
            </div>
            <SectionGrid
              onSelect={(id) => {
                setActiveSectionId(id);
                setActiveModule("mod1");
              }}
              completedIds={completedSections}
            />
          </>
        ) : (
          <div className="animate-fade-in">
            <button
              onClick={() => setActiveSectionId(null)}
              className="flex items-center text-gray-500 hover:text-(--coke-red) mb-6 font-bold text-sm transition-colors"
            >
              <ArrowLeft size={16} className="mr-1" /> Return to Dashboard
            </button>

            <div className="flex items-center justify-between mb-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div>
                <span className="text-xs font-bold text-(--coke-red) uppercase tracking-wider">
                  Section {activeSection.id}
                </span>
                <h2 className="text-3xl font-bold text-gray-900 mt-1">
                  {activeSection.title}
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  {activeSection.theme}
                </p>
              </div>
              {sectionScores[activeSection.id] !== undefined && (
                <div className="bg-green-50 text-green-800 px-6 py-3 rounded-xl font-bold flex items-center border border-green-100">
                  <Star size={20} className="mr-2 fill-current" />
                  <div className="text-right">
                    <div className="text-xs opacity-70 uppercase">
                      Cognitive Score
                    </div>
                    <div className="text-xl">
                      {sectionScores[activeSection.id]}/10
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
              {[
                { id: "mod1", icon: Brain, label: "Cognitive Challenge" },
                { id: "mod2", icon: Users, label: "Executive Interview" },
                { id: "mod3", icon: BookOpen, label: "Strategic Case" },
              ].map((m) => (
                <ModuleCard
                  key={m.id}
                  icon={m.icon}
                  title={m.label}
                  desc={
                    m.id === "mod1"
                      ? "10 Questions"
                      : m.id === "mod2"
                      ? "Simulation"
                      : "Deep Dive"
                  }
                  active={activeModule === m.id}
                  onClick={() => setActiveModule(m.id as ModuleId)}
                />
              ))}
            </div>

            <div className="coke-card-panel">
              {activeModule === "mod1" && (
                <QuizModule
                  sectionId={activeSection.id}
                  onComplete={handleSectionComplete}
                />
              )}
              {activeModule === "mod2" && (
                <InterviewModule questions={activeSection.mod2} />
              )}
              {activeModule === "mod3" && (
                <CaseModule cases={activeSection.mod3} />
              )}
            </div>
          </div>
        )}
      </main>

      <footer className="text-center text-gray-400 text-sm mt-16 mb-8">
        <p>© 2025 Coca-Cola Prep Hub. Educational Purposes Only.</p>
      </footer>
    </div>
  );
};

export default CokePrepApp;
