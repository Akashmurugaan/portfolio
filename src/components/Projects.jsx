import { useInView } from 'react-intersection-observer';
import { ExternalLink, Layers, Cpu, ShoppingCart, Building2 } from 'lucide-react';

const projects = [
  {
    file: 'healthcare-ai.jsx',
    icon: <Cpu size={16} />,
    title: 'AI-Powered Healthcare Assistant',
    type: 'Product Concept',
    badge: 'Innovation',
    badgeColor: '#c586c0',
    description: 'Conceptualized innovative healthcare platform using AI to analyze symptoms and recommend specialist doctors.',
    features: ['Symptom analysis engine', 'Nearby specialist recommendations', 'Appointment booking system', 'User-centric design approach'],
    stack: ['React.js', 'FastAPI', 'AI/ML', 'PostgreSQL'],
    color: '#c586c0',
    lines: [
      'const HealthcareAI = () => {',
      '  const [symptoms, setSymptoms] = useState([]);',
      '  const diagnosis = useAI(symptoms);',
      '  return <DoctorRecommendation data={diagnosis} />;',
      '};',
    ],
  },
  {
    file: 'clicknshop.jsx',
    icon: <ShoppingCart size={16} />,
    title: 'ClickNShop — E-Commerce Platform',
    type: 'Full-Stack Web App',
    badge: 'Live Product',
    badgeColor: '#4ec9b0',
    description: 'Full-stack e-commerce platform with product management, shopping cart, and order processing serving 500+ daily active users.',
    features: ['Product & cart management', 'Admin dashboard (50% faster ops)', 'Swagger API integration', '100% cross-browser compatibility'],
    stack: ['React.js', 'Tailwind CSS', 'Framer Motion', 'FastAPI', 'PostgreSQL'],
    color: '#4ec9b0',
    lines: [
      'const ClickNShop = () => {',
      '  const { cart, products } = useStore();',
      '  // 500+ daily users • 15% MoM growth',
      '  return <ShoppingExperience />;',
      '};',
    ],
  },
  {
    file: 'erp-system.ts',
    icon: <Building2 size={16} />,
    title: 'ERP Software System',
    type: 'Enterprise Solution',
    badge: 'Enterprise',
    badgeColor: '#dcdcaa',
    description: 'Enterprise resource planning solution with inventory management, employee tracking, and sales reporting modules.',
    features: ['Inventory management module', 'Employee tracking system', 'Sales reporting dashboard', '60% reduction in manual data entry'],
    stack: ['React.js', 'FastAPI', 'PostgreSQL', 'Tailwind CSS'],
    color: '#dcdcaa',
    lines: [
      'interface ERPModule {',
      '  inventory: InventoryService;',
      '  employees: HRService;',
      '  // 60% less manual data entry',
      '}',
    ],
  },
];

function ProjectCard({ project, index }) {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.15 });

  return (
    <div ref={ref}
      className="editor-window overflow-hidden group"
      style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(20px)', transition: `all 0.5s ease ${index * 0.15}s` }}>
      {/* File tab header */}
      <div className="editor-titlebar justify-between">
        <div className="flex items-center gap-2">
          <span className="dot" style={{ background: '#ff5f56' }} />
          <span className="dot" style={{ background: '#ffbd2e' }} />
          <span className="dot" style={{ background: '#27c93f' }} />
          <span className="ml-2 font-mono text-xs text-gray-500">{project.file}</span>
        </div>
        <span className="font-mono text-xs px-2 py-0.5 rounded text-xs"
          style={{ color: project.badgeColor, background: project.badgeColor + '22', border: `1px solid ${project.badgeColor}44` }}>
          {project.badge}
        </span>
      </div>

      {/* Code snippet */}
      <div className="bg-gray-50 border-b border-gray-100 px-4 py-2">
        {project.lines.map((line, i) => (
          <div key={i} className="font-mono text-xs leading-5 code-text flex gap-3">
            <span className="line-num text-gray-300 w-4 text-right flex-shrink-0">{i + 1}</span>
            <span className={line.includes('//') ? 'c-cmt' : line.includes('const ') || line.includes('interface') ? 'c-kw' : line.includes('"') ? 'c-str' : 'text-gray-600'}>
              {line}
            </span>
          </div>
        ))}
      </div>

      {/* Project details */}
      <div className="p-4 sm:p-5">
        <div className="flex items-start gap-2 mb-2">
          <span style={{ color: project.color }}>{project.icon}</span>
          <div className="min-w-0">
            <h3 className="font-mono text-sm font-bold text-gray-900 leading-tight">{project.title}</h3>
            <p className="font-mono text-xs text-gray-400">{project.type}</p>
          </div>
        </div>

        <p className="font-sans text-xs text-gray-500 mb-3 leading-relaxed">{project.description}</p>

        {/* Features */}
        <ul className="space-y-1 mb-3">
          {project.features.map((f, i) => (
            <li key={i} className="font-mono text-xs text-gray-600 flex gap-1.5">
              <span style={{ color: project.color }}>▸</span> {f}
            </li>
          ))}
        </ul>

        {/* Stack chips */}
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((s, i) => (
            <span key={i} className="font-mono text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded border border-gray-200">{s}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

const codeComment = [
  '// Innovation & Side Projects',
  '// Built to solve real-world problems',
  '',
  'const projects = [',
  '  ...healthcare, ...ecommerce, ...erp',
  '];',
];

export default function Projects() {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.1 });

  return (
    <section id="projects" ref={ref} className="py-16 sm:py-20 px-4 sm:px-6 bg-white/60">
      <div className="max-w-5xl mx-auto">
        <div className="mb-6 font-mono text-xs text-gray-400 flex items-center gap-2">
          <span className="c-cmt">// 04.</span>
          <span className="c-kw">projects</span>
          <span>.jsx</span>
          <span className="flex-1 h-px bg-gray-200 ml-2" />
        </div>

        {/* Comment block */}
        <div className="mb-6 font-mono text-xs text-gray-400 c-cmt space-y-0.5">
          {codeComment.map((l, i) => (
            <div key={i} className={l.startsWith('const') ? 'c-kw text-gray-800' : ''}>{l}</div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {projects.map((p, i) => <ProjectCard key={i} project={p} index={i} />)}
        </div>

        {/* Stats row */}
        <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
          {[
            { label: 'Projects Delivered', value: '5+', c: 'c-num' },
            { label: 'Client Satisfaction', value: '98%', c: 'c-str' },
            { label: 'On-Time Delivery', value: '100%', c: 't-grn' },
          ].map((s, i) => (
            <div key={i}
              className="editor-window p-3 sm:p-4 text-center"
              style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(12px)', transition: `all 0.4s ease ${i * 0.1 + 0.3}s` }}>
              <div className={`font-mono text-xl sm:text-2xl font-bold ${s.c}`}>{s.value}</div>
              <div className="font-mono text-xs text-gray-400 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
