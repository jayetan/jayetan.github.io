export type SkillGroup = {
  group: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    group: 'WordPress & PHP',
    skills: [
      'WordPress',
      'Custom Theme Development',
      'WooCommerce',
      'ACF Pro',
      'ACF Blocks',
      'StoutLogic ACF Builder',
      'Hooks & Filters',
      'WP-CLI',
      'PHP',
      'Composer',
      'PHP_CodeSniffer',
      'WordPress Coding Standards',
      'Wordfence',
    ],
  },
  {
    group: 'Frontend',
    skills: [
      'HTML5',
      'CSS3',
      'SCSS',
      'Tailwind CSS',
      'JavaScript',
      'TypeScript',
      'jQuery',
      'AJAX',
      'React.js',
      'Next.js',
      'SvelteKit',
      'Responsive Web Design',
      'Figma-to-Code',
      'Bootstrap'
    ],
  },
  {
    group: 'Backend & APIs',
    skills: [
      'Node.js',
      'Express.js',
      'Python',
      'Django REST Framework',
      'REST API Development',
      'Web Scraping',
      'Supabase',
    ],
  },
  {
    group: 'Agentic AI',
    skills: ['LangChain', 'LangGraph', 'Multi-Tool Orchestration', 'Multi-LLM Failover'],
  },
  {
    group: 'LLM Observability',
    skills: ['LangSmith', 'Agent Tracing and Debugging'],
  },
  {
    group: 'AI Privacy',
    skills: ['PII Masking', 'Data Rehydration'],
  },
  {
    group: 'DevOps & Testing',
    skills: [
      'Git',
      'CI/CD',
      'Docker',
      'Playwright',
      'End-to-End Testing',
      'Integration Testing',
      'Test Automation',
      'Linux Server Management',
    ],
  },
  {
    group: 'Other',
    skills: [
      'Flutter',
      'Electron',
      'cPanel',
      'Linode',
      'AI-Assisted Development',
      'Workflow Automation',
    ],
  },
];
