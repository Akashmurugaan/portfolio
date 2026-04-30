import { Mail, Heart } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white/80 py-6 px-4">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="font-mono text-xs text-gray-500">
          <span className="c-cmt">// </span>
          <span className="c-kw">const </span>
          <span className="c-var">footer </span>
          <span>= </span>
          <span className="c-str">"Built by Akash M"</span>
          <span className="c-cmt"> + React + Tailwind</span>
        </div>
        <div className="flex items-center gap-3">
          {[
            { icon: <GithubIcon size={14} />, href: 'https://github.com/akashmurugaan', label: 'GitHub' },
            { icon: <LinkedinIcon size={14} />, href: 'https://www.linkedin.com/in/akashmurugan03/', label: 'LinkedIn' },
            { icon: <Mail size={14} />, href: 'mailto:akashmurugan@gmail.com', label: 'Email' },
          ].map((l, i) => (
            <a key={i} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={l.label}
              className="text-gray-400 hover:text-blue-600 transition-colors">
              {l.icon}
            </a>
          ))}
        </div>
        <div className="font-mono text-xs text-gray-400 flex items-center gap-1">
          <span>Made with</span>
          <Heart size={10} className="text-red-400" fill="currentColor" />
          <span>in Tamil Nadu</span>
        </div>
      </div>
    </footer>
  );
}
