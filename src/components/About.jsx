import { useInView } from 'react-intersection-observer';
import { useTypewriter } from '../hooks/useTypewriter';
import { EditorWindow, Cursor } from './EditorWindow';
import { User, Code2, Zap, Globe } from 'lucide-react';

const codeLines = [
  '/**',
  ' * @developer Akash M',
  ' * @role      Software Developer',
  ' * @location  Nagercoil, Tamil Nadu',
  ' */',
  '',
  'const akash = {',
  '  summary: `Software Developer with 1+ year`,',
  '  experience: `building responsive web apps`,',
  '  core: `React.js · JavaScript ES6+ · UI Frameworks`,',
  '  backend: `FastAPI · Python · PostgreSQL`,',
  '  speciality: `Reusable components & API integration`,',
  '',
  '  passion: [',
  '    "Clean, maintainable code",',
  '    "Performance optimization",',
  '    "User-centric design",',
  '    "Open Source Contribution",',
  '  ],',
  '',
  '  languages: ["English (Professional)", "Tamil (Native)"],',
  '  availability: "Immediate",',
  '};',
];

function renderLine(text) {
  if (text === '' || text === undefined) return <br />;
  if (text.startsWith('/**') || text.startsWith(' */') || text.startsWith(' * ')) {
    return <span className="c-cmt">{text}</span>;
  }
  if (text === 'const akash = {' || text === '};') {
    return <>
      {text.includes('const') && <><span className="c-kw">const </span><span className="c-var">akash</span><span> = </span><span className="c-brk">{'{'}</span></>}
      {text === '};' && <span className="c-brk">{'};'}</span>}
    </>;
  }
  if (text === '  passion: [' || text === '  ],') {
    return <span className="pl-4 c-prop">{text.trim().replace(':', '')}{text.includes(':') ? <span className="text-gray-800">: [</span> : '],'}</span>;
  }
  if (text.startsWith('  ') && text.includes(':')) {
    const [k, ...rest] = text.trim().split(':');
    const val = rest.join(':');
    return (
      <span className="pl-4">
        <span className="c-prop">{k}</span>
        <span className="text-gray-800">:</span>
        <span className="c-str">{val}</span>
      </span>
    );
  }
  if (text.startsWith('    ')) {
    return <span className="pl-8 c-str">{text.trim()}</span>;
  }
  return <span>{text}</span>;
}

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.15 });
  const { displayed, done } = useTypewriter(codeLines, { speed: 22, enabled: inView });

  return (
    <section id="about" ref={ref} className="py-16 sm:py-20 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <div className="mb-6 font-mono text-xs text-gray-400 flex items-center gap-2">
          <span className="c-cmt">// 01.</span>
          <span className="c-kw">about</span>
          <span>.me()</span>
          <span className="flex-1 h-px bg-gray-200 ml-2" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Code editor */}
          <EditorWindow title="about.js">
            <div className="font-mono text-xs sm:text-sm leading-6 code-text">
              {codeLines.map((line, i) => (
                <div key={i} className="flex items-start min-h-[1.5rem]">
                  <span className="line-num">{i + 1}</span>
                  <span className="flex-1 whitespace-pre-wrap">
                    {displayed[i] !== undefined ? renderLine(displayed[i]) : null}
                    {i === displayed.length - 1 && !done && <Cursor />}
                  </span>
                </div>
              ))}
            </div>
          </EditorWindow>

          {/* Info cards */}
          <div className="space-y-3">
            {[
              {
                icon: <User size={14} />,
                title: 'Who I Am',
                text: 'A passionate Software Developer from Nagercoil, Tamil Nadu with 1+ year of professional experience crafting responsive, performant web applications.',
                color: 'blue',
              },
              {
                icon: <Code2 size={14} />,
                title: 'What I Do',
                text: 'Specialized in React.js ecosystem — building reusable components, integrating RESTful APIs, and recently expanding into backend with FastAPI & PostgreSQL.',
                color: 'green',
              },
              {
                icon: <Zap size={14} />,
                title: 'My Edge',
                text: 'Focus on performance optimization — code splitting, lazy loading, state management. Delivered 40% faster page interactions and 35% bundle size reduction.',
                color: 'yellow',
              },
              {
                icon: <Globe size={14} />,
                title: 'Beyond Code',
                text: 'Interested in Frontend Architecture, UI/UX Design, Open Source Contribution, and Technical Blogging. Fluent in English and Tamil.',
                color: 'purple',
              },
            ].map((card, i) => (
              <div key={i} style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(12px)', transition: `all 0.4s ease ${i * 0.1 + 0.2}s` }}
                className={`editor-window p-3 sm:p-4 flex gap-3`}>
                <div className={`mt-0.5 p-1.5 rounded ${{
                  blue: 'bg-blue-100 text-blue-600',
                  green: 'bg-green-100 text-green-600',
                  yellow: 'bg-yellow-100 text-yellow-600',
                  purple: 'bg-purple-100 text-purple-600',
                }[card.color]}`}>
                  {card.icon}
                </div>
                <div>
                  <p className="font-mono text-xs font-semibold text-gray-800 mb-0.5">{card.title}</p>
                  <p className="font-sans text-xs text-gray-500 leading-relaxed">{card.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
