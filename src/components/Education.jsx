import { useInView } from 'react-intersection-observer';
import { useTypewriter } from '../hooks/useTypewriter';
import { EditorWindow, Cursor } from './EditorWindow';
import { GraduationCap, Award, BookOpen, Calendar } from 'lucide-react';

const mdLines = [
  '# Education & Certifications',
  '',
  '## Academic Background',
  '',
  '### MSc Computer Science',
  '- Institution : Rathinam College of Arts & Science',
  '- Location    : Coimbatore, India',
  '- Period      : June 2021 – May 2023',
  '- Score       : 81%',
  '',
  '### BSc Computer Science',
  '- Institution : Bishop Heber College',
  '- Location    : Tiruchirappalli, India',
  '- Period      : June 2018 – April 2021',
  '- Score       : 69%',
  '',
  '## Certifications',
  '',
  '### Python Full Stack Development',
  '- Provider : Pyspider Software Training Institute',
  '- Location : Bangalore',
  '- Period   : July 2023 – March 2024',
];

function renderMdLine(line) {
  if (line.startsWith('# ')) return <span className="c-kw font-bold text-base">{line}</span>;
  if (line.startsWith('## ')) return <span className="c-typ font-semibold">{line}</span>;
  if (line.startsWith('### ')) return <span className="c-fn font-semibold">{line}</span>;
  if (line.startsWith('- ')) {
    const [label, ...rest] = line.slice(2).split(':');
    return (
      <span className="pl-4">
        <span className="c-prop">- {label}:</span>
        <span className="c-str">{rest.join(':')}</span>
      </span>
    );
  }
  return null;
}

const degrees = [
  {
    icon: <GraduationCap size={16} />,
    degree: 'Master of Science in Computer Science',
    school: 'Rathinam College of Arts and Science',
    location: 'Coimbatore, India',
    period: 'June 2021 – May 2023',
    score: '81%',
    color: '#4ec9b0',
  },
  {
    icon: <BookOpen size={16} />,
    degree: 'Bachelor of Science in Computer Science',
    school: 'Bishop Heber College',
    location: 'Tiruchirappalli, India',
    period: 'June 2018 – April 2021',
    score: '69%',
    color: '#9cdcfe',
  },
];

const cert = {
  icon: <Award size={16} />,
  title: 'Python Full Stack Development',
  provider: 'Pyspider Software Training Institute',
  location: 'Bangalore',
  period: 'July 2023 – March 2024',
  points: [
    'Frontend: React.js, JavaScript, HTML5, CSS3, Tailwind CSS',
    'Backend: Python, FastAPI, SQL, PostgreSQL',
    'RESTful API integration & database management',
    'Multiple end-to-end full-stack projects',
  ],
  color: '#c586c0',
};

export default function Education() {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.1 });
  const { displayed, done } = useTypewriter(mdLines, { speed: 18, enabled: inView });

  return (
    <section id="education" ref={ref} className="py-16 sm:py-20 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6 font-mono text-xs text-gray-400 flex items-center gap-2">
          <span className="c-cmt">// 05.</span>
          <span className="c-kw">education</span>
          <span>.md</span>
          <span className="flex-1 h-px bg-gray-200 ml-2" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Markdown code panel */}
          <EditorWindow title="education.md">
            <div className="font-mono text-xs leading-6 code-text max-h-80 over-flow-y-auto">
              {mdLines.map((line, i) => (
                <div key={i} className="flex items-start min-h-[1.5rem]">
                  <span className="line-num">{i + 1}</span>
                  <span className="flex-1 whitespace-pre">
                    {displayed[i] !== undefined ? (renderMdLine(displayed[i]) ?? <span className="text-gray-200">·</span>) : null}
                    {i === displayed.length - 1 && !done && <Cursor />}
                  </span>
                </div>
              ))}
            </div>
          </EditorWindow>

          {/* Cards */}
          <div className="space-y-4">
            {degrees.map((d, i) => (
              <div key={i}
                className="editor-window p-4"
                style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(14px)', transition: `all 0.45s ease ${i * 0.12}s` }}>
                <div className="flex items-start gap-3">
                  <div className="p-1.5 rounded mt-0.5" style={{ background: d.color + '22', color: d.color }}>
                    {d.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-mono text-xs font-bold text-gray-900 leading-tight">{d.degree}</div>
                    <div className="font-mono text-xs text-gray-500 mt-0.5">{d.school}</div>
                    <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                      <span className="font-mono text-xs text-gray-400 flex items-center gap-1">
                        <Calendar size={9} /> {d.period}
                      </span>
                      <span className="font-mono text-xs font-semibold" style={{ color: d.color }}>{d.score}</span>
                      <span className="font-mono text-xs text-gray-400">{d.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Certification */}
            <div className="editor-window p-4"
              style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(14px)', transition: 'all 0.45s ease 0.25s' }}>
              {/* import-style header */}
              <div className="font-mono text-xs c-cmt mb-2">{'/* Certification */'}</div>
              <div className="font-mono text-xs mb-3">
                <span className="c-kw">import </span>
                <span className="c-brk">{'{ '}</span>
                <span className="c-fn">FullStack</span>
                <span className="c-brk">{' }'}</span>
                <span className="c-kw"> from </span>
                <span className="c-str">"Pyspider"</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-1.5 rounded mt-0.5" style={{ background: cert.color + '22', color: cert.color }}>
                  {cert.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-mono text-xs font-bold text-gray-900">{cert.title}</div>
                  <div className="font-mono text-xs text-gray-500">{cert.provider} · {cert.location}</div>
                  <div className="font-mono text-xs text-gray-400 flex items-center gap-1 mt-1">
                    <Calendar size={9} /> {cert.period}
                  </div>
                  <ul className="mt-2 space-y-1">
                    {cert.points.map((p, i) => (
                      <li key={i} className="font-mono text-xs text-gray-500 flex gap-1.5">
                        <span style={{ color: cert.color }}>▸</span>{p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
