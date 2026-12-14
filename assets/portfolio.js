// ============================================================
// seifjaber.com: shared by the homepage and the Experience page
//   1. Projects (the cards and their pop-ups)
//   2. Career spine (roles, milestones, company logos)
//   3. Project pop-up
//   4. Copy email and the small confirmation message
// To add a project or a job, edit the lists in parts 1 and 2.
// ============================================================

// The site's root folder, worked out from where this file lives,
// so links work from any page (e.g. /experience/).
const SITE_ROOT = document.currentScript.src.replace(/assets\/portfolio\.js.*$/, '');

    // ---------------------------------------------------------
    // 1. PORTFOLIO DATA (SEO Engineering, Applied AI, Research)
    // ---------------------------------------------------------
    const PORTFOLIO_ITEMS = [
      {
        id: 'aura',
        category: 'ai',
        categoryLabel: 'Applied AI & ML',
        title: 'AURA: AI-Powered SEO Automation Platform at EF',
        metric: 'Built & launched at EF',
        summary: 'AURA (Automated URL Review & Analysis) is an internal platform I built and launched to automate technical SEO, content and performance work across EF\'s multi-market websites.',
        badges: ['Internal Platform', 'LLMs'],
        stack: ['LLMs', 'AI Agents', 'GSC', 'GA4', 'Authoritas'],
        problem: 'Large, multi-market websites need the same SEO checks, reports and fixes over and over. Doing them by hand is slow and inconsistent from one market to the next.',
        method: 'An application that automates technical SEO audits, content creation, GEO brand tracking, organic performance analysis (connected to Google Search Console, GA4 and Authoritas), QA, sitemap maintenance, page database checks and redirect workflows. LLMs generate context-aware recommendations aligned with EF\'s brand and SEO standards. Built to be modular and extensible for adoption across teams.',
        chartLabel: '',
        bars: [],
        outcome: 'Reduced manual SEO effort, made audits more consistent, and enabled faster decisions for large, multi-market websites.',
        links: []
      },
      {
        id: 'skincare-growth',
        category: 'seo',
        categoryLabel: 'Technical SEO & Data',
        title: 'Organic Growth for a Leading Skincare Brand',
        metric: '+35% organic traffic',
        summary: 'Two years of SEO strategy, technical fixes and content optimisation for a leading skincare brand at Publicis Groupe Hungary.',
        badges: ['Client Work', 'Publicis'],
        stack: ['Technical SEO', 'Keyword Research', 'GA4', 'Search Console', 'Python'],
        problem: 'A large brand site with technical errors holding back organic visibility, and product pages that needed to turn search traffic into buy-now clicks.',
        method: 'Comprehensive technical audits for crawlability, indexation and performance; keyword research and content optimisation; regular reporting in Google Analytics, Search Console and Looker Studio; and close work with content, UX and development teams to ship the fixes.',
        chartLabel: 'Results within 2 years',
        bars: [
          { label: 'Organic traffic', value: 35, display: '+35%', color: 'bg-emeraldMetric' },
          { label: 'Buy-now click conversions', value: 100, display: '+100%', color: 'bg-cyanNode' },
          { label: 'Site errors', value: 55, display: '−55%', color: 'bg-emeraldMetric' }
        ],
        outcome: 'Organic traffic up more than 35% and buy-now click conversions more than doubled within two years, with 55% fewer site errors after resolving critical technical SEO issues.',
        links: []
      },
      {
        id: 'predictive-seo',
        category: 'ai',
        categoryLabel: 'Applied AI & ML',
        title: 'Python Automation & Predictive SEO',
        metric: 'Hours saved every week',
        summary: 'Self-initiated Python scripts that automated repetitive SEO tasks, plus machine learning to predict SEO performance trends.',
        badges: ['Own Initiative', 'Publicis'],
        stack: ['Python', 'SQL', 'Machine Learning', 'Databases'],
        problem: 'Repetitive SEO tasks took hours of manual work each week and left room for errors in client data.',
        method: 'Wrote Python scripts to automate repetitive SEO tasks, researched and applied machine learning algorithms to predict SEO performance trends, and designed a database to store, retrieve and analyse client data.',
        chartLabel: '',
        bars: [],
        outcome: 'Saved the team hours per week and improved data accuracy.',
        links: []
      },
      {
        id: 'agency-seo',
        category: 'seo',
        categoryLabel: 'Technical SEO & Data',
        title: 'Agency SEO & Team Leadership at Coalition Technologies',
        metric: '95%+ client retention',
        summary: 'Data-driven SEO strategies, technical audits and reporting for agency clients, while leading a team of four junior SEO specialists.',
        badges: ['Client Work', 'Team Lead'],
        stack: ['Ahrefs', 'SEMrush', 'Screaming Frog', 'Looker Studio', 'Python'],
        problem: 'Agency clients needed measurable organic growth, clear reporting and quick technical fixes, across many different sites at once.',
        method: 'Designed SEO strategies, ran technical audits (crawlability, indexation, performance), reported with Google Analytics, Search Console and Looker Studio, and mentored, reviewed and trained a team of four junior specialists. Used Python to process large Excel files.',
        chartLabel: 'Client results',
        bars: [
          { label: 'Client retention', value: 95, display: '95%+', color: 'bg-emeraldMetric' }
        ],
        outcome: 'Kept client retention above 95% and helped secure over $300,000 in new business through SEO audits and insights that drove client acquisition.',
        links: []
      },
      {
        id: 'capability-usage',
        category: 'research',
        categoryLabel: 'Academic Research',
        title: 'Capability or Usage? Where AI-Exposed Workers Can Go',
        metric: '52% vs 28% trapped',
        summary: 'AI exposure clusters in the network of job skills, closing the usual escape routes for workers. How many jobs look trapped depends on how you measure exposure.',
        badges: ['Live Lookup', 'Report'],
        stack: ['Python', 'NetworkX', 'O*NET 29.0', 'Network Science'],
        problem: 'Workers usually move to jobs that need similar skills. If AI-exposed jobs sit next to each other in that skill network, those escape routes close. Most studies also use a single exposure measure, as if the choice did not matter.',
        method: 'A skill-relatedness network of 720 US occupations from O*NET 29.0 (key skills by revealed comparative advantage, 10 nearest neighbours, 5,772 links). Two exposure measures, what GPT-4 could do (Eloundou et al. 2024) and what people actually use Claude for (Anthropic Economic Index), tested against 1,000 random shuffles; then every exposed job gets its shortest route to a low-exposure job.',
        chartLabel: 'Exposed jobs with no low-exposure neighbour',
        bars: [
          { label: 'Capability (what AI could do)', value: 52, display: '52% · 94 of 180', color: 'bg-cyanNode' },
          { label: 'Usage (what AI is used for)', value: 28, display: '28% · 52 of 186', color: 'bg-emeraldMetric' }
        ],
        outcome: 'Both measures cluster far beyond chance (r = 0.78 and 0.66; z = 60.6 and 51.0), even within job families. Capability scores nearly double the share of trapped jobs, and white-collar groups are hit hardest: 70% of exposed business and financial jobs have no direct route under capability, 14% under usage.',
        bibtex: `@techreport{jaber2026capability,\n  title       = {Capability or Usage? Does AI Exposure Cluster in the Occupational Skill Network?},\n  author      = {Jaber, Seif},\n  institution = {Corvinus University of Budapest},\n  type        = {Research report, Economic Complexity},\n  year        = {2026},\n  url         = {https://seifjaber.com/research/ai-exposure/}\n}`,
        links: [
          { label: 'Open Project & Job Lookup', url: 'research/ai-exposure/' }
        ]
      },
      {
        id: 'italian-academics',
        category: 'research',
        categoryLabel: 'Academic Research',
        title: 'Network Position and Scientific Impact in Italian Academia',
        metric: '+124% h-index with more co-authors',
        summary: 'In the co-authorship network of 38,220 Italian academics, the h-index tracks how many people you write with and how tight that team is. Bridging between groups does not pay off.',
        badges: ['Field Explorer', 'Report'],
        stack: ['Python', 'NetworkX', 'pyfixest', 'Network Science'],
        problem: 'Italian careers lean on citation metrics: the national habilitation (ASN) uses an h-index threshold, and PRIN grants require teams from at least two universities. Both rules assume something about how collaboration relates to impact, and women are 45.5% of researchers but 27.0% of full professors.',
        method: 'The co-authorship network of every researcher at an Italian university (Finocchi et al. 2025): 38,220 people and 507,050 ties. In the 29,359-researcher giant component, five position measures (co-authors, coreness, brokerage, clustering, cross-university share) enter fixed-effects regressions of log(1 + h-index) with field and rank fixed effects, papers and gender, clustered by university.',
        chartLabel: 'Change in h-index, 25th to 75th percentile of each measure',
        bars: [
          { label: 'Co-authors', value: 100, display: '+124%', color: 'bg-cyanNode' },
          { label: 'Brokerage', value: 9.8, display: '−9.8%', color: 'bg-amber-400' },
          { label: 'Cross-university share', value: 4, display: '−4.0%', color: 'bg-amber-400' },
          { label: 'Clustering (tight teams)', value: 2.5, display: '+2.5%', color: 'bg-emeraldMetric' }
        ],
        outcome: 'Co-author count drives the link between network position and h-index; coreness adds nothing once it is held equal. Tight teams go with higher impact and bridging with lower, so the data fit closure, not brokerage. Women’s 4.0% lower raw h-index becomes 4.6% higher at equal rank and output, placing the gender gap in promotion rather than in impact.',
        bibtex: `@techreport{jaber2026network,\n  title       = {Network Position and Scientific Impact in Italian Academia},\n  author      = {Jaber, Seif},\n  institution = {Corvinus University of Budapest},\n  type        = {Project report, Applied Network Science},\n  year        = {2026},\n  url         = {https://seifjaber.com/research/italian-academics/}\n}`,
        links: [
          { label: 'Open Project & Field Explorer', url: 'research/italian-academics/' }
        ]
      },
      {
        id: 'replaced-assisted',
        category: 'research',
        categoryLabel: 'Academic Research',
        title: 'Replaced or Assisted? Where Workers in AI-Exposed Jobs Go',
        metric: 'MSc thesis · in progress',
        summary: 'Do workers in AI-exposed jobs actually move along their skill-related escape routes, and does it matter whether AI replaces them or assists them?',
        badges: ['In Progress'],
        stack: ['Labour Mobility', 'Automation', 'Augmentation', 'Network Science'],
        problem: 'Part 1 showed where escape routes exist in the skill network. It did not show whether workers really use them, or whether jobs where AI does the work look different from jobs where AI helps.',
        method: 'Following workers who leave AI-exposed jobs and where they go, comparing automation with augmentation, and specialised AI tools built for specific tasks or company workflows with general chatbots.',
        chartLabel: '',
        bars: [],
        outcome: 'MSc thesis in Social Data Science at Corvinus University of Budapest. Results will be published here as the work develops.',
        links: [
          { label: 'See Part 1', url: 'research/ai-exposure/' }
        ]
      },
      {
        id: 'marketing-tool',
        category: 'ai',
        categoryLabel: 'Applied AI & ML',
        title: 'AI-Powered Digital Marketing for Business Owners',
        metric: 'Launching 2027',
        summary: 'My own subscription tool that connects to your data sources and automates SEO first, then more of digital marketing, so business owners and freelancers can rely less on agencies.',
        badges: ['In Development'],
        stack: ['AI', 'SEO Automation', 'SaaS'],
        problem: 'Small businesses and freelancers often depend on agencies for SEO and marketing they could run themselves with the right tooling.',
        method: 'Built step by step, starting with automating SEO processes, on a tool developed over about three years.',
        chartLabel: '',
        bars: [],
        outcome: 'Launching as a subscription product in 2027.',
        links: []
      }
    ];


    // ---------------------------------------------------------
    // 2B. CAREER SPINE TIMELINE (ROLES + INTERLEAVED ACHIEVEMENTS)
    // ---------------------------------------------------------
    const CAREER_SPINE = [
      {
        type: 'role',
        domain: 'seo',
        period: 'OCT 2025 — PRESENT',
        badge: 'SEO Leadership',
        title: 'Search Engine Optimization Manager',
        org: 'EF · Full-time',
        logo: 'ef',
        description: 'Leading SEO across EF\'s 50+ market websites, and building the internal tooling that automates technical SEO, content and performance analysis at that scale.',
        stack: ['Technical SEO', 'International SEO', 'LLMs', 'AI Agents', 'Automation']
      },
      {
        type: 'achievement',
        kicker: 'INTERNAL PLATFORM · EF',
        title: 'Built and launched AURA, an AI-powered SEO automation platform',
        detail: 'Automated audits, content, GEO brand tracking, performance analysis (GSC, GA4, Authoritas), QA, sitemaps and redirects.',
        metric: 'Live',
        linkedProjectId: 'aura'
      },
      {
        type: 'role',
        domain: 'research',
        period: 'NOW',
        badge: 'Academic',
        title: 'MSc Social Data Science',
        org: 'Corvinus University of Budapest',
        logo: 'corvinus',
        description: 'Network science, economic complexity, machine learning and computational statistics. Thesis: Replaced or Assisted?, on where workers in AI-exposed jobs go.',
        stack: ['Network Science', 'Economic Complexity', 'Machine Learning', 'Statistics']
      },
      {
        type: 'achievement',
        kicker: 'RESEARCH REPORT · DEC 2026',
        title: 'Capability or Usage? AI exposure in the skill network',
        detail: '720 occupations, two exposure measures, and an open job lookup on this site.',
        metric: '52% vs 28% trapped',
        linkedProjectId: 'capability-usage'
      },
      {
        type: 'achievement',
        kicker: 'PROJECT REPORT · DEC 2026',
        title: 'Network position and scientific impact in Italian academia',
        detail: '38,220 researchers, five network measures, and a field-by-field network explorer on this site.',
        metric: '+124% h-index',
        linkedProjectId: 'italian-academics'
      },
      {
        type: 'achievement',
        kicker: 'MSC THESIS · IN PROGRESS',
        title: 'Replaced or Assisted?',
        detail: 'Do workers in AI-exposed jobs move along their skill-related escape routes?',
        metric: 'In progress',
        linkedProjectId: 'replaced-assisted'
      },
      {
        type: 'role',
        domain: 'seo',
        period: 'MAY 2026 — SEP 2026',
        badge: 'Contract',
        title: 'Search Engine Optimization Consultant',
        org: 'Altibbi · Contract · Remote',
        logo: 'altibbi',
        description: 'SEO consulting on a remote contract.',
        stack: ['SEO']
      },
      {
        type: 'role',
        domain: 'seo',
        period: 'JAN 2023 — SEP 2025',
        badge: 'Agency SEO',
        title: 'Senior SEO Strategist · SEO Strategist',
        org: 'Publicis Groupe Hungary · Budapest',
        logo: 'publicis',
        description: 'Data-driven SEO strategies, technical audits, keyword research and content optimisation for clients; primary SEO contact for key accounts, working with content, UX and development teams. Promoted to Senior SEO Strategist in October 2024.',
        stack: ['GA4', 'Search Console', 'Looker Studio', 'Python', 'SQL', 'JIRA']
      },
      {
        type: 'achievement',
        kicker: 'CLIENT RESULT · 2023–2025',
        title: 'Organic growth for a leading skincare brand',
        detail: '+100% buy-now click conversions and 55% fewer site errors within two years.',
        metric: '+35% organic traffic',
        linkedProjectId: 'skincare-growth'
      },
      {
        type: 'achievement',
        kicker: 'OWN INITIATIVE · PUBLICIS',
        title: 'Python automation and predictive SEO',
        detail: 'Scripts that automated repetitive SEO tasks, machine learning for performance trends, and a client-data database.',
        metric: 'Hours saved weekly',
        linkedProjectId: 'predictive-seo'
      },
      {
        type: 'role',
        domain: 'seo',
        period: 'AUG 2019 — JAN 2023',
        badge: 'Agency SEO',
        title: 'Senior SEO Analyst · SEO Analyst',
        org: 'Coalition Technologies · Remote',
        logo: 'coalition',
        description: 'SEO strategy, technical audits and reporting for agency clients. As Senior SEO Analyst, led a team of four junior SEO specialists through mentoring, work reviews and training.',
        stack: ['Ahrefs', 'SEMrush', 'Screaming Frog', 'Looker Studio', 'Basecamp']
      },
      {
        type: 'achievement',
        kicker: 'CLIENT RESULTS · 2020–2023',
        title: 'Client retention and new business',
        detail: 'Helped secure over $300,000 in new business through SEO audits and insights.',
        metric: '95%+ retention',
        linkedProjectId: 'agency-seo'
      },
      {
        type: 'role',
        domain: 'ai',
        period: 'FEB 2019 — JUL 2019',
        badge: 'Engineering',
        title: 'Software Engineer',
        org: 'dbSeer · Jordan',
        logo: 'dbseer',
        description: 'Software engineering with a focus on data analytics and programming.',
        stack: ['Data Analytics', 'Programming']
      },
      {
        type: 'role',
        domain: 'ai',
        period: 'AUG 2017 — JAN 2018',
        badge: 'Internship',
        title: 'Service Officer',
        org: 'Jumshat Consultations & Solutions · Amman, Jordan',
        logo: 'jumshat',
        description: 'Internship covering dashboards and marketing analytics.',
        stack: ['Dashboards', 'Marketing Analytics']
      },
      {
        type: 'achievement',
        kicker: 'CERTIFICATION',
        title: 'ITIL® Foundation Certificate in IT Service Management',
        detail: 'Earned during the internship at Jumshat.',
        metric: 'ITIL® Foundation',
        linkedProjectId: null
      }
    ];

    // Company logos: put a square PNG at assets/logos/<key>.png (for example assets/logos/ef.png).
    // Until a file is there, the coloured initials below are shown instead.
    const COMPANIES = {
      ef:        { name: 'EF',                                initials: 'EF', bg: 'linear-gradient(135deg, #E5267F, #7A2CBF)', fg: '#FFFFFF' },
      corvinus:  { name: 'Corvinus University of Budapest',   initials: 'CU', bg: '#14325C', fg: '#FFFFFF' },
      altibbi:   { name: 'Altibbi',                           initials: 'A',  bg: '#1565F5', fg: '#FFFFFF' },
      publicis:  { name: 'Publicis Groupe',                   initials: 'P',  bg: '#111111', fg: '#D4A83E' },
      coalition: { name: 'Coalition Technologies',            initials: 'C',  bg: '#1676C9', fg: '#FFFFFF' },
      dbseer:    { name: 'dbSeer',                            initials: 'db', bg: '#F26B1D', fg: '#FFFFFF' },
      jumshat:   { name: 'Jumshat Consultations & Solutions', initials: 'J',  bg: '#1A1A1A', fg: '#A78BFA' }
    };

    function companyLogo(key) {
      const c = COMPANIES[key];
      if (!c) return '';
      return `<div class="company-logo" style="background:${c.bg};color:${c.fg}">
          <span>${c.initials}</span>
          <img src="${SITE_ROOT}assets/logos/${key}.png" alt="${c.name} logo" loading="lazy" onerror="this.remove()">
        </div>`;
    }

    // Draws the career spine into the element with id="careerTimeline".
    // mode: 'all' | 'role' | 'achievement'.  limit: show only the first N entries (homepage preview).
    function renderCareerSpine(mode = 'all', limit = 0) {
      const timelineEl = document.getElementById('careerTimeline');
      if (!timelineEl) return;

      let entries = CAREER_SPINE.filter(entry => mode === 'all' || entry.type === mode);
      if (limit) entries = entries.slice(0, limit);

      timelineEl.innerHTML = entries.map(entry => {
        if (entry.type === 'role') {
          const badgeStyle = entry.domain === 'seo'
            ? 'border-emeraldMetric/30 bg-emeraldMetric/10 text-emeraldMetric'
            : entry.domain === 'ai'
              ? 'border-cyanNode/30 bg-cyanNode/10 text-cyanNode'
              : 'border-purple-400/30 bg-purple-400/10 text-purple-300';

          return `
            <div class="spine-entry spine-role pt-2 pb-1" data-node-type="role">
              <span class="role-marker domain-${entry.domain}" aria-hidden="true"></span>
              <div class="rounded-xl border border-hairline bg-slateCard p-4 shadow-lg transition-colors hover:border-cyanNode/40 sm:p-6">
                <div class="flex items-start gap-3 sm:gap-4">
                  ${companyLogo(entry.logo)}
                  <div class="min-w-0 flex-1">
                    <div class="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
                      <span class="font-mono text-[11px] font-semibold text-cyanNode sm:text-xs">${entry.period}</span>
                      <span class="rounded border px-2 py-0.5 font-mono text-[10px] sm:text-[11px] ${badgeStyle}">${entry.badge}</span>
                    </div>
                    <h3 class="mt-1.5 font-display text-base font-bold leading-snug text-offWhite sm:text-xl">${entry.title}</h3>
                    <p class="mt-0.5 text-sm font-medium text-mutedGray">${entry.org}</p>
                  </div>
                </div>
                <p class="mt-3 text-sm leading-relaxed text-mutedGray">${entry.description}</p>
                <div class="mt-4 flex flex-wrap gap-2">
                  ${entry.stack.map(s => `<span class="rounded border border-hairline/70 bg-obsidian px-2.5 py-1 font-mono text-[11px] text-mutedGray">${s}</span>`).join('')}
                </div>
              </div>
            </div>
          `;
        }

        return `
          <div class="spine-entry spine-achievement" data-node-type="achievement">
            <span class="ach-marker" aria-hidden="true"></span>
            <div
              class="ach-card ${entry.linkedProjectId ? 'clickable cursor-pointer' : ''} flex flex-col justify-between gap-3 rounded-lg border border-hairline border-l-2 border-l-emeraldMetric bg-slateCard/75 px-4 py-3.5 sm:flex-row sm:items-center"
              ${entry.linkedProjectId ? `onclick="openDetailModal('${entry.linkedProjectId}')" tabindex="0" role="button" aria-label="Open details: ${entry.title}"` : ''}
            >
              <div class="max-w-2xl">
                <span class="font-mono text-[10px] font-semibold uppercase tracking-wider text-emeraldMetric">${entry.kicker}</span>
                <h4 class="mt-0.5 font-display text-sm font-semibold text-offWhite sm:text-[15px]">${entry.title}</h4>
                <p class="mt-0.5 text-xs leading-relaxed text-mutedGray">${entry.detail}</p>
              </div>
              <div class="shrink-0 self-start sm:self-center">
                <span class="inline-flex items-center gap-1.5 rounded-md border border-emeraldMetric/30 bg-emeraldMetric/10 px-2.5 py-1 font-mono text-xs font-semibold text-emeraldMetric">
                  <span>${entry.metric}</span>
                  ${entry.linkedProjectId ? '<span>↗</span>' : ''}
                </span>
              </div>
            </div>
          </div>
        `;
      }).join('');

      timelineEl.querySelectorAll('.ach-card.clickable').forEach(card => {
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            card.click();
          }
        });
      });
    }

    // Filter buttons above the spine (Experience page)
    document.querySelectorAll('.tl-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-tl-filter');
        document.querySelectorAll('.tl-filter-btn').forEach(b => {
          const on = b.getAttribute('data-tl-filter') === mode;
          b.classList.toggle('active', on);
          b.classList.toggle('border-cyanNode/60', on);
          b.classList.toggle('bg-cyanNode/15', on);
          b.classList.toggle('text-cyanNode', on);
          b.classList.toggle('border-hairline', !on);
          b.classList.toggle('bg-slateCard', !on);
          b.classList.toggle('text-mutedGray', !on);
        });
        renderCareerSpine(mode);
      });
    });

    // ---------------------------------------------------------
    // 3. DETAIL MODAL (CASE STUDY & ACADEMIC ABSTRACT)
    // ---------------------------------------------------------
    const detailModal = document.getElementById('detailModal');
    let currentBibtex = '';

    function openDetailModal(itemId) {
      const item = PORTFOLIO_ITEMS.find(i => i.id === itemId);
      if (!item) return;

      document.getElementById('modalBadges').innerHTML = [
        `<span class="rounded border border-cyanNode/40 bg-cyanNode/10 px-2.5 py-0.5 font-mono text-xs text-cyanNode">${item.categoryLabel}</span>`,
        ...item.badges.map(b => `<span class="rounded border border-hairline bg-obsidian px-2.5 py-0.5 font-mono text-xs text-mutedGray">${b}</span>`)
      ].join('');

      document.getElementById('modalTitle').textContent = item.title;
      document.getElementById('modalMetric').textContent = item.metric;
      document.getElementById('modalProblem').textContent = item.problem;
      document.getElementById('modalMethod').textContent = item.method;
      document.getElementById('modalChartLabel').textContent = item.chartLabel;
      document.getElementById('modalOutcome').textContent = item.outcome;

      // Render Visual Benchmark Bars
      document.getElementById('modalVisualBars').innerHTML = item.bars.map(bar => `
        <div>
          <div class="mb-1 flex justify-between font-mono text-xs">
            <span class="text-offWhite">${bar.label}</span>
            <span class="text-mutedGray">${bar.display}</span>
          </div>
          <div class="h-2 w-full overflow-hidden rounded-full bg-slateCard">
            <div class="h-full rounded-full ${bar.color} transition-all duration-500" style="width: ${bar.value}%"></div>
          </div>
        </div>
      `).join('');
      document.getElementById('modalChartBox').classList.toggle('hidden', !item.bars.length);

      // Academic BibTeX handling
      const bibtexSection = document.getElementById('bibtexSection');
      if (item.bibtex) {
        currentBibtex = item.bibtex;
        document.getElementById('bibtexCode').textContent = item.bibtex;
        bibtexSection.classList.remove('hidden');
      } else {
        currentBibtex = '';
        bibtexSection.classList.add('hidden');
      }

      // Footer links
      document.getElementById('modalFooterLinks').innerHTML = `
        <div class="flex flex-wrap gap-2">
          ${item.stack.map(s => `<span class="rounded bg-obsidian px-2.5 py-1 font-mono text-xs text-mutedGray">${s}</span>`).join('')}
        </div>
        <div class="flex flex-wrap gap-2.5">
          ${item.links.map(l => `
            <a href="${l.url.startsWith('http') ? l.url : SITE_ROOT + l.url}" ${l.url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''} class="rounded-lg border border-cyanNode/50 bg-cyanNode/10 px-3.5 py-1.5 font-mono text-xs font-medium text-cyanNode transition-colors hover:bg-cyanNode hover:text-obsidian">
              ${l.label} ${l.url.startsWith('http') ? '↗' : '→'}
            </a>
          `).join('')}
        </div>
      `;

      detailModal.classList.remove('hidden');
      detailModal.classList.add('flex');
      document.body.style.overflow = 'hidden';
    }

    function closeDetailModal() {
      detailModal.classList.add('hidden');
      detailModal.classList.remove('flex');
      document.body.style.overflow = '';
    }

    if (detailModal) {
      document.getElementById('closeModalBtn').addEventListener('click', closeDetailModal);
      detailModal.addEventListener('click', (e) => {
        if (e.target === detailModal) closeDetailModal();
      });
      document.getElementById('copyBibtexBtn').addEventListener('click', () => {
        if (currentBibtex) copyTextToClipboard(currentBibtex, 'BibTeX citation copied to clipboard');
      });
    }

    // ---------------------------------------------------------
    // 4. CLIPBOARD & TOAST
    // ---------------------------------------------------------
    function escapeHtml(s) {
      return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }

    function copyTextToClipboard(text, message) {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        showToast(message);
      } catch (err) {
        showToast('Unable to copy automatically');
      }
      document.body.removeChild(textarea);
    }

    function copyEmail() {
      copyTextToClipboard('seifjaber97@gmail.com', 'Copied seifjaber97@gmail.com to clipboard');
    }

    let toastTimeout;
    function showToast(msg) {
      const toast = document.getElementById('toast');
      document.getElementById('toastMessage').textContent = msg;
      toast.classList.remove('opacity-0', 'translate-y-4');
      toast.classList.add('opacity-100', 'translate-y-0');

      clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-4');
        toast.classList.remove('opacity-100', 'translate-y-0');
      }, 2600);
    }
