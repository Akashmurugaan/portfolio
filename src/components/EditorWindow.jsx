export function EditorWindow({ title = 'portfolio.jsx', children, className = '' }) {
  return (
    <div className={`editor-window ${className}`}>
      <div className="editor-titlebar">
        <span className="dot" style={{ background: '#ff5f56' }} />
        <span className="dot" style={{ background: '#ffbd2e' }} />
        <span className="dot" style={{ background: '#27c93f' }} />
        <span className="ml-3 text-xs text-gray-500 font-mono select-none">{title}</span>
      </div>
      <div className="p-4 sm:p-5 overflow-x-auto">{children}</div>
    </div>
  );
}

export function TerminalWindow({ title = 'bash', children, className = '' }) {
  return (
    <div className={`terminal-window ${className}`}>
      <div className="terminal-bar">
        <span className="dot" style={{ background: '#ff5f56' }} />
        <span className="dot" style={{ background: '#ffbd2e' }} />
        <span className="dot" style={{ background: '#27c93f' }} />
        <span className="ml-3 text-xs text-gray-400 font-mono select-none">{title}</span>
      </div>
      <div className="p-4 sm:p-5 overflow-x-auto">{children}</div>
    </div>
  );
}

export function CodeLine({ num, children, className = '' }) {
  return (
    <div className={`flex items-start font-mono text-xs sm:text-sm leading-6 ${className}`}>
      <span className="line-num select-none flex-shrink-0">{num}</span>
      <span className="flex-1 whitespace-pre-wrap break-all">{children}</span>
    </div>
  );
}

export function Cursor() {
  return <span className="cursor" />;
}
