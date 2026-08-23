import { useEffect, useRef, useState } from 'react';
import { CodeBlock } from '../components/CodeBlock';
import { Header } from '../components/Header';
import { navGroups, sections, type SectionId } from '../docs/live2d';
import { githubUrl } from '../site';

function Feature({ icon, children }: { icon: string; children: React.ReactNode }) {
  return <div className="feature"><i className={`bi ${icon}`} />{children}</div>;
}

export function Live2DDocsPage() {
  const contentRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState<SectionId>('overview');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [query, setQuery] = useState('');
  const [openGroups, setOpenGroups] = useState(() =>
    Object.fromEntries(navGroups.map((group) => [group.title, true])) as Record<string, boolean>,
  );

  useEffect(() => {
    document.body.classList.add('docs-page');
    contentRef.current?.scrollTo(0, 0);
    return () => document.body.classList.remove('docs-page');
  }, []);

  useEffect(() => {
    const root = contentRef.current;
    if (!root) return;

    let frame = 0;
    const updateActive = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (root.scrollTop + root.clientHeight >= root.scrollHeight - 8) {
          setActive('faq');
          return;
        }

        const marker = root.getBoundingClientRect().top + 140;
        let current: SectionId = 'overview';
        for (const section of sections) {
          const element = document.getElementById(section.id);
          if (element && element.getBoundingClientRect().top <= marker) current = section.id;
          else break;
        }
        setActive(current);
      });
    };

    root.addEventListener('scroll', updateActive, { passive: true });
    updateActive();
    return () => {
      root.removeEventListener('scroll', updateActive);
      cancelAnimationFrame(frame);
    };
  }, []);

  function goTo(id: SectionId) {
    const root = contentRef.current;
    const element = document.getElementById(id);
    if (!root || !element) return;

    const top = element.getBoundingClientRect().top - root.getBoundingClientRect().top + root.scrollTop - 24;
    root.scrollTo({ top, behavior: 'auto' });
    setActive(id);
    setMobileMenu(false);
  }

  const results = sections.filter((section) => section.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <>
      <Header />
      <div className="product-bar">
        <strong>Sparkle.Live2DView</strong><span>文档</span>
        <a href={githubUrl} target="_blank" rel="noreferrer">GitHub <i className="bi bi-box-arrow-up-right" /></a>
      </div>

      <div className="docs-layout">
        <aside className={`docs-sidebar ${mobileMenu ? 'open' : ''}`}>
          <div className="sidebar-heading"><strong>文档目录</strong><small>v0.1.0-preview.2</small></div>
          {navGroups.map((group) => (
            <section className="nav-group" key={group.title}>
              <button
                className="group-button"
                onClick={() => setOpenGroups((current) => ({ ...current, [group.title]: !current[group.title] }))}
                aria-expanded={openGroups[group.title]}
              >
                <span>{group.title}</span><i className="bi bi-chevron-down" />
              </button>
              {openGroups[group.title] && (
                <div className="group-items">
                  {group.items.map((item) => (
                    <button className={active === item.id ? 'active' : ''} key={item.id} onClick={() => goTo(item.id)}>{item.label}</button>
                  ))}
                </div>
              )}
            </section>
          ))}
        </aside>

        <main className="docs-content" ref={contentRef}>
          <div className="docs-toolbar">
            <button className="mobile-toc-button" onClick={() => setMobileMenu(!mobileMenu)}><i className="bi bi-list" /> 目录</button>
            <div className="doc-search">
              <i className="bi bi-search" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索本篇文档" />
              {query && <div className="search-results">{results.map((item) => <button key={item.id} onClick={() => { goTo(item.id); setQuery(''); }}>{item.label}</button>)}</div>}
            </div>
          </div>

          <article id="overview">
            <small>文档 / Sparkle.Live2DView / 项目简介</small>
            <h1>Sparkle.Live2DView</h1>
            <p className="lead">Sparkle Studio 旗下的 Avalonia Live2D 控件，用于在桌面应用中加载和显示 Cubism 模型。</p>
            <p>项目使用 OpenGL 渲染，封装了模型加载、基础交互和动作播放等常用能力。</p>
            <div className="article-actions">
              <a className="button dark" href={githubUrl} target="_blank" rel="noreferrer"><i className="bi bi-github" /> GitHub</a>
              <a className="button outline" href="https://www.nuget.org/packages/Sparkle.Live2DView" target="_blank" rel="noreferrer"><i className="bi bi-box-seam" /> NuGet</a>
            </div>
            <h2>主要特点</h2>
            <div className="feature-grid">
              <Feature icon="bi-window">Avalonia 原生控件</Feature>
              <Feature icon="bi-gpu-card">OpenGL 硬件渲染</Feature>
              <Feature icon="bi-mouse">基础交互控制</Feature>
              <Feature icon="bi-play-circle">动作与表情播放</Feature>
            </div>
          </article>

          <article id="requirements">
            <h2>使用要求</h2>
            <p>当前预览版面向 <strong>Windows x64</strong>、<strong>.NET 8</strong> 和 <strong>Avalonia 11</strong>。此外还需要 Cubism SDK for Native 中的 <code>Live2DCubismCore.dll</code>，以及你有权使用的 Live2D 模型。</p>
            <div className="notice warning"><strong>注意：</strong>NuGet 包不附带 Cubism Core 和模型文件。</div>
          </article>

          <article id="install"><h2>安装</h2><p>在 Avalonia 项目目录中安装预览版 NuGet 包：</p><CodeBlock name="install" language="powershell" /></article>

          <article id="first-model">
            <h2>显示模型</h2>
            <p>将模型放入项目资源目录，并确保 Cubism Core 会复制到程序输出目录。然后在 XAML 中加入命名空间并使用控件：</p>
            <CodeBlock name="xaml" language="xml" />
            <p><code>ModelDirectory</code> 指向模型文件夹，<code>ModelName</code> 填写模型名称，不需要文件后缀。</p>
          </article>

          <article id="capabilities"><h2>功能概览</h2><p>控件提供模型定位、缩放、视线跟随、动作与表情播放、参数控制和 Hit Area 检测。下面列出常用接口。</p></article>
          <article id="interaction"><h2>交互控制</h2><p>视线跟随、拖动和滚轮缩放默认开启，也可以通过代码调整模型位置和缩放。</p><CodeBlock name="interaction" /></article>
          <article id="motion"><h2>动作与渲染</h2><p>播放指定或随机动作，并控制自动待机、透明度和渲染帧率。</p><CodeBlock name="motion" /></article>
          <article id="parameter"><h2>Parameter API</h2><p>通过参数 ID 修改模型参数；需要持续固定参数时使用覆盖。</p><CodeBlock name="parameter" /></article>
          <article id="hit-area"><h2>Hit Area</h2><p>检测指定区域或获取当前命中的全部区域，并监听区域按下事件。</p><CodeBlock name="hit" /><div className="notice">区域信息来自 <code>.model3.json</code>。</div></article>

          <article id="faq">
            <h2>常见问题</h2>
            <details open><summary>模型没有显示</summary><p>检查输出目录中是否包含 Live2DCubismCore.dll、model3.json、moc3 和贴图文件。</p></details>
            <details><summary>程序无法加载 Core</summary><p>确认项目和 Cubism Core 均为 Windows x64，并检查 DLL 是否位于程序输出目录。</p></details>
          </article>
        </main>

        <aside className="page-toc">
          <strong>本页目录</strong>
          {sections.map((item) => <button className={active === item.id ? 'active' : ''} key={item.id} onClick={() => goTo(item.id)}>{item.label}</button>)}
        </aside>
      </div>
    </>
  );
}
