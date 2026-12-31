import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

// Keep in sync with resume/resume.html (source of public/resume.pdf).
type Role = {
  title: string
  org: string
  dates: string
  bullets: string[]
  current?: boolean
}

const roles: Role[] = [
  {
    title: "Senior Member of Technical Staff",
    org: "Oracle Health and AI - Pharmacies",
    dates: "April 2025 - Present",
    current: true,
    bullets: [
      "Built production LLM agents on LangChain Deep Agents for 60 internal pharmaceutical researchers, processing ~300 DailyMed SPL documents/month and cutting first-draft creation from ~8 hours to 2 minutes",
      "Built MLflow LLM-as-judge evaluations to score agent output and compare prompt and model changes before release",
      "Built a RAG prototype that researchers use to query source documents in natural language during review",
      "Architected containerized services on Kubernetes with Terraform, OCI GenAI, Object Storage, Vault, key-value storage, and managed workflows; own infrastructure and application releases",
    ],
  },
  {
    title: "Software Engineer II",
    org: "Microsoft - Copilot Studio",
    dates: "June 2024 - March 2025",
    bullets: [
      "Implemented slot filling for AI Plugins, using conversation context to build connector requests in multi-turn agent flows",
      "Led a cross-team initiative that cut active Customer Reported Incidents by 20% and set up triage and prioritization processes adopted across the org",
    ],
  },
  {
    title: "Software Engineer → Software Engineer II",
    org: "Microsoft - Azure Cost Management",
    dates: "May 2021 - June 2024",
    bullets: [
      "Owned synchronous Cost Management APIs handling up to 5M requests/day; designed an async path on Durable Functions and Blob Storage for large customers exceeding synchronous limits",
      "Led shared authorization and rate-limiting packages adopted by 15 services handling tens of millions of requests/day",
      "Improved reliability by migrating SQL-based shard routing to microservices; built job-queuing services on Azure Functions and Service Bus",
      "Automated deployments across test, canary, and multi-tenant production; served as primary contact and code reviewer for co-development teams in India",
    ],
  },
  {
    title: "Software Engineer Intern",
    org: "Microsoft - Azure Cost Management, Azure Marketplace, Windows",
    dates: "2018 - 2020",
    bullets: [],
  },
]

const skills = [
  "LangChain Deep Agents",
  "OpenAI & Claude APIs",
  "RAG",
  "MCP",
  "MLflow LLM Evaluation",
  "Human-in-the-Loop Systems",
  "Kubernetes",
  "Terraform",
  "Azure",
  "OCI",
  "Cloudflare",
  "Vercel",
  "Postgres",
  "Java",
  "TypeScript",
  "Python",
  "C#",
  "Next.js",
  "React Native",
  "Spanish (Fluent)",
]

const certifications = [
  "Anthropic: Building with the Claude API (Apr 2026)",
  "Anthropic: Claude Code in Action (Mar 2026)",
  "Anthropic: Claude 101 (Mar 2026)",
]

export function Experience() {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 scroll-mt-20">
      <div className="container mx-auto max-w-5xl">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold">Work Experience</h2>
          <Button size="sm" variant="outline" asChild>
            <a href="/resume.pdf" download="Matt_Eberhart_Resume.pdf">
              <Download className="mr-2 h-4 w-4" />
              Download Resume
            </a>
          </Button>
        </div>

        <div className="space-y-6">
          {roles.map((role) => (
            <div
              key={`${role.org}-${role.dates}`}
              className={`border-l-2 pl-4 ${role.current ? "border-primary" : "border-muted"}`}
            >
              <div className="flex items-start justify-between gap-4 mb-2">
                <div>
                  <h4 className="font-semibold">{role.title}</h4>
                  <p className="text-muted-foreground">{role.org}</p>
                </div>
                <span className="text-sm text-muted-foreground whitespace-nowrap">{role.dates}</span>
              </div>
              {role.bullets.length > 0 && (
                <ul className="text-sm text-muted-foreground leading-relaxed space-y-1 list-disc list-inside">
                  {role.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 space-y-8">
          <div>
            <h3 className="text-xl font-semibold mb-4">Education</h3>
            <div className="border-l-2 border-accent pl-4">
              <div className="flex items-start justify-between gap-4 mb-2">
                <div>
                  <h4 className="font-semibold">Virginia Polytechnic Institute and State University</h4>
                  <p className="text-muted-foreground">Bachelor of Arts in Spanish</p>
                </div>
                <span className="text-sm text-muted-foreground whitespace-nowrap">2016 - 2021</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">Minors in Computer Science and Mathematics</p>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Certifications</h3>
            <ul className="text-sm text-muted-foreground leading-relaxed space-y-1 list-disc list-inside">
              {certifications.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span key={skill} className="px-3 py-1 bg-muted rounded-full text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
