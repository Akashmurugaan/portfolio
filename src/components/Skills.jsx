import { useState } from 'react';
import { useInView } from 'react-intersection-observer';

const tabs = [
  { key: 'frontend', label: 'frontend.js', color: '#9cdcfe' },
  { key: 'backend',  label: 'backend.py',  color: '#4ec9b0' },
  { key: 'tools',    label: 'tools.sh',    color: '#dcdcaa' },
  { key: 'soft',     label: 'soft.md',     color: '#c586c0' },
];

const skillGroups = {
  frontend: {
    color: '#9cdcfe',
    comment: '// React ecosystem & UI layer',
    skills: [
      { name: 'React.js',      icon: '⚛️',  level: 90 },
      { name: 'JavaScript',    icon: '🟨',  level: 88 },
      { name: 'HTML5',         icon: '🌐',  level: 92 },
      { name: 'CSS3',          icon: '🎨',  level: 88 },
      { name: 'Tailwind CSS',  icon: '💨',  level: 90 },
      { name: 'Framer Motion', icon: '🎭',  level: 78 },
      { name: 'Redux',         icon: '🔄',  level: 75 },
      { name: 'Context API',   icon: '🔗',  level: 85 },
    ],
  },
  backend: {
    color: '#4ec9b0',
    comment: '// Server, data & API layer',
    skills: [
      { name: 'FastAPI',       icon: '⚡',  level: 75 },
      { name: 'Python',        icon: '🐍',  level: 78 },
      { name: 'PostgreSQL',    icon: '🐘',  level: 72 },
      { name: 'RESTful APIs',  icon: '🔌',  level: 85 },
      { name: 'SQL',           icon: '🗄️',  level: 74 },
      { name: 'Swagger API',   icon: '📋',  level: 78 },
    ],
  },
  tools: {
    color: '#dcdcaa',
    comment: '// Dev tools & workflow',
    skills: [
      { name: 'Git & GitHub',    icon: '🐙',  level: 88 },
      { name: 'VS Code',         icon: '💻',  level: 95 },
      { name: 'Postman',         icon: '📮',  level: 82 },
      { name: 'Chrome DevTools', icon: '🔧',  level: 85 },
      { name: 'JIRA',            icon: '📊',  level: 75 },
      { name: 'Agile / Scrum',   icon: '🏃',  level: 80 },
    ],
  },
  soft: {
    color: '#c586c0',
    comment: '// People & process skills',
    skills: [
      { name: 'Problem-Solving',    icon: '🧩',  level: 90 },
      { name: 'Communication',      icon: '💬',  level: 85 },
      { name: 'Team Collaboration', icon: '🤝',  level: 88 },
      { name: 'Self-Learning',      icon: '📚',  level: 92 },
      { name: 'Time Management',    icon: '⏰',  level: 85 },
    ],
  },
};

const featured = [
  { name: 'React.js',   color: '#9cdcfe', bg: '#9cdcfe18' },
  { name: 'FastAPI',    color: '#4ec9b0', bg: '#4ec9b018' },
  { name: 'Python',     color: '#dcdcaa', bg: '#dcdcaa18' },
  { name: 'JavaScript', color: '#f0c040', bg: '#f0c04018' },
  { name: 'PostgreSQL', color: '#c586c0', bg: '#c586c018' },
  { name: 'Tailwind',   color: '#ce9178', bg: '#ce917818' },
  { name: 'Git',        color: '#f05033', bg: '#f0503318' },
];

function levelLabel(n) {
  if (n >= 90) return 'Expert';
  if (n >= 80) return 'Advanced';
  if (n >= 70) return 'Proficient';
  return 'Learning';
}
function levelColor(n) {
  if (n >= 90) return '#4ec9b0';
  if (n >= 80) return '#9cdcfe';
  if (n >= 70) return '#dcdcaa';
  return '#c586c0';
}

