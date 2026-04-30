import { useInView } from 'react-intersection-observer';
import { useTypewriter } from '../hooks/useTypewriter';
import { EditorWindow, Cursor } from './EditorWindow';
import { Briefcase, GitBranch, GitCommit, Circle } from 'lucide-react';

const jobs = [
  {
    hash: 'a1b2c3d',
    role: 'Jr. Software Engineer',
    company: 'Constient Global Solutions Pvt Ltd',
    location: 'Chennai, India',
    period: 'Jan 2026 – Present',
    branch: 'main',
    current: true,
    color: '#4ec9b0',
    points: [
      'Engineered responsive UI components in React.js → 30% faster task completion & 25% ↓ support tickets',
      'Built RESTful APIs with FastAPI handling 200+ daily requests at 99.9% uptime',
      'Optimized state management via hooks & Context API → 40% fewer re-renders',
      'Delivered 8+ features ahead of schedule across 3 sprints in agile team of 5+',
      'Code splitting & lazy loading → 35% reduction in initial bundle size',
    ],
  },
  {
    hash: 'f4e5d6c',
    role: 'Software Developer',
    company: 'L-7 Softtech Private Limited',
    location: 'Chennai, India',
    period: 'Mar 2025 – Dec 2025',
    branch: 'develop',
    current: false,
    color: '#9cdcfe',
    points: [
      'Built ClickNShop e-commerce platform → 500+ daily users, 15% month-over-month growth',
      'Architected frontend with React.js, Tailwind CSS, Framer Motion → 4.8/5 satisfaction',
      'Integrated Swagger APIs, reducing API latency by 30% across React–Node.js bridge',
      'Admin Dashboard cut administrative task time by 50% for 3+ staff members',
      'Cross-browser compatible across Chrome, Firefox, Safari & mobile (100% feature parity)',
    ],
  },
  {
    hash: 'c7b8a9f',
    role: 'Freelance Frontend Developer',
    company: 'Self-Employed',
    location: 'Remote',
    period: 'Sep 2024 – Jan 2025',
    branch: 'freelance',
    current: false,
    color: '#dcdcaa',
    points: [
      'Delivered 5+ custom web apps across e-commerce, healthcare & education sectors',
      '98% client approval rate using React.js + Tailwind CSS modern, responsive UIs',
      'Managed end-to-end project lifecycle — requirements to deployment, $500–$3000/project',
      '100% on-time delivery securing 3 repeat clients and 2 referral projects',
    ],
  },
];

const tsLines = [
  'interface Experience {',
  '  role: string;',
  '  company: string;',
  '  period: string;',
  '  achievements: string[];',
  '}',
  '',
  'const career: Experience[] = [',
  '  { role: "Jr. Software Engineer", ... },',
  '  { role: "Software Developer", ... },',
  '  { role: "Freelance Dev", ... },',
  '];',
];

function renderTsLine(line) {
  if (line.startsWith('interface')) {
    return <><span className="c-kw">interface </span><span className="c-typ">Experience </span><span className="c-brk">{'{'}</span></>;
  }
  if (line === '}') return <span className="c-brk">{'}'}</span>;
  if (line.includes(':') && line.trim().startsWith('  ') === false && line.includes('[')) {
    return <><span className="c-kw">const </span><span className="c-var">career</span><span className="c-typ">: Experience[]</span><span> = </span><span className="c-brk">[</span></>;
  }
  if (line === '];') return <span className="c-brk">];</span>;
  if (line === '') return null;
  if (line.includes('{ role:')) {
    const m = line.match(/"([^"]+)"/);
    return (
      <span className="pl-4">
        <span className="c-brk">{'{ '}</span>
        <span className="c-prop">role</span>
        <span>: </span>
        <span className="c-str">"{m ? m[1] : ''}"</span>
        <span className="c-brk">, ... {'}'}</span>
        <span>,</span>
      </span>
    );
  }
  const m = line.match(/(\w+): (\w+);/);
  if (m) {
    return (
      <span className="pl-4">
        <span className="c-prop">{m[1]}</span>
        <span>: </span>
        <span className="c-typ">{m[2]}</span>
        <span>;</span>
      </span>
    );
  }
  return <span>{line}</span>;
}

function JobCard({ job, index, inView }) {
  const { ref, inView: cardIn } = useInView({ triggerOnce: false, threshold: 0.1 });

  return (
    <div ref={ref} className="relative"
      style={{ opacity: cardIn ? 1 : 0, transform: cardIn ? 'none' : 'translateX(-20px)', transition: `all 0.5s ease ${index * 0.15}s` }}>
      {/* Git log line */}
      <div className="flex items-center gap-2 mb-2 font-mono text-xs text-gray-400">
        <GitCommit size={12} className="flex-shrink-0" style={{ color: job.color }} />
        <span style={{ color: job.color }}>{job.hash}</span>
        <span className="c-cmt">—</span>
        <span className="c-cmt">{job.period}</span>
        {job.current && (
          <span className="ml-1 bg-green-100 text-green-700 text-xs px-1.5 py-0.5 rounded-full font-mono">
            ● current
          </span>
        )}
      </div>

      <div className="editor-window ml-4 sm:ml-5">
        <div className="editor-titlebar">
          <span className="dot" style={{ background: '#ff5f56' }} />
          <span className="dot" style={{ background: '#ffbd2e' }} />
          <span className="dot" style={{ background: '#27c93f' }} />
          <div className="ml-3 flex items-center gap-2 min-w-0">
            <GitBranch size={11} style={{ color: job.color }} className="flex-shrink-0" />
            <span className="font-mono text-xs truncate" style={{ color: job.color }}>{job.branch}</span>
            <span className="text-gray-400 text-xs hidden sm:inline">— {job.location}</span>
          </div>
        </div>
        <div className="p-3 sm:p-4">
          <div className="flex flex-wrap items-start gap-x-3 gap-y-0.5 mb-3">
            <span className="font-mono text-sm font-bold text-gray-900">{job.role}</span>
            <span className="font-mono text-xs text-gray-500 flex items-center gap-1">
              <Briefcase size={10} /> {job.company}
            </span>
          </div>
          <ul className="space-y-1.5">
            {job.points.map((pt, i) => (
              <li key={i} className="flex gap-2 font-mono text-xs text-gray-600 leading-5">
                <span className="flex-shrink-0 c-cmt mt-0.5">→</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.1 });
  const { displayed, done } = useTypewriter(tsLines, { speed: 25, enabled: inView });

  return (
    <section id="experience" ref={ref} className="py-16 sm:py-20 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6 font-mono text-xs text-gray-400 flex items-center gap-2">
          <span className="c-cmt">// 03.</span>
          <span className="c-kw">experience</span>
          <span>.ts</span>
          <span className="flex-1 h-px bg-gray-200 ml-2" />
        </div>

        {/* Type definition */}
        {/* <EditorWindow title="experience.ts" className="mb-8 max-w-md mx-auto">
          <div className="font-mono text-xs sm:text-sm leading-6 code-text">
            {tsLines.map((line, i) => (
              <div key={i} className="flex items-start min-h-[1.5rem]">
                <span className="line-num">{i + 1}</span>
                <span className="flex-1">
                  {displayed[i] !== undefined ? renderTsLine(displayed[i]) : null}
                  {i === displayed.length - 1 && !done && <Cursor />}
                </span>
              </div>
            ))}
          </div>
        </EditorWindow> */}

        {/* Git log timeline */}
        <div className="space-y-5 border-l-2 border-dashed border-gray-200 pl-1">
          {jobs.map((job, i) => (
            <JobCard key={i} job={job} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
