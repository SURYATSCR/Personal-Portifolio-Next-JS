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
          Professional Java Full Stack Engineer
        </p>
        <p className="text-base md:text-lg text-slate-400 max-w-2xl leading-relaxed mb-8">
          Software Engineer with <strong className="text-emerald-400 font-semibold">5.5+ years of experience</strong> building scalable, high-performance enterprise applications in the Financial Services industry. Specializing in Wealth Management and Investment platforms.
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
            {/* Detailed BNY Highlight */}
            <div className="bg-slate-900/40 border border-slate-900 p-6 rounded-xl relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
              <div className="flex flex-wrap justify-between items-baseline mb-3 gap-2">
                <h3 className="text-lg font-bold text-white">BNY Mellon</h3>
                <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">Featured Focus</span>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Contributed to the Wealth Services Platform at BNY, developing and enhancing applications supporting Alternative Investments, Trading, Unified Managed Accounts (UMA), and Sleeves Management, enabling scalable portfolio management and investment operations for wealth management clients.
              </p>
            </div>

            {/* Other Enterprise Partners */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {['JPMorgan Chase', 'Mastercard', 'ValueLabs'].map((company) => (
                <div key={company} className="bg-slate-900/20 border border-slate-900 p-4 rounded-xl flex items-center justify-center">
                  <span className="font-semibold text-slate-400 tracking-wide text-sm">{company}</span>
                </div>
              ))}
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
                Java, Spring Boot, Spring MVC, REST APIs, Microservices Architecture, Kafka Event-Driven Systems, JUnit, Mockito.
              </p>
            </div>
            <div className="bg-slate-900/40 border border-slate-900 p-6 rounded-xl">
              <h3 className="text-sm font-bold text-emerald-400 tracking-wider uppercase mb-4">Frontend Engineering</h3>
              <p className="text-slate-300 leading-relaxed text-sm">
                Angular, JavaScript, TypeScript, HTML5, CSS3, Responsive Single Page Applications (SPAs).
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
                Oracle Database, MySQL, MongoDB.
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
            <ul className="grid grid-cols-1 gap-2 text-sm text-slate-400">
              <li className="flex items-center gap-2">✔ System Design & Distributed Systems</li>
              <li className="flex items-center gap-2">✔ Cloud Native Architecture</li>
              <li className="flex items-center gap-2">✔ High Performance Java Optimizations</li>
            </ul>
          </div>
        </section>

        {/* Philosophy Blockquote */}
        <section className="text-center max-w-xl mx-auto pt-8">
          <blockquote className="text-slate-400 italic font-medium">
            "Building reliable software that solves real business problems."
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
