import React from 'react';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#07070D] text-zinc-100 font-sans antialiased relative overflow-hidden selection:bg-fuchsia-500 selection:text-white">
      
      {/* Vibrant Ambient Background Spotlights */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-violet-600/20 blur-[130px]" />
        <div className="absolute top-1/4 -right-40 w-[450px] h-[450px] rounded-full bg-cyan-500/15 blur-[130px]" />
        <div className="absolute bottom-0 left-1/3 w-[500px] h-[400px] rounded-full bg-fuchsia-600/15 blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-20 space-y-20">
        
        {/* BENTO HERO SECTION (Split 12-Col Grid) */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Main Intro Card (7 Cols) */}
          <div className="lg:col-span-7 rounded-3xl bg-zinc-900/70 backdrop-blur-xl border border-white/10 p-8 md:p-10 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-gradient-to-r from-violet-500/20 to-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/30 mb-7">
                <span className="w-2 h-2 rounded-full bg-fuchsia-400 animate-ping" />
                Available in Newyork City Metropolitan ! Open for Relocation !
              </div>

              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.08] mb-4">
                <span className="bg-gradient-to-r from-white via-violet-200 to-cyan-200 bg-clip-text text-transparent">
                  Surya Chandra Tatireddy
                </span>
              </h1>

              <p className="font-display text-lg md:text-xl font-semibold text-cyan-400 mb-6">
                Professional Full Stack Software Engineer
              </p>

              <p className="text-base text-zinc-300 leading-relaxed mb-8">
                AI-driven Software Engineer with{' '}
                <strong className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-400 font-bold">
                  5.5+ years of experience
                </strong>{' '}
                building scalable, high-performance enterprise applications in the Financial Services industry. Specializing in Trading, Wealth Management and Investment platforms.
              </p>
            </div>

            <div className="flex flex-wrap gap-3.5 pt-2">
              <a
                href="https://www.linkedin.com/in/suryat9090"
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600 text-white text-sm font-semibold hover:opacity-95 hover:scale-[1.02] transition-all shadow-lg shadow-fuchsia-600/25"
              >
                Connect on LinkedIn
              </a>
              <a
                href="mailto:suryachandra.tscr@gmail.com"
                className="px-6 py-3 rounded-xl bg-white/5 border border-white/15 text-zinc-100 text-sm font-semibold hover:bg-white/10 hover:border-cyan-400/50 transition-all"
              >
                Contact Email
              </a>
            </div>
          </div>

          {/* Right Bento Column: Current Engineering Focus + Education (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Current Engineering Focus Card */}
            <div className="flex-1 rounded-3xl bg-gradient-to-br from-violet-950/60 via-zinc-900/80 to-cyan-950/50 backdrop-blur-xl border border-violet-500/25 p-7 shadow-xl">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-mono text-xs font-bold tracking-widest uppercase text-cyan-300">
                  Current Engineering Focus
                </h2>
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
              </div>
              <ul className="space-y-3 text-sm font-medium text-zinc-100">
                <li className="flex items-start gap-3 p-2.5 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-fuchsia-400 font-bold">✔</span>
                  <span>System Design & Distributed Systems</span>
                </li>
                <li className="flex items-start gap-3 p-2.5 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-cyan-400 font-bold">✔</span>
                  <span>New AI wave in FinTech: Applied AI, Agentic AI, LLM-powered Apps, RAG, MCP</span>
                </li>
                <li className="flex items-start gap-3 p-2.5 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-amber-400 font-bold">✔</span>
                  <span>Accelerated AI-Driven Development</span>
                </li>
                <li className="flex items-start gap-3 p-2.5 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-emerald-400 font-bold">✔</span>
                  <span>Cloud Native Architectures</span>
                </li>
              </ul>
            </div>

            {/* Compact Education Bento Tile */}
            <div className="rounded-3xl bg-zinc-900/70 backdrop-blur-xl border border-white/10 p-6">
              <h2 className="font-mono text-xs font-bold tracking-widest uppercase text-amber-300 mb-4">
                Education
              </h2>
              <div className="space-y-3.5">
                <div className="pl-3.5 border-l-2 border-amber-400">
                  <h4 className="font-semibold text-white text-sm">Master of Science in Computer Science</h4>
                  <p className="text-xs text-zinc-400">University of North Texas, USA</p>
                </div>
                <div className="pl-3.5 border-l-2 border-violet-400">
                  <h4 className="font-semibold text-white text-sm">Bachelor of Technology in Information Technology</h4>
                  <p className="text-xs text-zinc-400">Acharya Nagarjuna University, India</p>
                </div>
              </div>
            </div>

          </div>
        </header>

        {/* TECHNICAL STACK BENTO MOSAIC */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white">
              Technical Stack
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-violet-500/40 via-cyan-500/40 to-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
            {/* Backend Ecosystem (3 Cols) */}
            <div className="md:col-span-3 rounded-2xl bg-gradient-to-br from-violet-500/15 to-zinc-900/90 border border-violet-500/30 p-6 hover:border-violet-400 transition-all">
              <span className="inline-block font-mono text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-violet-500/20 text-violet-300 mb-3">
                Backend Ecosystem
              </span>
              <p className="text-zinc-200 leading-relaxed text-sm">
                Java, Spring Boot, Spring MVC, Python, FastAPI, REST APIs, Microservices, Kafka Event-Driven Systems, JUnit.
              </p>
            </div>

            {/* Frontend Engineering (3 Cols) */}
            <div className="md:col-span-3 rounded-2xl bg-gradient-to-br from-cyan-500/15 to-zinc-900/90 border border-cyan-500/30 p-6 hover:border-cyan-400 transition-all">
              <span className="inline-block font-mono text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-cyan-500/20 text-cyan-300 mb-3">
                Frontend Engineering
              </span>
              <p className="text-zinc-200 leading-relaxed text-sm">
                Angular, JavaScript, TypeScript, HTML5, Responsive Single Page Applications (SPAs).
              </p>
            </div>

            {/* Cloud & DevOps (2 Cols) */}
            <div className="md:col-span-2 rounded-2xl bg-gradient-to-br from-amber-500/15 to-zinc-900/90 border border-amber-500/30 p-6 hover:border-amber-400 transition-all">
              <span className="inline-block font-mono text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-amber-500/20 text-amber-300 mb-3">
                Cloud & DevOps
              </span>
              <p className="text-zinc-200 leading-relaxed text-sm">
                Docker, Kubernetes, Google Kubernetes Engine (GKE), AWS, Jenkins Pipelines, Enterprise Git Operations.
              </p>
            </div>

            {/* Databases (2 Cols) */}
            <div className="md:col-span-2 rounded-2xl bg-gradient-to-br from-emerald-500/15 to-zinc-900/90 border border-emerald-500/30 p-6 hover:border-emerald-400 transition-all">
              <span className="inline-block font-mono text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 mb-3">
                Databases
              </span>
              <p className="text-zinc-200 leading-relaxed text-sm">
                Oracle SQL, MySQL, MongoDB.
              </p>
            </div>

            {/* AI Tools (2 Cols) */}
            <div className="md:col-span-2 rounded-2xl bg-gradient-to-br from-fuchsia-500/15 to-zinc-900/90 border border-fuchsia-500/30 p-6 hover:border-fuchsia-400 transition-all">
              <span className="inline-block font-mono text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-fuchsia-500/20 text-fuchsia-300 mb-3">
                AI Tools
              </span>
              <p className="text-zinc-200 leading-relaxed text-sm">
                ClaudeAI, DevinAI, AI-Orchestration, GenAI, MCP-Connections.
              </p>
            </div>
          </div>
        </section>

        {/* PROVEN INDUSTRY IMPACT (Featured Spotlight + 3-Column Bento Grid) */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white">
              Proven Industry Impact
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-fuchsia-500/40 via-amber-500/40 to-transparent" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* BNY Mellon - Full Width Featured Card */}
            <div className="lg:col-span-3 rounded-3xl bg-gradient-to-r from-violet-950/60 via-zinc-900/90 to-fuchsia-950/40 border border-violet-500/35 p-7 md:p-8 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400" />
              <div className="flex flex-wrap justify-between items-start mb-4 gap-3">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">Bank of New York Mellon</h3>
                  <p className="text-sm text-violet-300 font-medium mt-0.5">Java Full Stack Engineer • New York City, NY</p>
                </div>
                <span className="text-xs font-mono font-semibold text-fuchsia-200 bg-fuchsia-500/20 px-3.5 py-1.5 rounded-full border border-fuchsia-400/30">
                  June 2025 – Present
                </span>
              </div>
              <p className="text-zinc-200 text-sm md:text-base leading-relaxed mb-5">
                Contributed to the Wealth Services Platform at BNY, developing and enhancing applications supporting Alternative Investments, Trading, Unified Managed Accounts (UMA), and Sleeves Management, enabling scalable portfolio management and investment operations for wealth management clients.
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-zinc-300 text-xs md:text-sm">
                <li className="flex items-start gap-2.5 bg-white/5 p-3 rounded-xl border border-white/5">
                  <span className="text-fuchsia-400 font-bold">•</span>
                  <span>Built Spring Boot microservices & REST APIs for trade order allocations, settlements, and sleeve rebalancing.</span>
                </li>
                <li className="flex items-start gap-2.5 bg-white/5 p-3 rounded-xl border border-white/5">
                  <span className="text-cyan-400 font-bold">•</span>
                  <span>Developed Angular dashboards for real-time portfolio management on BNY&apos;s Bridge and Wove platforms.</span>
                </li>
                <li className="flex items-start gap-2.5 bg-white/5 p-3 rounded-xl border border-white/5">
                  <span className="text-violet-400 font-bold">•</span>
                  <span>Explore AI-powered application architectures using Python-FastAPI</span>
                </li>
                <li className="flex items-start gap-2.5 bg-white/5 p-3 rounded-xl border border-white/5">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>Leveraged AI tools (Claude, Windsurf, Devin) to accelerate refactoring and test generation.</span>
                </li>
                <li className="md:col-span-2 flex items-start gap-2.5 bg-white/5 p-3 rounded-xl border border-white/5">
                  <span className="text-emerald-400 font-bold">•</span>
                  <span>AI orchestration and MCP (Model Context Protocol) integrations with Splunk, Gitlab, Sonar, JIRA enabling AI-driven Confidence</span>
                </li>
              </ul>
            </div>

            {/* JPMorgan Chase */}
            <div className="rounded-3xl bg-zinc-900/80 border border-cyan-500/25 p-6 flex flex-col justify-between hover:border-cyan-400/60 transition-all relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-blue-600" />
              <div>
                <span className="inline-block text-[11px] font-mono text-cyan-300 bg-cyan-500/15 px-2.5 py-1 rounded-full border border-cyan-500/25 mb-3">
                  Jan 2024 – May 2025
                </span>
                <h3 className="font-display text-xl font-bold text-white">JPMorgan Chase & Co.</h3>
                <p className="text-xs text-cyan-300/90 mt-0.5 mb-4">Java Full Stack Developer • Jersey City, NJ</p>
                <p className="text-zinc-300 text-sm leading-relaxed mb-4">
                  Engineered high-throughput REST APIs and client-side validation for the Customer Onboarding Lifecycle tool, reducing latency by 20% across Customer Due Diligence (CDD) workflows.
                </p>
              </div>
              <ul className="text-zinc-400 text-xs space-y-2 list-disc list-outside ml-4 marker:text-cyan-400 pt-3 border-t border-white/10">
                <li>Implemented Kafka-based asynchronous error handling for unique customer IDs, boosting processing efficiency by 25%.</li>
                <li>Enhanced Angular-based onboarding interfaces integrated seamlessly with backend microservices.</li>
                <li>Spearheaded monthly zero-downtime global production releases across China and Global environments.</li>
              </ul>
            </div>

            {/* Mastercard */}
            <div className="rounded-3xl bg-zinc-900/80 border border-amber-500/25 p-6 flex flex-col justify-between hover:border-amber-400/60 transition-all relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 to-orange-600" />
              <div>
                <span className="inline-block text-[11px] font-mono text-amber-300 bg-amber-500/15 px-2.5 py-1 rounded-full border border-amber-500/25 mb-3">
                  Sep 2022 – Dec 2023
                </span>
                <h3 className="font-display text-xl font-bold text-white">Mastercard</h3>
                <p className="text-xs text-amber-300/90 mt-0.5 mb-4">SDE Consultant • St. Louis, MO</p>
                <p className="text-zinc-300 text-sm leading-relaxed mb-4">
                  Architected and deployed microservices on Google Kubernetes Engine (GKE) and Docker for Mastercard Fraud Center, Stand-In, and TRE modules, cutting deployment times by 15%.
                </p>
              </div>
              <ul className="text-zinc-400 text-xs space-y-2 list-disc list-outside ml-4 marker:text-amber-400 pt-3 border-t border-white/10">
                <li>Built real-time fraud monitoring UIs in Angular & React, improving internal business team operations.</li>
                <li>Integrated AWS S3 for secure document handling and CloudWatch for application observability and log aggregation.</li>
                <li>Refactored core enterprise libraries to increase SonarQube test coverage from 90% to 95%.</li>
              </ul>
            </div>

            {/* ValueLabs */}
            <div className="rounded-3xl bg-zinc-900/80 border border-emerald-500/25 p-6 flex flex-col justify-between hover:border-emerald-400/60 transition-all relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-400 to-teal-600" />
              <div>
                <span className="inline-block text-[11px] font-mono text-emerald-300 bg-emerald-500/15 px-2.5 py-1 rounded-full border border-emerald-500/25 mb-3">
                  July 2019 – Dec 2020
                </span>
                <h3 className="font-display text-xl font-bold text-white">ValueLabs</h3>
                <p className="text-xs text-emerald-300/90 mt-0.5 mb-4">Software Engineer • Hyderabad, India</p>
                <p className="text-zinc-300 text-sm leading-relaxed mb-4">
                  Developed and optimized enterprise Java applications using Spring Framework, Maven, and Gradle, achieving a 20% increase in data processing speed after upgrading JDK versions.
                </p>
              </div>
              <ul className="text-zinc-400 text-xs space-y-2 list-disc list-outside ml-4 marker:text-emerald-400 pt-3 border-t border-white/10">
                <li>Provisioned AWS EC2 instances and IAM roles into CI/CD deployment pipelines for cloud transaction processing.</li>
                <li>Created RESTful APIs for user data CRUD operations, accelerating third-party system integrations.</li>
              </ul>
            </div>

          </div>
        </section>

        {/* Vibrant CTA Banner */}
        <section className="rounded-3xl bg-gradient-to-r from-violet-600/20 via-fuchsia-600/20 to-cyan-600/20 border border-white/15 p-10 text-center">
          <blockquote className="font-display text-2xl md:text-3xl font-bold tracking-wider bg-gradient-to-r from-violet-300 via-fuchsia-200 to-cyan-300 bg-clip-text text-transparent">
            &ldquo;LETS CONNECT&rdquo;
          </blockquote>
        </section>

        {/* Footer */}
        <footer className="pt-6 border-t border-white/10 text-center text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} Surya Chandra Reddy • Built with Next.js & Tailwind CSS • Hosted on Vercel</p>
        </footer>
      </div>
    </div>
  );
}