function SkillCard({ skill, groupColor, inView, delay }) {
  const lc = levelColor(skill.level);
  return (
    <div
      className="editor-window p-3.5 flex flex-col gap-2.5 group hover:shadow-md transition-shadow"
      style={{
        opacity:    inView ? 1 : 0,
        transform:  inView ? 'none' : 'translateY(14px)',
        transition: `opacity 0.4s ease ${delay}s, transform 0.4s ease ${delay}s, box-shadow 0.2s`,
      }}
    >
      {/* Top row: icon + name + badge */}
      <div className="flex items-center gap-2">
        <span className="text-base leading-none">{skill.icon}</span>
        <span className="font-mono text-xs font-semibold text-gray-800 flex-1 truncate">{skill.name}</span>
        <span
          className="font-mono text-xs px-1.5 py-0.5 rounded shrink-0"
          style={{ color: lc, background: lc + '1a', border: `1px solid ${lc}33` }}
        >
          {levelLabel(skill.level)}
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{
            width:           inView ? `${skill.level}%` : '0%',
            background:      `linear-gradient(90deg, ${groupColor}66, ${groupColor})`,
            transition:      `width 0.75s ease ${delay + 0.12}s`,
          }}
        />
      </div>

      {/* Bottom row: comment + percentage */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs c-cmt">// proficiency</span>
        <span className="font-mono text-xs font-bold" style={{ color: groupColor }}>{skill.level}%</span>
      </div>
    </div>
  );
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState('frontend');
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.1 });
  const group = skillGroups[activeTab];
  const tab   = tabs.find(t => t.key === activeTab);

  return (
    <section id="skills" ref={ref} className="py-16 sm:py-20 px-4 sm:px-6 bg-white/60">
      <div className="max-w-5xl mx-auto">

        {/* Section header */}
        <div className="mb-6 font-mono text-xs text-gray-400 flex items-center gap-2">
          <span className="c-cmt">// 02.</span>
          <span className="c-kw">skills</span>
          <span>.json</span>
          <span className="flex-1 h-px bg-gray-200 ml-2" />
        </div>

        {/* Featured tech strip */}
        <div
          className="mb-8 flex flex-wrap gap-2"
          style={{ opacity: inView ? 1 : 0, transition: 'opacity 0.5s ease 0.1s' }}
        >
          <span className="font-mono text-xs text-gray-400 c-cmt self-center mr-1">// core stack →</span>
          {featured.map((f, i) => (
            <span
              key={i}
              className="font-mono text-xs px-2.5 py-1 rounded border font-medium"
              style={{
                color:       f.color,
                background:  f.bg,
                borderColor: f.color + '44',
                opacity:     inView ? 1 : 0,
                transform:   inView ? 'none' : 'translateY(6px)',
                transition:  `all 0.35s ease ${i * 0.06 + 0.15}s`,
              }}
            >
              {f.name}
            </span>
          ))}
        </div>

        {/* VS Code-style tab bar */}
        <div
          className="editor-window overflow-hidden"
          style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(16px)', transition: 'all 0.5s ease 0.2s' }}
        >
          {/* Tab row */}
          <div className="flex border-b border-gray-200 bg-gray-50 overflow-x-auto">
            {tabs.map(t => (
              <button
                key={t.key}
                onClick={() => setActiveTab(t.key)}
                className="flex items-center gap-1.5 px-4 py-2.5 font-mono text-xs whitespace-nowrap border-r border-gray-200 transition-colors relative"
                style={{
                  background:  activeTab === t.key ? '#ffffff' : 'transparent',
                  color:       activeTab === t.key ? t.color   : '#9ca3af',
                  borderBottom: activeTab === t.key ? `2px solid ${t.color}` : '2px solid transparent',
                }}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ background: activeTab === t.key ? t.color : '#d1d5db' }}
                />
                {t.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="p-5">
            {/* Comment line */}
            <div className="font-mono text-xs c-cmt mb-4 flex items-center gap-2">
              <span className="c-kw">const</span>
              <span style={{ color: tab.color }}>{activeTab}</span>
              <span className="text-gray-400">= {'{'}</span>
              <span className="c-cmt ml-1">{group.comment}</span>
            </div>

            {/* Skill cards grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {group.skills.map((skill, si) => (
                <SkillCard
                  key={`${activeTab}-${si}`}
                  skill={skill}
                  groupColor={group.color}
                  inView={inView}
                  delay={si * 0.06}
                />
              ))}
            </div>

            {/* Closing brace */}
            <div className="font-mono text-xs text-gray-400 mt-4">{'}'}</div>
          </div>
        </div>

        {/* Bottom stats */}
        <div
          className="mt-6 grid grid-cols-4 gap-3"
          style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(12px)', transition: 'all 0.5s ease 0.45s' }}
        >
          {[
            { label: 'Frontend',     value: '8',   color: '#9cdcfe' },
            { label: 'Backend/DB',   value: '6',   color: '#4ec9b0' },
            { label: 'Dev Tools',    value: '6',   color: '#dcdcaa' },
            { label: 'Soft Skills',  value: '5',   color: '#c586c0' },
          ].map((s, i) => (
            <div key={i} className="editor-window p-3 text-center">
              <div className="font-mono text-xl font-bold" style={{ color: s.color }}>{s.value}</div>
              <div className="font-mono text-xs text-gray-400 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
