import { useEffect, useRef, useState } from 'react';
import { CodeBlock } from '../components/CodeBlock';
import { Header } from '../components/Header';
import { navGroups, sections, type SectionId } from '../docs/live2d';
import { githubUrl } from '../site';

function Feature({ icon, title, children }: { icon: string; title: string; children: React.ReactNode }) {
  return <div className="feature"><i className={`bi ${icon}`} /><span><strong>{title}</strong><small>{children}</small></span></div>;
}

type ApiRow = [name: string, type: string, description: string];

function ApiTable({ rows }: { rows: ApiRow[] }) {
  return (
    <div className="table-scroll">
      <table className="api-table">
        <thead><tr><th>名称</th><th>类型 / 返回值</th><th>说明</th></tr></thead>
        <tbody>{rows.map(([name, type, description]) => <tr key={name}><td><code>{name}</code></td><td>{type}</td><td>{description}</td></tr>)}</tbody>
      </table>
    </div>
  );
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
              {query && <div className="search-results">{results.length > 0 ? results.map((item) => <button key={item.id} onClick={() => { goTo(item.id); setQuery(''); }}>{item.label}</button>) : <span>没有匹配的章节</span>}</div>}
            </div>
          </div>

          <article id="overview">
            <small>文档 / Sparkle.Live2DView / 项目简介</small>
            <h1>Sparkle.Live2DView</h1>
            <p className="lead">把 Live2D Cubism 模型放进 Avalonia 应用里，用 OpenGL 渲染，再通过 C# 控制它。</p>
            <p><code>Live2DView</code> 就是一个普通 Avalonia 控件，可以放进窗口、<code>Border</code>、面板或桌面组件。视线跟随、拖动、动作、参数和点击区域都已经封装好，不用自己接 Cubism 的渲染流程。</p>
            <div className="article-actions">
              <a className="button dark" href={githubUrl} target="_blank" rel="noreferrer"><i className="bi bi-github" /> GitHub</a>
              <a className="button outline" href="https://www.nuget.org/packages/Sparkle.Live2DView" target="_blank" rel="noreferrer"><i className="bi bi-box-seam" /> NuGet</a>
            </div>
            <h2>目前支持</h2>
            <div className="feature-grid">
              <Feature icon="bi-file-earmark-code" title="模型加载">读取 Cubism .model3.json 模型及其关联资源</Feature>
              <Feature icon="bi-gpu-card" title="OpenGL 渲染">硬件渲染、透明背景、透明度和帧率控制</Feature>
              <Feature icon="bi-mouse" title="指针交互">视线跟随、左键拖动、滚轮缩放和主动控制</Feature>
              <Feature icon="bi-play-circle" title="模型控制">动作、表情、Parameter 和 Hit Area API</Feature>
            </div>
            <div className="notice">做桌面助手、模型预览器、直播辅助组件，或者只是想在 Avalonia 窗口里放一个 Live2D，都可以从这个控件开始。</div>
          </article>

          <article id="requirements">
            <h2>环境与限制</h2>
            <p>先把下面几项对上，尤其是 x64。项目能编译但模型不出现，很多时候就是进程架构或 Core 文件放错了。</p>
            <ApiTable rows={[
              ['操作系统', 'Windows x64', '当前版本只面向 64 位 Windows。'],
              ['目标框架', '.NET 8', '应用项目应以 net8.0 为目标框架。'],
              ['UI 框架', 'Avalonia 11.3.11', '控件项目当前引用的 Avalonia 版本。'],
              ['Cubism Core', 'Live2DCubismCore.dll', '从 Cubism SDK for Native 获取 Windows x64 版本。'],
              ['模型', '.model3.json', '模型及贴图、动作等文件需由你自行准备并确认许可。'],
            ]} />
            <div className="notice warning"><strong>NuGet 包不包含：</strong><code>Live2DCubismCore.dll</code>、Live2D 模型和官方示例资源。它们有各自的许可协议，不能随控件包直接分发。</div>
          </article>

          <article id="install">
            <h2>安装 NuGet</h2>
            <p>在 Avalonia 应用项目目录里执行命令。建议先固定到 <code>0.1.0-preview.2</code>，这样换一台电脑恢复项目时，不会悄悄装上行为不同的新预览版。</p>
            <CodeBlock name="install" language="powershell" />
            <p>装完就行，不需要去 <code>App.axaml</code> 注册主题或资源字典。等会儿在 XAML 里加一行 <code>using:Sparkle.Live2DView</code> 即可。</p>
          </article>

          <article id="project-config">
            <h2>配置项目</h2>
            <p>这一步最容易漏：打开应用项目的 <code>.csproj</code>，把进程设为 x64，并明确告诉 MSBuild 把模型和 Cubism Core 复制出去。</p>
            <CodeBlock name="project" language="xml" />
            <h3>配置结果</h3>
            <ul>
              <li><code>PlatformTarget=x64</code> 让进程架构与 Windows x64 Core 一致。</li>
              <li>模型仍位于输出目录的 <code>Assets/Models</code> 中，相对路径不会改变。</li>
              <li><code>Link="Live2DCubismCore.dll"</code> 会把 Core 放到 exe 同级，而不是保留原来的 <code>runtimes</code> 层级。</li>
              <li><code>CopyToPublishDirectory</code> 可避免开发时正常、发布后却缺少文件。</li>
            </ul>
          </article>

          <article id="model-files">
            <h2>准备模型文件</h2>
            <p>一个模型放一个文件夹，后面换模型时会省事很多。模型并不只有一个 <code>.model3.json</code>，它引用的 moc3、贴图、物理、Pose、动作和表情文件也得一起带上，目录关系不要改。</p>
            <CodeBlock name="files" language="text" />
            <div className="notice"><strong>路径规则：</strong><code>ModelDirectory</code> 相对于应用输出目录；<code>ModelName</code> 是 <code>.model3.json</code> 前面的文件名。例如上面的路径对应目录 <code>Assets/Models/Hiyori</code> 和名称 <code>Hiyori</code>。</div>
          </article>

          <article id="first-model">
            <h2>显示第一个模型</h2>
            <p>现在可以上控件了。在 XAML 根节点声明命名空间，再放一个 <code>Live2DView</code>。想要圆角的话，用外层 <code>Border</code> 裁剪最省事。</p>
            <CodeBlock name="xaml" language="xml" />
            <h3>两个必填路径属性</h3>
            <ApiTable rows={[
              ['ModelDirectory', 'string', '包含 model3.json 的目录，相对路径以程序输出目录为基准。'],
              ['ModelName', 'string', '模型文件名，不包含 .model3.json 后缀。'],
            ]} />
            <p>控件背景为透明，可由外层 <code>Border</code> 或页面决定背景色。控件尺寸来自 Avalonia 布局系统，因此也可以使用 <code>Grid</code> 比例、固定尺寸或最小尺寸约束。</p>
          </article>

          <article id="load-state">
            <h2>等待模型加载</h2>
            <p>模型不是在窗口构造的一瞬间就准备好了，它要等 OpenGL 上下文初始化。动作、表情、参数和 Hit Area 都放到 <code>ModelLoaded</code> 之后再读，别和加载时机较劲。</p>
            <CodeBlock name="loaded" />
            <ApiTable rows={[
              ['IsModelLoaded', 'bool', '当前模型是否已经完成加载。'],
              ['Motions', 'IReadOnlyList<string>', '模型中可播放的动作名称。'],
              ['Expressions', 'IReadOnlyList<string>', '模型中可用的表情名称。'],
              ['Parameters', 'IReadOnlyList<string>', '参数 ID 列表。'],
              ['ParameterDetails', 'IReadOnlyList<Live2DParameterInfo>', '包含当前值、默认值和范围的参数信息。'],
              ['HitAreas', 'IReadOnlyList<Live2DHitArea>', 'model3.json 声明的命中区域。'],
            ]} />
            <div className="notice warning">一直收不到回调时，先查模型路径和 Core。调试输出里带 <code>[Cubism]</code> 的日志通常比空白窗口更能说明问题。</div>
          </article>

          <article id="interaction">
            <h2>视线、拖动与缩放</h2>
            <p>视线跟随、左键拖动和滚轮缩放默认都开着。不需要哪一项就单独关掉；<code>CanDrag</code> 和 <code>CanZoom</code> 还是 Avalonia StyledProperty，可以直接做数据绑定。</p>
            <CodeBlock name="interactionXaml" language="xml" />
            <h3>主动控制视图</h3>
            <p><code>LookAt</code> 要的是控件内指针坐标和当前视口尺寸，<code>PanBy</code> 要的是像素移动量和视口高度。绝对位置会限制在 -2～2，缩放会限制在 0.5～3；正常布局建议先在 -1～1 内调。</p>
            <CodeBlock name="interaction" />
            <p>需要同步滑块、保存布局或显示当前状态时，可以监听 <code>ViewChanged</code>：</p>
            <CodeBlock name="viewChanged" />
            <div className="notice"><code>IsDragEnabled</code> 和 <code>IsWheelZoomEnabled</code> 是为旧代码保留的别名，新代码建议使用 <code>CanDrag</code> 和 <code>CanZoom</code>。</div>
          </article>

          <article id="motion">
            <h2>动作与表情</h2>
            <p>动作名是模型自己定义的，别默认每个模型都有 <code>Idle_0</code>。加载完成后先看 <code>Motions</code>；<code>PlayMotion</code> 找到动作会返回 <code>true</code>。</p>
            <CodeBlock name="motion" />
            <h3>自动待机</h3>
            <p>自动待机默认关闭。<code>SetAutomaticIdle(true)</code> 会让模型在空闲时随机播放待机动作。模型本身没有对应动作，自然也不会自动补出来。<code>PlayNextMotion()</code> 则按 <code>Motions</code> 的顺序循环播放，并返回一条状态文字。</p>
            <div className="notice"><code>MotionStarted</code> 播放指定动作时给出动作名；调用 <code>PlayRandomMotion("Idle")</code> 时，目前给出的是 <code>Idle（随机）</code>，不是最终抽中的动作文件名。</div>
            <h3>随机表情</h3>
            <p>表情来自模型引用的独立表情文件。先检查 <code>Expressions.Count</code>，再调用随机表情接口：</p>
            <CodeBlock name="expression" />
          </article>

          <article id="rendering">
            <h2>显示与渲染</h2>
            <p>这三个接口都应该在模型加载后调用。窗口最小化或模型暂时不可见时暂停渲染，常驻桌面应用会省下一些没必要的开销。</p>
            <CodeBlock name="rendering" />
            <ApiTable rows={[
              ['SetOpacity(float)', 'void', '设置模型整体透明度，输入值会限制在 0 到 1。'],
              ['SetFramesPerSecond(int)', 'void', '设置目标帧率，输入值会限制在 1 到 120。'],
              ['SetRenderingPaused(bool)', 'void', '暂停或恢复渲染循环。'],
            ]} />
            <div className="notice">默认目标帧率是 60 FPS。桌面常驻组件可以先试 30 FPS；继续往下降虽然更省资源，但动作和物理也会明显变得不够顺。</div>
          </article>

          <article id="parameter">
            <h2>Parameter API</h2>
            <p>不同模型的参数不完全一样。示例里常见的 <code>ParamAngleX</code>、眼睛参数不代表你的模型一定有，所以先把列表读出来，再决定改哪个。</p>
            <h3>读取参数</h3>
            <CodeBlock name="parameterRead" />
            <p><code>GetParameterValue(id)</code> 可以直接取值，但当模型未加载或 ID 不存在时会抛出 <code>KeyNotFoundException</code>。不确定 ID 时优先使用 <code>TryGetParameter</code>。</p>
            <h3>单次写入与持续覆盖</h3>
            <CodeBlock name="parameterWrite" />
            <p>单次写入参与当前帧计算，随后可能被动作、表情或物理修改。持续覆盖会每帧应用，更适合固定闭眼、叠加角度等状态。</p>
            <p>这些单项写入方法会返回 <code>bool</code>：模型未加载、ID 不存在，或传入非有限数值时会返回 <code>false</code>。<code>weight</code> 会限制在 0～1。批量方法返回成功接收的参数数量，不是简单的成功或失败。</p>
            <ApiTable rows={[
              ['Set', 'Live2DParameterBlendMode', '直接按权重写入目标值。'],
              ['Add', 'Live2DParameterBlendMode', '在当前值上按权重增加指定值。'],
              ['Multiply', 'Live2DParameterBlendMode', '按权重将当前值乘以指定值。'],
            ]} />
            <h3>批量写入与重置</h3>
            <CodeBlock name="parameterBatch" />
            <p><code>ResetParameter</code> 不只是写回默认值，也会移除该参数现有的持续覆盖；<code>ResetAllParameters</code> 会清掉全部覆盖并把所有参数排队恢复到默认值。需要检查某项覆盖时，可以使用 <code>TryGetParameterOverride</code>。</p>
            <div className="notice warning">持续覆盖在动作和表情之后执行，但 Cubism SDK 随后仍会计算呼吸、物理和 Pose。因此由物理系统控制的参数仍可能继续变化。</div>
          </article>

          <article id="hit-area">
            <h2>Hit Area 与 HitTest</h2>
            <p>先看模型有没有声明 Hit Area。它来自 <code>.model3.json</code>，每项包含区域名称和 Drawable ID；有数据后，既能主动检测坐标，也能直接监听左键按下。</p>
            <h3>读取与主动检测</h3>
            <CodeBlock name="hitRead" />
            <p><code>HitTest</code> 只检查指定名称，区域名匹配不区分大小写；<code>HitTestAll</code> 返回该坐标命中的所有区域。传入的坐标是控件内部坐标，控件会处理 DPI、模型位置和缩放换算。</p>
            <h3>监听按下事件</h3>
            <CodeBlock name="hitEvent" />
            <div className="notice"><strong>检测方式：</strong>底层使用区域对应 Drawable 的顶点外接矩形判断，并非逐像素透明度检测。模型没有声明 Hit Area 时，列表和检测结果都会为空。</div>
          </article>

          <article id="api-reference">
            <h2>公开 API 速查</h2>
            <p>以下为当前预览版 <code>Live2DView</code> 的常用公开成员。详细参数和行为以对应章节为准。</p>
            <h3>属性与集合</h3>
            <ApiTable rows={[
              ['ModelDirectory / ModelName', 'string', '模型目录和不带后缀的模型名。'],
              ['IsPointerFollowEnabled', 'bool', '是否让视线跟随指针，默认 true。'],
              ['CanDrag / CanZoom', 'bool', '是否允许左键拖动和滚轮缩放，默认 true。'],
              ['IsModelLoaded', 'bool', '模型是否已经加载完成。'],
              ['Motions / Expressions', '只读列表', '当前模型的动作和表情名称。'],
              ['Parameters / ParameterDetails', '只读列表', '参数 ID 及详细参数数据。'],
              ['HitAreas', '只读列表', '模型声明的命中区域。'],
              ['PositionX / PositionY / Zoom', 'float', '当前模型位置和缩放。'],
            ]} />
            <h3>视图与播放方法</h3>
            <ApiTable rows={[
              ['LookAt / LookAtCenter', 'void', '设置视线目标或恢复看向中心。'],
              ['PanBy / SetPosition', 'void', '相对平移或设置绝对位置。'],
              ['ZoomBy / SetZoom', 'void', '相对缩放或设置绝对缩放。'],
              ['ResetTransform', 'void', '复位位置、缩放和视线。'],
              ['PlayMotion', 'bool', '按名称播放动作。'],
              ['PlayNextMotion', 'string', '播放动作列表中的下一个动作并返回结果。'],
              ['PlayRandomMotion', 'void', '随机播放指定分组，默认 Idle。'],
              ['SetRandomExpression', 'bool', '随机设置一个可用表情。'],
              ['SetAutomaticIdle', 'void', '启用或关闭自动待机动作。'],
            ]} />
            <h3>事件</h3>
            <ApiTable rows={[
              ['ModelLoaded', 'EventHandler', '模型加载完成。'],
              ['MotionStarted', 'EventHandler<string>', '动作开始并提供动作名称。'],
              ['ViewChanged', 'EventHandler', '位置或缩放发生变化。'],
              ['HitAreaPressed', 'EventHandler<Live2DHitEventArgs>', '左键按下命中一个或多个 Hit Area。'],
            ]} />
            <h3>Parameter 与 HitTest 方法</h3>
            <ApiTable rows={[
              ['GetParameters / TryGetParameter', '列表 / bool', '读取全部参数，或按 ID 安全查询一项。'],
              ['GetParameterValue', 'float', '直接读取一项；不存在时抛出 KeyNotFoundException。'],
              ['Set / Add / MultiplyParameterValue', 'bool', '排队执行一次参数写入。'],
              ['SetParameterValues', 'int', '批量排队写入，并返回接收数量。'],
              ['SetParameterOverride(s)', 'bool / int', '新增一项或批量新增持续覆盖。'],
              ['TryGetParameterOverride / RemoveParameterOverride / ClearParameterOverrides', '查询 / 删除', '检查、移除或清空持续覆盖。'],
              ['ResetParameter / ResetAllParameters', 'bool / void', '移除覆盖并恢复默认参数值。'],
              ['HitTest / HitTestAll', 'bool / 只读列表', '检测指定区域或返回当前坐标下的全部区域。'],
            ]} />
          </article>

          <article id="faq">
            <h2>常见问题</h2>
            <details open><summary>窗口正常，但模型没有显示</summary><p>检查输出目录是否同时存在 <code>Live2DCubismCore.dll</code>、模型的 <code>.model3.json</code>、<code>.moc3</code> 和贴图。再确认 <code>ModelDirectory</code> 相对于输出目录，而不是源代码目录。</p></details>
            <details><summary>提示找不到 Live2DCubismCore.dll</summary><p>确认使用 Cubism SDK for Native 的 Windows x64 Core、项目设置了 <code>PlatformTarget=x64</code>，并且 DLL 最终位于 exe 同级目录。只放在源码的 <code>runtimes</code> 目录中还不够。</p></details>
            <details><summary>开发环境正常，发布后无法加载</summary><p>在模型和 Core 的 Content 项上同时设置 <code>CopyToPublishDirectory="PreserveNewest"</code>，然后直接检查发布目录的最终文件结构。</p></details>
            <details><summary>动作或参数调用没有效果</summary><p>不要早于 <code>ModelLoaded</code> 调用依赖模型的数据。确认动作名称或参数 ID 确实存在；如果参数持续被动作或物理改回，请使用 Parameter Override 并留意物理系统的后续计算。</p></details>
            <details><summary>HitTest 一直返回 false</summary><p>先查看 <code>HitAreas</code> 是否有内容。Hit Area 必须由 <code>.model3.json</code> 显式声明，仅有 Drawable 不会自动生成命中区域；区域名称也区分具体模型配置。</p></details>
            <details><summary>模型被容器边界裁掉或圆角无效</summary><p>调整控件所在布局的尺寸、模型位置和缩放。需要圆角裁剪时，在外层 <code>Border</code> 设置 <code>CornerRadius</code> 和 <code>ClipToBounds="True"</code>。</p></details>
            <details><summary>CPU 或 GPU 占用偏高</summary><p>尝试将目标帧率降到 30 FPS，并在窗口最小化、页面不可见或无需更新时调用 <code>SetRenderingPaused(true)</code>。</p></details>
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
