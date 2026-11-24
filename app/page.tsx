import React from 'react';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900 font-sans antialiased selection:bg-blue-700 selection:text-white">
      
      {/* Hero Section */}
      <header className="max-w-4xl mx-auto px-6 pt-20 pb-14 md:pt-28 border-b border-stone-200/80">
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-blue-50 text-blue-800 mb-7 border border-blue-200/80 shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
          Available in Newyork City Metropolitan ! Open for Relocation !
        </div>

        <h1 className="font-serif text-5xl md:text-6xl font-medium tracking-tight text-stone-950 mb-4">
          Surya Chandra Tatireddy
        </h1>

        <p className="text-lg md:text-xl font-medium text-blue-700 mb-6 tracking-tight">
          Professional Full Stack Software Engineer
        </p>

        <p className="text-base md:text-lg text-stone-600 max-w-2xl leading-relaxed mb-9">
          AI-driven Software Engineer with <strong className="text-stone-950 font-semibold underline decoration-blue-600/40 decoration-2 underline-offset-4">5.5+ years of experience</strong> building scalable, high-performance enterprise applications in the Financial Services industry. Specializing in Trading, Wealth Management and Investment platforms.
        </p>

        <div className="flex flex-wrap gap-3.5">
          <a
            href="https://www.linkedin.com/in/suryat9090"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 rounded-lg bg-stone-950 text-white text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm"
          >
            Connect on LinkedIn
          </a>
          <a
            href="mailto:suryachandra.tscr@gmail.com"
            className="px-6 py-3 rounded-lg border border-stone-300 bg-white text-stone-800 text-sm font-medium hover:border-stone-900 hover:bg-stone-50 transition-colors"
          >
            Contact Email
          </a>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-4xl mx-auto px-6 py-16 space-y-20">
        
        {/* Professional Impact & Experience */}
        <section>
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-xs font-mono font-semibold tracking-widest text-stone-500 uppercase">
              Proven Industry Impact
            </h2>
            <div className="h-px flex-1 bg-stone-200"></div>
          </div>
          
          <div className="space-y-8">
            {/* BNY Mellon */}
            <div className="bg-white border border-stone-200/90 p-7 rounded-2xl shadow-2xs hover:border-blue-300 transition-all relative">
              <div className="flex flex-wrap justify-between items-start mb-4 gap-2">
                <div>
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-xl font-bold text-stone-950">Bank of New York Mellon</h3>
                    <span className="text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-semibold">
                      Current
                    </span>
                  </div>
                  <p className="text-sm text-stone-500 mt-0.5">Java Full Stack Engineer • New York City, NY</p>
                </div>
                <span className="text-xs font-mono text-stone-700 bg-stone-100 px-3 py-1 rounded-md border border-stone-200/80">
                  June 2025 – Present
                </span>
              </div>
              <p className="text-stone-700 text-sm leading-relaxed mb-4">
                Contributed to the Wealth Services Platform at BNY, developing and enhancing applications supporting Alternative Investments, Trading, Unified Managed Accounts (UMA), and Sleeves Management, enabling scalable portfolio management and investment operations for wealth management clients.
              </p>
              <ul className="text-stone-600 text-sm space-y-2 list-disc list-outside ml-4 marker:text-blue-600">
                <li>Built Spring Boot microservices & REST APIs for trade order allocations, settlements, and sleeve rebalancing.</li>
                <li>Developed Angular dashboards for real-time portfolio management on BNY&apos;s Bridge and Wove platforms.</li>
                <li>Explore AI-powered application architectures using Python-FastAPI</li>
                <li>Leveraged AI tools (Claude, Windsurf, Devin) to accelerate refactoring and test generation.</li>
                <li>AI orchestration and MCP (Model Context Protocol) integrations with Splunk, Gitlab, Sonar, JIRA enabling AI-driven Confidence</li>
              </ul>
            </div>

            {/* JPMorgan Chase */}
            <div className="bg-white border border-stone-200/90 p-7 rounded-2xl shadow-2xs hover:border-stone-300 transition-all">
              <div className="flex flex-wrap justify-between items-start mb-4 gap-2">
                <div>
                  <h3 className="text-xl font-bold text-stone-950">JPMorgan Chase & Co.</h3>
                  <p className="text-sm text-stone-500 mt-0.5">Java Full Stack Developer • Jersey City, NJ</p>
                </div>
                <span className="text-xs font-mono text-stone-600 bg-stone-100 px-3 py-1 rounded-md border border-stone-200/80">
                  Jan 2024 – May 2025
                </span>
              </div>
              <p className="text-stone-700 text-sm leading-relaxed mb-4">
                Engineered high-throughput REST APIs and client-side validation for the Customer Onboarding Lifecycle tool, reducing latency by 20% across Customer Due Diligence (CDD) workflows.
              </p>
              <ul className="text-stone-600 text-sm space-y-2 list-disc list-outside ml-4 marker:text-stone-400">
                <li>Implemented Kafka-based asynchronous error handling for unique customer IDs, boosting processing efficiency by 25%.</li>
                <li>Enhanced Angular-based onboarding interfaces integrated seamlessly with backend microservices.</li>
                <li>Spearheaded monthly zero-downtime global production releases across China and Global environments.</li>
              </ul>
            </div>

            {/* Mastercard */}
            <div className="bg-white border border-stone-200/90 p-7 rounded-2xl shadow-2xs hover:border-stone-300 transition-all">
              <div className="flex flex-wrap justify-between items-start mb-4 gap-2">
                <div>
                  <h3 className="text-xl font-bold text-stone-950">Mastercard</h3>
                  <p className="text-sm text-stone-500 mt-0.5">SDE Consultant • St. Louis, MO</p>
                </div>
                <span className="text-xs font-mono text-stone-600 bg-stone-100 px-3 py-1 rounded-md border border-stone-200/80">
                  Sep 2022 – Dec 2023
                </span>
              </div>
              <p className="text-stone-700 text-sm leading-relaxed mb-4">
                Architected and deployed microservices on Google Kubernetes Engine (GKE) and Docker for Mastercard Fraud Center, Stand-In, and TRE modules, cutting deployment times by 15%.
              </p>
              <ul className="text-stone-600 text-sm space-y-2 list-disc list-outside ml-4 marker:text-stone-400">
                <li>Built real-time fraud monitoring UIs in Angular & React, improving internal business team operations.</li>
                <li>Integrated AWS S3 for secure document handling and CloudWatch for application observability and log aggregation.</li>
                <li>Refactored core enterprise libraries to increase SonarQube test coverage from 90% to 95%.</li>
              </ul>
            </div>

            {/* ValueLabs */}
            <div className="bg-white border border-stone-200/90 p-7 rounded-2xl shadow-2xs hover:border-stone-300 transition-all">
              <div className="flex flex-wrap justify-between items-start mb-4 gap-2">
                <div>
                  <h3 className="text-xl font-bold text-stone-950">ValueLabs</h3>
                  <p className="text-sm text-stone-500 mt-0.5">Software Engineer • Hyderabad, India</p>
                </div>
                <span className="text-xs font-mono text-stone-600 bg-stone-100 px-3 py-1 rounded-md border border-stone-200/80">
                  July 2019 – Dec 2020
                </span>
              </div>
              <p className="text-stone-700 text-sm leading-relaxed mb-4">
                Developed and optimized enterprise Java applications using Spring Framework, Maven, and Gradle, achieving a 20% increase in data processing speed after upgrading JDK versions.
              </p>
              <ul className="text-stone-600 text-sm space-y-2 list-disc list-outside ml-4 marker:text-stone-400">
                <li>Provisioned AWS EC2 instances and IAM roles into CI/CD deployment pipelines for cloud transaction processing.</li>
                <li>Created RESTful APIs for user data CRUD operations, accelerating third-party system integrations.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Technical Stack Grid */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-xs font-mono font-semibold tracking-widest text-stone-500 uppercase">
              Technical Stack
            </h2>
            <div className="h-px flex-1 bg-stone-200"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-white border border-stone-200/90 p-6 rounded-xl">
              <h3 className="text-xs font-mono font-bold text-blue-700 tracking-wider uppercase mb-3">Backend Ecosystem</h3>
              <p className="text-stone-700 leading-relaxed text-sm">
                Java, Spring Boot, Spring MVC, Python, FastAPI, REST APIs, Microservices, Kafka Event-Driven Systems, JUnit.
              </p>
            </div>
            <div className="bg-white border border-stone-200/90 p-6 rounded-xl">
              <h3 className="text-xs font-mono font-bold text-blue-700 tracking-wider uppercase mb-3">Frontend Engineering</h3>
              <p className="text-stone-700 leading-relaxed text-sm">
                Angular, JavaScript, TypeScript, HTML5, Responsive Single Page Applications (SPAs).
              </p>
            </div>
            <div className="bg-white border border-stone-200/90 p-6 rounded-xl">
              <h3 className="text-xs font-mono font-bold text-blue-700 tracking-wider uppercase mb-3">Cloud & DevOps</h3>
              <p className="text-stone-700 leading-relaxed text-sm">
                Docker, Kubernetes, Google Kubernetes Engine (GKE), AWS, Jenkins Pipelines, Enterprise Git Operations.
              </p>
            </div>
            <div className="bg-white border border-stone-200/90 p-6 rounded-xl">
              <h3 className="text-xs font-mono font-bold text-blue-700 tracking-wider uppercase mb-3">Databases</h3>
              <p className="text-stone-700 leading-relaxed text-sm">
                Oracle SQL, MySQL, MongoDB.
              </p>
            </div>
            <div className="bg-white border border-stone-200/90 p-6 rounded-xl md:col-span-2">
              <h3 className="text-xs font-mono font-bold text-blue-700 tracking-wider uppercase mb-3">AI Tools</h3>
              <p className="text-stone-700 leading-relaxed text-sm">
                ClaudeAI, DevinAI, AI-Orchestration, GenAI, MCP-Connections.
              </p>
            </div>
          </div>
        </section>

        {/* Education & Focus */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-2">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <h2 className="text-xs font-mono font-semibold tracking-widest text-stone-500 uppercase">
                Education
              </h2>
              <div className="h-px flex-1 bg-stone-200"></div>
            </div>
            <div className="space-y-5">
              <div className="border-l-2 border-blue-600 pl-4">
                <h4 className="font-semibold text-stone-950 text-sm">Master of Science in Computer Science</h4>
                <p className="text-xs text-stone-500 mt-0.5">University of North Texas, USA</p>
              </div>
              <div className="border-l-2 border-stone-300 pl-4">
                <h4 className="font-semibold text-stone-950 text-sm">Bachelor of Technology in Information Technology</h4>
                <p className="text-xs text-stone-500 mt-0.5">Acharya Nagarjuna University, India</p>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-4 mb-6">
              <h2 className="text-xs font-mono font-semibold tracking-widest text-stone-500 uppercase">
                Current Engineering Focus
              </h2>
              <div className="h-px flex-1 bg-stone-200"></div>
            </div>
            <ul className="space-y-3 text-sm font-medium text-stone-800">
              <li className="flex items-start gap-2.5">
                <span className="text-blue-700 font-bold">→</span>
                <span>System Design & Distributed Systems</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-blue-700 font-bold">→</span>
                <span>New AI wave in FinTech: Applied AI, Agentic AI, LLM-powered Apps, RAG, MCP</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-blue-700 font-bold">→</span>
                <span>Accelerated AI-Driven Development</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-blue-700 font-bold">→</span>
                <span>Cloud Native Architectures</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Philosophy Blockquote */}
        <section className="text-center max-w-xl mx-auto pt-8">
          <blockquote className="font-serif italic text-2xl text-stone-700 tracking-wide">
            &ldquo;LETS CONNECT&rdquo;
          </blockquote>
        </section>

        {/* Simple Footer */}
        <footer className="pt-8 border-t border-stone-200 text-center text-xs text-stone-500">
          <p>© {new Date().getFullYear()} Surya Chandra Reddy • Built with Next.js & Tailwind CSS • Hosted on Vercel</p>
        </footer>
      </main>
    </div>
  );
}
