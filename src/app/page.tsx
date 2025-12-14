import type { Metadata } from 'next'
import Image from "next/image";

export const metadata: Metadata = {
  title: 'AI Workflow Automation Platform & Tools - n8n',
  description: 'n8n is a workflow automation platform that uniquely combines AI capabilities with business process automation, giving technical teams the flexibility of code with the speed of no-code.',
  openGraph: {
    title: 'n8n.io - AI workflow automation tool',
    description: 'n8n is a free and source-available workflow automation tool',
    url: 'https://n8n.io/',
    type: 'website',
    images: [
      {
        url: 'https://n8niostorageaccount.blob.core.windows.net/n8nio-strapi-blobs-prod/assets/og_image_website_3_afd66761a9_017b94d87b.png',
      },
    ],
  },
  twitter: {
    title: 'n8n.io - AI workflow automation tool',
    description: 'n8n is a free and source-available workflow automation tool',
    domain: 'n8n.io',
    card: 'summary',
    image: 'https://n8niostorageaccount.blob.core.windows.net/n8nio-strapi-blobs-prod/assets/og_image_website_3_afd66761a9_017b94d87b.png',
    site: '@n8n_io',
    url: 'https://n8n.io/',
  },
}

export default function Home() {
  return (
    <div className="antialiased">
      {/* Converted HTML content here */}
      <div id="__nuxt">
        {/* Header */}
        <header className="fixed top-0 z-[1000] w-full p-1">
          {/* Announcement bar */}
          <div className="announcement-bar relative -top-1 -mx-4 overflow-hidden border-b border-white/15 px-6 py-3 backdrop-blur-[50px]">
            {/* SVG and content */}
            <section className="w-full relative z-1">
              <div className="max-w-section-default mx-auto w-full">
                <div className="flex items-center justify-center gap-4">
                  <div className="font-geomanist text-md md:text-lg lg:text-xl text-white sm:text-center">
                    Go from prompt to possibility with AI Workflow Builder [Beta]
                  </div>
                  <a href="https://docs.n8n.io/release-notes/#ai-workflow-builder-beta" rel="noopener noreferrer" target="_blank" className="btn flex items-center text-center relative justify-center px-6 font-normal whitespace-nowrap rounded-lg disabled:cursor-not-allowed btn-primary text-white tracking-[.3px] font-geomanist-book min-h-8 text-small-button-text">
                    Learn how
                  </a>
                </div>
              </div>
            </section>
          </div>
          {/* Main header */}
          <div className="rounded-lg border border-shades-deep-navy bg-[rgba(0,0,0,0.92)] backdrop-blur-[30px]">
            <div className="flex min-h-[68px] items-center justify-between px-3 py-2 lg:min-h-0 lg:px-3 lg:py-0">
              <a aria-current="page" href="/" className="router-link-active router-link-exact-active logo mono w-[87px] mx-4 block lg:hidden mx-4 block lg:hidden">
                <span className="sr-only">n8n.io</span>
                <svg className="logo-icon" width="87" height="24" viewBox="0 0 87 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Logo paths */}
                </svg>
              </a>
              <nav className="main-menu hidden items-center gap-1 lg:flex" aria-label="Global navigation" role="navigation">
                {/* Nav items */}
              </nav>
              <div className="flex items-center gap-2">
                {/* Social and buttons */}
              </div>
            </div>
          </div>
        </header>
        {/* Hero section */}
        <section className="w-full pt-20 lg:pt-32">
          <div className="max-w-section-wide mx-auto w-full">
            <div className="relative w-full overflow-hidden bg-black pb-16 pt-36 opacity-0 sm:pb-28 md:pt-40 lg:min-h-[510px] lg:px-8 lg:pb-[95px] lg:pt-[140px]">
              {/* Hero content */}
            </div>
          </div>
        </section>
        {/* Other sections */}
        {/* Footer */}
      </div>
    </div>
  );
}
