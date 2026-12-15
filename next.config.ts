import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  // Consolidate the legacy /guides/best-cities/* duplicates onto the canonical
  // /markets/* pages with PERMANENT (301) redirects. The old pages used a
  // runtime redirect() (307 temporary), which kept Google indexing the dupes
  // and split ranking signals — the old /guides/best-cities/brrrr was ranking
  // page 1 while the canonical /markets/brrrr sat at pos ~16. A 301 transfers
  // that equity to the canonical page.
  async redirects() {
    return [
      {
        source: '/guides/best-cities',
        destination: '/markets',
        permanent: true,
      },
      {
        source: '/guides/best-cities/:strategy',
        destination: '/markets/:strategy',
        permanent: true,
      },
      // Consolidate the duplicate "DSCR Loans Explained" posts onto one
      // canonical /blog/dscr-loans-explained. Multiple near-identical posts
      // were splitting ranking signals for the same "DSCR loans explained"
      // intent; these 301s transfer equity to the canonical guide.
      {
        source: '/blog/dscr-loans-explained-real-estate-investors',
        destination: '/blog/dscr-loans-explained',
        permanent: true,
      },
      {
        source: '/blog/dscr-loans-explained-complete-guide-real-estate-investors-2026',
        destination: '/blog/dscr-loans-explained',
        permanent: true,
      },
      {
        source: '/blog/dscr-investor-financing-guide',
        destination: '/blog/dscr-loans-explained',
        permanent: true,
      },
      // 2026-12 duplicate-cluster consolidation: each source covered the same
      // search intent as its destination (1031 exchanges, wholesaling, first
      // rental, portfolio building, cash flow vs appreciation, STR vs LTR) or
      // was a thin post a fuller one already covers. One page per intent; the
      // source documents are unpublished in Sanity once this deploys.
      {
        source: '/blog/1031-exchange-guide-defer-capital-gains-investment-property',
        destination: '/blog/1031-exchange-guide-defer-capital-gains-tax',
        permanent: true,
      },
      {
        source: '/blog/1031-exchange-guide-real-estate-investors',
        destination: '/blog/1031-exchange-guide-defer-capital-gains-tax',
        permanent: true,
      },
      {
        source: '/blog/real-estate-wholesaling-beginners-guide',
        destination: '/blog/wholesale-real-estate-beginners-guide',
        permanent: true,
      },
      {
        source: '/blog/how-to-buy-first-rental-property',
        destination: '/blog/buying-first-rental-property-complete-guide-2026',
        permanent: true,
      },
      {
        source: '/blog/building-real-estate-portfolio',
        destination: '/blog/how-to-build-real-estate-portfolio',
        permanent: true,
      },
      {
        source: '/blog/appreciation-vs-cash-flow-strategy',
        destination: '/guides/cash-flow-vs-appreciation',
        permanent: true,
      },
      {
        source: '/guides/short-term-rental-vs-long-term-rental',
        destination: '/blog/short-term-vs-long-term-rental-financial-comparison',
        permanent: true,
      },
      {
        source: '/blog/how-to-find-an-investor-friendly-real-estate-agent-2026',
        destination: '/blog/working-with-real-estate-agent-investor',
        permanent: true,
      },
      {
        source: '/blog/5-real-estate-investing-strategies-beginners-2026',
        destination: '/blog/real-estate-investing-beginners-guide-2026',
        permanent: true,
      },
      // 2026-12 thin-content cleanup: a ~250-word post that the full
      // self-manage-vs-hire guide already covers.
      {
        source: '/blog/when-should-you-hire-a-property-manager-guide-for-real-estate-investors',
        destination: '/blog/self-managing-rental-properties-vs-hiring-property-manager',
        permanent: true,
      },
      // 2026-12 thin-content cleanup: the financial-advisor post was folded
      // into the expanded real estate CPA guide as its team section.
      {
        source: '/blog/do-you-need-a-financial-advisor-for-real-estate-investing',
        destination: '/blog/how-to-find-a-real-estate-cpa-investors-guide-to-tax-professionals',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
