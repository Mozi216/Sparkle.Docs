import { Header } from '../components/Header';
import { assetPath, bilibiliUrl, githubUrl, sitePath } from '../site';

export function HomePage() {
  return (
    <>
      <Header />
      <main>
        <section className="home-hero">
          <div className="hero-background" />
          <div className="home-container hero-layout">
            <div className="hero-copy">
              <span className="eyebrow">SPARKLE STUDIO</span>
              <h1>Sparkle.Docs</h1>
              <p>Sparkle Studio 文档中心</p>
              <div className="hero-actions">
                <a className="button primary" href={sitePath('docs/live2dview/')}>查看文档 <i className="bi bi-arrow-right" /></a>
                <a className="button secondary" href={githubUrl} target="_blank" rel="noreferrer"><i className="bi bi-github" /> GitHub</a>
              </div>
            </div>
            <img className="hero-character" src={assetPath('marisa-v2.png')} alt="雾雨魔理沙" />
          </div>
        </section>

        <section className="projects">
          <div className="home-container">
            <header className="section-heading">
              <span>DOCUMENTATION</span>
              <h2>项目文档</h2>
              <p>选择项目并查看对应文档。</p>
            </header>

            <div className="project-grid">
              <a className="project-card" href={sitePath('docs/live2dview/')}>
                <div className="project-card-top">
                  <span className="project-icon"><i className="bi bi-person-bounding-box" /></span>
                  <span className="project-status">持续开发中</span>
                </div>
                <h3>Sparkle.Live2DView</h3>
                <p>面向 Avalonia 的 Live2D Cubism 控件，支持 OpenGL 渲染、动作、参数和命中检测。</p>
                <div className="tags"><span>Avalonia 11</span><span>.NET 8</span><span>Windows x64</span></div>
                <strong>打开文档 <i className="bi bi-arrow-up-right" /></strong>
              </a>

              <div className="project-card future-card">
                <span className="project-icon muted"><i className="bi bi-grid" /></span>
                <h3>更多项目</h3>
                <p>后续 Sparkle Studio 项目会在这里加入各自的文档入口。</p>
              </div>
            </div>
          </div>
        </section>

        <section className="follow-section">
          <div className="home-container follow-layout">
            <div><h2>关注项目进展</h2><p>查看源代码、提交问题或观看项目演示。</p></div>
            <div className="follow-links">
              <a className="github-link" href={githubUrl} target="_blank" rel="noreferrer"><i className="bi bi-github" /> GitHub 仓库</a>
              <a className="bilibili-link" href={bilibiliUrl} target="_blank" rel="noreferrer"><i className="bi bi-play-btn" /> B站主页</a>
            </div>
          </div>
        </section>
      </main>

      <footer><div className="home-container"><strong>Sparkle.Docs</strong><p>Sparkle Studio 文档中心</p></div></footer>
    </>
  );
}
