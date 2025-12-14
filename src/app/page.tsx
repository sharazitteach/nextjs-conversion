import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'AI Workflow Automation Platform & Tools - n8n',
  description: 'n8n is a workflow automation platform that uniquely combines AI capabilities with business process automation, giving technical teams the flexibility of code with the speed of no-code.',
  openGraph: {
    title: 'n8n.io - AI workflow automation tool',
    description: 'n8n is a free and source-available workflow automation tool',
    url: 'https://n8n.io/',
    type: 'website',
  },
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0e0918] text-[#c4bbd3] font-sans selection:bg-[#ff6d5a] selection:text-white">
      {/* Announcement Bar */}
      <div className="relative z-50 bg-[#ff6d5a] text-white px-4 py-2 text-center text-sm font-medium">
        <div className="flex items-center justify-center gap-2">
          <span>Go from prompt to possibility with AI Workflow Builder [Beta]</span>
          <a href="#" className="underline hover:text-white/80">Learn how</a>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#0e0918]/80 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link href="/" className="flex items-center gap-2">
                <span className="sr-only">n8n</span>
                <svg width="46" height="24" viewBox="0 0 46 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#ff6d5a]">
                  <path d="M12.6316 2.37872V5.15234H11.2383V16.6523H8.38867V8.16992C8.38867 6.46484 7.62695 5.51562 6.10352 5.51562C4.30469 5.51562 3.40234 6.74609 3.40234 9.17773V16.6523H0.552734V5.15234H1.94531V7.07227C2.69531 5.86719 3.90625 5.15234 5.57812 5.15234C8.16016 5.15234 9.77344 6.13672 10.4355 8.16992C11.1914 6.13672 12.8047 5.15234 15.3867 5.15234C17.0586 5.15234 18.2695 5.86719 19.0195 7.07227V5.15234H20.4121V16.6523H17.5625V9.17773C17.5625 6.74609 16.6602 5.51562 14.8613 5.51562C13.3379 5.51562 12.5762 6.46484 12.5762 8.16992V9.06445L12.6316 9.06445V2.37872Z" fill="currentColor" />
                  <path d="M23.6309 6.76172C22.2598 6.76172 21.3691 7.64062 21.3691 9.04688C21.3691 10.4531 22.2598 11.332 23.6309 11.332C25.002 11.332 25.8926 10.4531 25.8926 9.04688C25.8926 7.64062 25.002 6.76172 23.6309 6.76172ZM23.6309 16.8926C21.1465 16.8926 19.5527 15.8965 18.8848 13.916V16.6523H17.4922V5.15234H20.3418V13.8457C20.3418 15.5508 21.1035 16.5293 22.627 16.5293C24.4258 16.5293 25.3281 15.2988 25.3281 12.8672V9.04688C25.3281 6.32422 23.9688 4.90625 21.252 4.90625C19.7871 4.90625 18.6621 5.375 17.8848 6.32422V9.22461C18.4238 7.74609 19.6641 6.80859 21.252 6.80859C23.0801 6.80859 23.9941 7.82812 23.9941 9.87891V10.9922C23.8769 10.9688 23.7598 10.9688 23.6309 10.9688C21.498 10.9688 20.3418 9.94922 20.3418 8.16992V5.15234H18.9492V12.8672C18.9492 15.8965 20.25 17.2559 22.8496 17.2559C24.4316 17.2559 25.6621 16.6348 26.541 15.4277V16.6523H27.9336V5.15234H25.084V13.916C25.084 15.8965 23.6309 16.8926 23.6309 16.8926Z" fill="#8d84a8" />
                  <path d="M37.7773 8.16992C37.7773 6.46484 37.0156 5.51562 35.4922 5.51562C33.6934 5.51562 32.791 6.74609 32.791 9.17773V16.6523H29.9414V5.15234H31.334V7.07227C32.084 5.86719 33.2949 5.15234 34.9668 5.15234C37.5488 5.15234 39.1621 6.13672 39.8242 8.16992V16.6523H36.9746V9.17773C36.9746 6.74609 36.0723 5.51562 34.2734 5.51562C32.75 5.51562 31.9883 6.46484 31.9883 8.16992V16.6523H29.1387V5.15234H30.5312V7.07227C31.2812 5.86719 32.4922 5.15234 34.1641 5.15234C36.7461 5.15234 38.3594 6.13672 39.0215 8.16992V16.6523H36.1719V9.17773C36.1719 8.65039 36.0195 8.23438 35.75 7.94727L42.2207 16.6523H45.0684V5.15234H42.2188V13.5645L35.75 4.85938H32.9004V8.16992H37.7773Z" fill="currentColor" />
                </svg>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link href="#" className="text-sm font-medium hover:text-[#ff6d5a] transition-colors">Product</Link>
              <Link href="#" className="text-sm font-medium hover:text-[#ff6d5a] transition-colors">Solutions</Link>
              <Link href="#" className="text-sm font-medium hover:text-[#ff6d5a] transition-colors">Integrations</Link>
              <Link href="#" className="text-sm font-medium hover:text-[#ff6d5a] transition-colors">Docs</Link>
              <Link href="#" className="text-sm font-medium hover:text-[#ff6d5a] transition-colors">Pricing</Link>
            </div>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <Link href="#" className="text-sm font-medium hover:text-white transition-colors">Sign in</Link>
              <Link href="#" className="bg-[#ff6d5a] hover:bg-[#ff6d5a]/90 text-white px-4 py-2 rounded-lg text-sm font-bold transition-all shadow-[0_0_15px_rgba(255,109,90,0.3)] hover:shadow-[0_0_25px_rgba(255,109,90,0.5)]">
                Get started
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button className="text-white">
                <span className="sr-only">Open menu</span>
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="pt-20 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

          <div className="text-center max-w-4xl mx-auto z-10 relative">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
              The world's best <br />
              <span className="text-[#ff6d5a]">workflow automation</span> platform
            </h1>
            <p className="text-lg md:text-xl text-[#c4bbd3] mb-10 max-w-2xl mx-auto leading-relaxed">
              n8n gives technical teams the flexibility of code, with the speed of no-code. Integrate with everything.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
              <Link href="#" className="w-full sm:w-auto bg-[#ff6d5a] hover:bg-[#ff6d5a]/90 text-white px-8 py-4 rounded-xl text-md font-bold transition-all shadow-[0_0_20px_rgba(255,109,90,0.4)] hover:shadow-[0_0_30px_rgba(255,109,90,0.6)]">
                Get started
              </Link>
              <Link href="#" className="w-full sm:w-auto bg-white/5 hover:bg-white/10 text-white px-8 py-4 rounded-xl text-md font-bold transition-all border border-white/10 hover:border-white/20 backdrop-blur-sm">
                Watch demo
              </Link>
            </div>
          </div>

          {/* Hero Visual/Image */}
          <div className="relative mt-8 rounded-xl border border-white/10 bg-[#1b1728]/50 overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-b from-[#ff6d5a]/5 to-transparent opacity-50 pointer-events-none"></div>
            {/* Abstract placeholder for the workflow editor */}
            <div className="aspect-[16/9] w-full flex items-center justify-center relative">
              <div className="absolute inset-0 bg-[url('https://n8n.io/_nuxt/hero-bg.D8k2zM5U.svg')] bg-cover bg-center opacity-30"></div>
              <div className="z-10 text-center p-8">
                <div className="inline-block p-4 rounded-full bg-[#ff6d5a]/20 mb-4 animate-pulse">
                  <div className="w-4 h-4 bg-[#ff6d5a] rounded-full"></div>
                </div>
                <p className="text-white/50 text-sm">Interactive Workflow Editor Visual</p>
              </div>

              {/* Mock Nodes */}
              <div className="absolute top-1/4 left-1/4 w-48 h-24 bg-[#2d2838] rounded-lg border border-white/10 flex items-center p-4 gap-3 shadow-lg transform -rotate-2 hover:rotate-0 transition-transform">
                <div className="w-10 h-10 bg-green-500 rounded flex items-center justify-center text-white font-bold text-xs">Sheet</div>
                <div className="text-xs text-white">
                  <div className="font-bold">Google Sheets</div>
                  <div className="text-[#c4bbd3]">Read Data</div>
                </div>
              </div>

              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-24 bg-[#2d2838] rounded-lg border border-white/10 flex items-center p-4 gap-3 shadow-lg z-20">
                <div className="w-10 h-10 bg-blue-500 rounded flex items-center justify-center text-white font-bold text-xs">AI</div>
                <div className="text-xs text-white">
                  <div className="font-bold">OpenAI</div>
                  <div className="text-[#c4bbd3]">Generate Text</div>
                </div>
              </div>

              <div className="absolute bottom-1/4 right-1/4 w-48 h-24 bg-[#2d2838] rounded-lg border border-white/10 flex items-center p-4 gap-3 shadow-lg transform rotate-2 hover:rotate-0 transition-transform">
                <div className="w-10 h-10 bg-[#ff6d5a] rounded flex items-center justify-center text-white font-bold text-xs">n8n</div>
                <div className="text-xs text-white">
                  <div className="font-bold">Webhook</div>
                  <div className="text-[#c4bbd3]">Post Data</div>
                </div>
              </div>

              {/* Connecting Lines (Mock) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30" stroke="white" strokeWidth="2">
                <path d="M300 200 Q 400 300 500 350" fill="none" />
                <path d="M700 350 Q 800 400 900 450" fill="none" />
              </svg>

            </div>
          </div>

          {/* Trusted By */}
          <div className="mt-20 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#c4bbd3]/60 mb-8">Trusted by 55,000+ organizations</p>
            <div className="flex flex-wrap justify-center gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              {/* Mock Logos - Replace with SVGs if needed */}
              {['Google', 'Uber', 'HubSpot', 'GitLab', 'Discord'].map((company) => (
                <div key={company} className="text-xl font-bold text-white px-4">{company}</div>
              ))}
            </div>
          </div>

        </div>
      </main>


      {/* Feature Section 1: Workflow Editor */}
      <section className="py-24 relative">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Code when you need it, <br /><span className="text-[#ff6d5a]">UI when you don't.</span></h2>
            <p className="text-[#c4bbd3] text-lg mb-8">
              Handle complex logic with ease. Write JavaScript or Python for data manipulation, or use 1000+ native integrations to move fast.
            </p>
            <ul className="space-y-4">
              {['JavaScript & Python support', 'Complex branching & loops', 'Debug in real-time'].map(item => (
                <li key={item} className="flex items-center text-white">
                  <svg className="w-5 h-5 text-[#ff6d5a] mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-[#1b1728] border border-white/10 rounded-xl p-6 shadow-2xl skew-y-1 hover:skew-y-0 transition-transform duration-500">
            <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-4">
              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="text-xs text-white/50 font-mono">function.js</div>
            </div>
            <pre className="font-mono text-sm text-green-400 overflow-x-auto">
              {`export default async function run(items) {
  // Complex data transformation
  return items.map(item => ({
    json: {
      ...item.json,
      processed: true,
      timestamp: new Date()
    }
  }));
}`}
            </pre>
          </div>
        </div>
      </section>

      {/* Feature Section 2: AI */}
      <section className="py-24 relative">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 bg-[#1b1728] border border-white/10 rounded-xl p-6 shadow-2xl -skew-y-1 hover:skew-y-0 transition-transform duration-500">
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-[#ff6d5a] flex items-center justify-center text-white text-xs">AI</div>
                <div className="bg-white/10 rounded-lg rounded-tl-none p-3 text-sm text-white max-w-[80%]">
                  Summarize this support ticket and draft a reply.
                </div>
              </div>
              <div className="flex items-start gap-4 flex-row-reverse">
                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs">n8n</div>
                <div className="bg-[#ff6d5a]/20 rounded-lg rounded-tr-none p-3 text-sm text-white max-w-[80%]">
                  Ticket analyzed. Sentiment: Frustrated. <br /> Here is a draft reply emphasizing our 24/7 support...
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Build AI agents <br /><span className="text-blue-400">with LangChain.</span></h2>
            <p className="text-[#c4bbd3] text-lg mb-8">
              Orchestrate LLMs with your enterprise data. Build chat bots, research assistants, and autonomous agents visually.
            </p>
            <Link href="#" className="text-[#ff6d5a] font-bold hover:underline inline-flex items-center">
              Explore AI features
              <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Section 3: Hosting */}
      <section className="py-24 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-12">Host it your way</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-[#1b1728]/50 border border-white/10 hover:border-[#ff6d5a] p-8 rounded-2xl transition-all cursor-pointer group">
            <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center mx-auto mb-6 group-hover:bg-[#ff6d5a] transition-colors">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">n8n Cloud</h3>
            <p className="text-[#c4bbd3]">Managed service, starting at €20/mo</p>
          </div>
          <div className="bg-[#1b1728]/50 border border-white/10 hover:border-[#ff6d5a] p-8 rounded-2xl transition-all cursor-pointer group">
            <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center mx-auto mb-6 group-hover:bg-[#ff6d5a] transition-colors">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Self-Hosted</h3>
            <p className="text-[#c4bbd3]">Docker, Kubernetes, or npm. Your infrastructure.</p>
          </div>
          <div className="bg-[#1b1728]/50 border border-white/10 hover:border-[#ff6d5a] p-8 rounded-2xl transition-all cursor-pointer group">
            <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center mx-auto mb-6 group-hover:bg-[#ff6d5a] transition-colors">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Enterprise</h3>
            <p className="text-[#c4bbd3]">SSO, Audit Logs, and dedicated support.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 text-center bg-gradient-to-b from-transparent to-[#ff6d5a]/10 rounded-3xl border border-white/10 p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://n8n.io/_nuxt/grid.D6p9yCqF.svg')] opacity-10"></div>
        <div className="relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">Start automating today</h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="#" className="w-full sm:w-auto bg-[#ff6d5a] hover:bg-[#ff6d5a]/90 text-white px-8 py-4 rounded-xl text-md font-bold transition-all shadow-lg">
              Get started for free
            </Link>
            <Link href="#" className="w-full sm:w-auto bg-transparent hover:bg-white/5 text-white px-8 py-4 rounded-xl text-md font-bold transition-all border border-white/20">
              Contact Sales
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#0e0918] pt-16 pb-8 text-sm text-[#c4bbd3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2 lg:col-span-2">
              <Link href="/" className="inline-block mb-6">
                <span className="sr-only">n8n</span>
                <svg width="46" height="24" viewBox="0 0 46 24" fill="none" className="text-white">
                  <path d="M12.6316 2.37872V5.15234H11.2383V16.6523H8.38867V8.16992C8.38867 6.46484 7.62695 5.51562 6.10352 5.51562C4.30469 5.51562 3.40234 6.74609 3.40234 9.17773V16.6523H0.552734V5.15234H1.94531V7.07227C2.69531 5.86719 3.90625 5.15234 5.57812 5.15234C8.16016 5.15234 9.77344 6.13672 10.4355 8.16992C11.1914 6.13672 12.8047 5.15234 15.3867 5.15234C17.0586 5.15234 18.2695 5.86719 19.0195 7.07227V5.15234H20.4121V16.6523H17.5625V9.17773C17.5625 6.74609 16.6602 5.51562 14.8613 5.51562C13.3379 5.51562 12.5762 6.46484 12.5762 8.16992V9.06445L12.6316 9.06445V2.37872Z" fill="currentColor" />
                  <path d="M23.6309 6.76172C22.2598 6.76172 21.3691 7.64062 21.3691 9.04688C21.3691 10.4531 22.2598 11.332 23.6309 11.332C25.002 11.332 25.8926 10.4531 25.8926 9.04688C25.8926 7.64062 25.002 6.76172 23.6309 6.76172ZM23.6309 16.8926C21.1465 16.8926 19.5527 15.8965 18.8848 13.916V16.6523H17.4922V5.15234H20.3418V13.8457C20.3418 15.5508 21.1035 16.5293 22.627 16.5293C24.4258 16.5293 25.3281 15.2988 25.3281 12.8672V9.04688C25.3281 6.32422 23.9688 4.90625 21.252 4.90625C19.7871 4.90625 18.6621 5.375 17.8848 6.32422V9.22461C18.4238 7.74609 19.6641 6.80859 21.252 6.80859C23.0801 6.80859 23.9941 7.82812 23.9941 9.87891V10.9922C23.8769 10.9688 23.7598 10.9688 23.6309 10.9688C21.498 10.9688 20.3418 9.94922 20.3418 8.16992V5.15234H18.9492V12.8672C18.9492 15.8965 20.25 17.2559 22.8496 17.2559C24.4316 17.2559 25.6621 16.6348 26.541 15.4277V16.6523H27.9336V5.15234H25.084V13.916C25.084 15.8965 23.6309 16.8926 23.6309 16.8926Z" fill="#8d84a8" />
                  <path d="M37.7773 8.16992C37.7773 6.46484 37.0156 5.51562 35.4922 5.51562C33.6934 5.51562 32.791 6.74609 32.791 9.17773V16.6523H29.9414V5.15234H31.334V7.07227C32.084 5.86719 33.2949 5.15234 34.9668 5.15234C37.5488 5.15234 39.1621 6.13672 39.8242 8.16992V16.6523H36.9746V9.17773C36.9746 6.74609 36.0723 5.51562 34.2734 5.51562C32.75 5.51562 31.9883 6.46484 31.9883 8.16992V16.6523H29.1387V5.15234H30.5312V7.07227C31.2812 5.86719 32.4922 5.15234 34.1641 5.15234C36.7461 5.15234 38.3594 6.13672 39.0215 8.16992V16.6523H36.1719V9.17773C36.1719 8.65039 36.0195 8.23438 35.75 7.94727L42.2207 16.6523H45.0684V5.15234H42.2188V13.5645L35.75 4.85938H32.9004V8.16992H37.7773Z" fill="currentColor" />
                </svg>
              </Link>
              <p className="max-w-xs text-[#c4bbd3]/70 mb-8">
                n8n is an extendable workflow automation tool. With a fair-code distribution model, n8n will always have visible source code, be available to self-host, and allowing you to add your own custom functions, logic and apps.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-white mb-4">Product</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-[#ff6d5a]">Workflow Automation</Link></li>
                <li><Link href="#" className="hover:text-[#ff6d5a]">AI Integration</Link></li>
                <li><Link href="#" className="hover:text-[#ff6d5a]">Integrations</Link></li>
                <li><Link href="#" className="hover:text-[#ff6d5a]">Embed</Link></li>
                <li><Link href="#" className="hover:text-[#ff6d5a]">Cloud</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-white mb-4">Resources</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-[#ff6d5a]">Docs</Link></li>
                <li><Link href="#" className="hover:text-[#ff6d5a]">Blog</Link></li>
                <li><Link href="#" className="hover:text-[#ff6d5a]">Community</Link></li>
                <li><Link href="#" className="hover:text-[#ff6d5a]">Templates</Link></li>
                <li><Link href="#" className="hover:text-[#ff6d5a]">Courses</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-white mb-4">Company</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-[#ff6d5a]">About</Link></li>
                <li><Link href="#" className="hover:text-[#ff6d5a]">Careers</Link></li>
                <li><Link href="#" className="hover:text-[#ff6d5a]">Contact</Link></li>
                <li><Link href="#" className="hover:text-[#ff6d5a]">Terms</Link></li>
                <li><Link href="#" className="hover:text-[#ff6d5a]">Privacy</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-center md:text-left">
            <p>© {new Date().getFullYear()} n8n.io. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              {/* Social Icons Placeholder */}
              {['Twitter', 'GitHub', 'LinkedIn', 'YouTube'].map(social => (
                <Link href="#" key={social} className="hover:text-[#ff6d5a]">{social}</Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
