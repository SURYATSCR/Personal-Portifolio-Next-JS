import React from 'react';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-emerald-500 selection:text-slate-950">
      
      {/* Hero Section */}
      <header className="max-w-4xl mx-auto px-6 pt-24 pb-12 md:pt-32">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 mb-6 border border-emerald-500/20">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          Available in Newyork City Metropolitan ! 
          
          Open for Relocation !
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-4">
          Surya Chandra Tatireddy
        </h1>
        <p className="text-xl md:text-2xl font-medium text-slate-400 mb-6">
          Professional Full Stack Software Engineer
        </p>
        <p className="text-base md:text-lg text-slate-400 max-w-2xl leading-relaxed mb-8">
          AI-driven Software Engineer with <strong className="text-emerald-400 font-semibold">5.5+ years of experience</strong> building scalable, high-performance enterprise applications in the Financial Services industry. Specializing in Trading, Wealth Management and Investment platforms.
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="https://www.linkedin.com/in/suryat9090" target="_blank" rel="noreferrer" className="px-5 py-2.5 rounded-lg bg-emerald-500 text-slate-950 font-semibold hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20">
            Connect on LinkedIn
          </a>
          <a href="mailto:suryachandra.tscr@gmail.com" className="px-5 py-2.5 rounded-lg border border-slate-800 bg-slate-900 text-slate-300 font-medium hover:bg-slate-800 hover:text-white transition-all">
            Contact Email
          </a>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-4xl mx-auto px-6 py-12 space-y-20">
        
        {/* Professional Impact & Experience */}
        <section>
          <h2 className="text-xs font-bold tracking-widest text-slate-400 uppercase border-b border-slate-900 pb-2 mb-8">
            Proven Industry Impact
          </h2>
          
          <div className="space-y-6">
            {/* BNY Mellon */}
            <div className="bg-slate-900/40 border border-slate-900 p-6 rounded-xl relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
              <div className="flex flex-wrap justify-between items-baseline mb-3 gap-2">
                <div>
                  <h3 className="text-lg font-bold text-white">Bank of New York Mellon</h3>
                  <p className="text-xs text-slate-400">Java Full Stack Engineer • New York City, NY</p>
                </div>
                <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">June 2025 – Present</span>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                Contributed to the Wealth Services Platform at BNY, developing and enhancing applications supporting Alternative Investments, Trading, Unified Managed Accounts (UMA), and Sleeves Management, enabling scalable portfolio management and investment operations for wealth management clients.
              </p>
              <ul className="text-slate-400 text-xs space-y-1.5 list-disc list-inside">
                <li>Built Spring Boot microservices & REST APIs for trade order allocations, settlements, and sleeve rebalancing.</li>
                <li>Developed Angular dashboards for real-time portfolio management on BNY&apos;s Bridge and Wove platforms.</li>
                <li>Explore AI-powered application architectures using Python-FastAPI</li>
                <li>Leveraged AI tools (Claude, Windsurf, Devin) to accelerate refactoring and test generation.</li>
                <li>AI orchestration and MCP (Model Context Protocol) integrations with Splunk, Gitlab, Sonar, JIRA enabling AI-driven Confidence</li>
              </ul>
            </div>

            {/* JPMorgan Chase */}
            <div className="bg-slate-900/40 border border-slate-900 p-6 rounded-xl relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-slate-700 group-hover:bg-emerald-500 transition-colors"></div>
              <div className="flex flex-wrap justify-between items-baseline mb-3 gap-2">
                <div>
                  <h3 className="text-lg font-bold text-white">JPMorgan Chase & Co.</h3>
                  <p className="text-xs text-slate-400">Java Full Stack Developer • Jersey City, NJ</p>
                </div>
                <span className="text-xs font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded-full">Jan 2024 – May 2025</span>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                Engineered high-throughput REST APIs and client-side validation for the Customer Onboarding Lifecycle tool, reducing latency by 20% across Customer Due Diligence (CDD) workflows.
              </p>
              <ul className="text-slate-400 text-xs space-y-1.5 list-disc list-inside">
                <li>Implemented Kafka-based asynchronous error handling for unique customer IDs, boosting processing efficiency by 25%.</li>
                <li>Enhanced Angular-based onboarding interfaces integrated seamlessly with backend microservices.</li>
                <li>Spearheaded monthly zero-downtime global production releases across China and Global environments.</li>
              </ul>
            </div>

            {/* Mastercard */}
            <div className="bg-slate-900/40 border border-slate-900 p-6 rounded-xl relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-slate-700 group-hover:bg-emerald-500 transition-colors"></div>
              <div className="flex flex-wrap justify-between items-baseline mb-3 gap-2">
                <div>
                  <h3 className="text-lg font-bold text-white">Mastercard</h3>
                  <p className="text-xs text-slate-400">SDE Consultant • St. Louis, MO</p>
                </div>
                <span className="text-xs font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded-full">Sep 2022 – Dec 2023</span>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                Architected and deployed microservices on Google Kubernetes Engine (GKE) and Docker for Mastercard Fraud Center, Stand-In, and TRE modules, cutting deployment times by 15%.
              </p>
              <ul className="text-slate-400 text-xs space-y-1.5 list-disc list-inside">
                <li>Built real-time fraud monitoring UIs in Angular & React, improving internal business team operations.</li>
                <li>Integrated AWS S3 for secure document handling and CloudWatch for application observability and log aggregation.</li>
                <li>Refactored core enterprise libraries to increase SonarQube test coverage from 90% to 95%.</li>
              </ul>
            </div>

            {/* ValueLabs */}
            <div className="bg-slate-900/40 border border-slate-900 p-6 rounded-xl relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-slate-700 group-hover:bg-emerald-500 transition-colors"></div>
              <div className="flex flex-wrap justify-between items-baseline mb-3 gap-2">
                <div>
                  <h3 className="text-lg font-bold text-white">ValueLabs</h3>
                  <p className="text-xs text-slate-400">Software Engineer • Hyderabad, India</p>
                </div>
                <span className="text-xs font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded-full">July 2019 – Dec 2020</span>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                Developed and optimized enterprise Java applications using Spring Framework, Maven, and Gradle, achieving a 20% increase in data processing speed after upgrading JDK versions.
              </p>
              <ul className="text-slate-400 text-xs space-y-1.5 list-disc list-inside">
                <li>Provisioned AWS EC2 instances and IAM roles into CI/CD deployment pipelines for cloud transaction processing.</li>
                <li>Created RESTful APIs for user data CRUD operations, accelerating third-party system integrations.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Technical Stack Grid */}
        <section>
          <h2 className="text-xs font-bold tracking-widest text-slate-400 uppercase border-b border-slate-900 pb-2 mb-6">
            Technical Stack
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900/40 border border-slate-900 p-6 rounded-xl">
              <h3 className="text-sm font-bold text-emerald-400 tracking-wider uppercase mb-4">Backend Ecosystem</h3>
              <p className="text-slate-300 leading-relaxed text-sm">
                Java, Spring Boot, Spring MVC, Python, FastAPI, REST APIs, Microservices, Kafka Event-Driven Systems, JUnit.
              </p>
            </div>
            <div className="bg-slate-900/40 border border-slate-900 p-6 rounded-xl">
              <h3 className="text-sm font-bold text-emerald-400 tracking-wider uppercase mb-4">Frontend Engineering</h3>
              <p className="text-slate-300 leading-relaxed text-sm">
                Angular, JavaScript, TypeScript, HTML5, Responsive Single Page Applications (SPAs).
              </p>
            </div>
            <div className="bg-slate-900/40 border border-slate-900 p-6 rounded-xl">
              <h3 className="text-sm font-bold text-emerald-400 tracking-wider uppercase mb-4">Cloud & DevOps</h3>
              <p className="text-slate-300 leading-relaxed text-sm">
                Docker, Kubernetes, Google Kubernetes Engine (GKE), AWS, Jenkins Pipelines, Enterprise Git Operations.
              </p>
            </div>
            <div className="bg-slate-900/40 border border-slate-900 p-6 rounded-xl">
              <h3 className="text-sm font-bold text-emerald-400 tracking-wider uppercase mb-4">Databases</h3>
              <p className="text-slate-300 leading-relaxed text-sm">
                Oracle SQL, MySQL, MongoDB.
              </p>
            </div>
            <div className="bg-slate-900/40 border border-slate-900 p-6 rounded-xl">
              <h3 className="text-sm font-bold text-emerald-400 tracking-wider uppercase mb-4">AI Tools</h3>
              <p className="text-slate-300 leading-relaxed text-sm">
                ClaudeAI, DevinAI, AI-Orchestration, GenAI, MCP-Connections.
              </p>
            </div>
          </div>
        </section>

        {/* Education & Focus */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xs font-bold tracking-widest text-slate-400 uppercase border-b border-slate-900 pb-2 mb-6">
              Education
            </h2>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-white text-sm">Master of Science in Computer Science</h4>
                <p className="text-xs text-slate-400">University of North Texas, USA</p>
              </div>
              <div>
                <h4 className="font-semibold text-white text-sm">Bachelor of Technology in Information Technology</h4>
                <p className="text-xs text-slate-400">Acharya Nagarjuna University, India</p>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-xs font-bold tracking-widest text-slate-400 uppercase border-b border-slate-900 pb-2 mb-6">
              Current Engineering Focus
            </h2>
            <ul className="grid grid-cols-1 gap-2 text-sm font-bold text-green-400">
              <li className="flex items-center gap-2">✔ System Design & Distributed Systems</li>
              <li className="flex items-center gap-2">✔ New AI wave in FinTech: Applied AI, Agentic AI, LLM-powered Apps, RAG, MCP</li>
              <li className="flex items-center gap-2">✔ Accelerated AI-Driven Development</li>
              <li className="flex items-center gap-2">✔ Cloud Native Architectures</li>
            </ul>
          </div>
        </section>

        {/* Philosophy Blockquote */}
        <section className="text-center max-w-xl mx-auto pt-9">
          <blockquote className="text-slate-400 italic font-medium">
            "LETS CONNECT"
          </blockquote>
        </section>

        {/* Simple Footer */}
        <footer className="pt-8 border-t border-slate-900 text-center text-xs text-slate-600">
          <p>© {new Date().getFullYear()} Surya Chandra Reddy • Built with Next.js & Tailwind CSS • Hosted on Vercel</p>
        </footer>
      </main>
    </div>
  );
}
