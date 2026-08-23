import { useEffect, useState } from 'react';
import { bilibiliUrl, githubUrl, sitePath } from '../site';

type Theme = 'light' | 'dark';

function preferredTheme(): Theme {
  const saved = localStorage.getItem('sparkle-theme');
  if (saved === 'light' || saved === 'dark') return saved;
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(preferredTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const media = matchMedia('(prefers-color-scheme: dark)');
    const followSystem = (event: MediaQueryListEvent) => {
      if (!localStorage.getItem('sparkle-theme')) {
        setTheme(event.matches ? 'dark' : 'light');
      }
    };
    media.addEventListener('change', followSystem);
    return () => media.removeEventListener('change', followSystem);
  }, []);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('sparkle-theme', next);
    setTheme(next);
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href={sitePath()}>
          <img src={sitePath('logo-transparent.png')} alt="" />
          <span><strong>Sparkle.Docs</strong><small>Sparkle Studio 文档中心</small></span>
        </a>

        <button className="menu-button" onClick={() => setOpen(!open)} aria-label="展开导航" aria-expanded={open}>
          <i className="bi bi-list" />
        </button>

        <nav className={open ? 'open' : ''}>
          <a href={sitePath()}>首页</a>
          <a href={sitePath('docs/live2dview/')}>文档</a>
          <a href={githubUrl} target="_blank" rel="noreferrer"><i className="bi bi-github" /> 仓库</a>
          <a href={bilibiliUrl} target="_blank" rel="noreferrer"><i className="bi bi-play-btn" /> B站主页</a>
          <button className="theme-button" onClick={toggleTheme} aria-label="切换明暗主题">
            <i className={`bi ${theme === 'dark' ? 'bi-sun' : 'bi-moon-stars'}`} />
          </button>
        </nav>
      </div>
    </header>
  );
}
