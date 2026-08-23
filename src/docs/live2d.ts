export type SectionId =
  | 'overview'
  | 'requirements'
  | 'install'
  | 'project-config'
  | 'model-files'
  | 'first-model'
  | 'load-state'
  | 'interaction'
  | 'motion'
  | 'rendering'
  | 'parameter'
  | 'hit-area'
  | 'api-reference'
  | 'faq';

export type NavGroup = {
  title: string;
  items: Array<{ id: SectionId; label: string }>;
};

export const navGroups: NavGroup[] = [
  { title: '开始', items: [{ id: 'overview', label: '项目简介' }, { id: 'requirements', label: '环境与限制' }] },
  { title: '快速开始', items: [{ id: 'install', label: '安装 NuGet' }, { id: 'project-config', label: '配置项目' }, { id: 'model-files', label: '准备模型文件' }, { id: 'first-model', label: '显示第一个模型' }, { id: 'load-state', label: '等待模型加载' }] },
  { title: '使用指南', items: [{ id: 'interaction', label: '视线、拖动与缩放' }, { id: 'motion', label: '动作与表情' }, { id: 'rendering', label: '显示与渲染' }] },
  { title: '数据与事件', items: [{ id: 'parameter', label: 'Parameter API' }, { id: 'hit-area', label: 'Hit Area 与 HitTest' }] },
  { title: '参考', items: [{ id: 'api-reference', label: '公开 API 速查' }, { id: 'faq', label: '常见问题' }] },
];

export const sections = navGroups.flatMap((group) => group.items);

export const samples = {
  install: `dotnet add package Sparkle.Live2DView --version 0.1.0-preview.2

# 自动安装 NuGet 上最新的预览版
dotnet add package Sparkle.Live2DView --prerelease`,
  project: `<PropertyGroup>
  <PlatformTarget>x64</PlatformTarget>
</PropertyGroup>

<ItemGroup>
  <Content Include="Assets/Models/**"
           CopyToOutputDirectory="PreserveNewest"
           CopyToPublishDirectory="PreserveNewest" />

  <Content Include="runtimes/win-x64/native/Live2DCubismCore.dll"
           Link="Live2DCubismCore.dll"
           CopyToOutputDirectory="PreserveNewest"
           CopyToPublishDirectory="PreserveNewest" />
</ItemGroup>`,
  files: `MyApp/
├─ Assets/
│  └─ Models/
│     └─ Hiyori/
│        ├─ Hiyori.model3.json
│        ├─ Hiyori.moc3
│        ├─ Hiyori.physics3.json
│        ├─ Hiyori.2048/
│        │  └─ texture_00.png
│        └─ motions/
│           └─ ...
└─ runtimes/
   └─ win-x64/
      └─ native/
         └─ Live2DCubismCore.dll`,
  xaml: `<Window
    xmlns="https://github.com/avaloniaui"
    xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml"
    xmlns:live2d="using:Sparkle.Live2DView">

  <Border CornerRadius="16" ClipToBounds="True">
    <live2d:Live2DView
        x:Name="ModelView"
        ModelDirectory="Assets/Models/Hiyori"
        ModelName="Hiyori" />
  </Border>
</Window>`,
  loaded: `public MainWindow()
{
    InitializeComponent();

    ModelView.ModelLoaded += (_, _) =>
    {
        Console.WriteLine($"动作：{ModelView.Motions.Count}");
        Console.WriteLine($"表情：{ModelView.Expressions.Count}");
        Console.WriteLine($"参数：{ModelView.GetParameters().Count}");
        Console.WriteLine($"Hit Area：{ModelView.HitAreas.Count}");
    };
}`,
  interactionXaml: `<live2d:Live2DView
    x:Name="ModelView"
    ModelDirectory="Assets/Models/Hiyori"
    ModelName="Hiyori"
    IsPointerFollowEnabled="True"
    CanDrag="True"
    CanZoom="True" />`,
  interaction: `ModelView.SetPosition(0.2f, -0.1f);
ModelView.SetZoom(1.4f);
ModelView.PanBy(deltaX, deltaY, viewportHeight);
ModelView.ZoomBy(wheelDelta);

ModelView.LookAt(pointerX, pointerY, width, height);
ModelView.LookAtCenter();
ModelView.ResetTransform();`,
  viewChanged: `ModelView.ViewChanged += (_, _) =>
{
    Console.WriteLine(
        $"位置 ({ModelView.PositionX:0.00}, {ModelView.PositionY:0.00})，" +
        $"缩放 {ModelView.Zoom:0.00}");
};`,
  motion: `// 别把动作名写死，先从模型加载后的 Motions 中确认
bool started = ModelView.PlayMotion("Idle_0");
ModelView.PlayRandomMotion("Idle");
string message = ModelView.PlayNextMotion();

ModelView.MotionStarted += (_, name) =>
    Console.WriteLine($"动作已开始：{name}");

ModelView.SetAutomaticIdle(true);`,
  expression: `if (ModelView.Expressions.Count > 0)
{
    bool changed = ModelView.SetRandomExpression();
}`,
  rendering: `ModelView.SetOpacity(0.8f);          // 自动限制在 0～1
ModelView.SetFramesPerSecond(30);   // 自动限制在 1～120 FPS
ModelView.SetRenderingPaused(true); // 暂停绘制
ModelView.SetRenderingPaused(false);`,
  parameterRead: `foreach (Live2DParameterInfo parameter in ModelView.GetParameters())
{
    Console.WriteLine(
        $"{parameter.Id}: 当前 {parameter.Value}，" +
        $"默认 {parameter.DefaultValue}，" +
        $"范围 {parameter.MinimumValue}..{parameter.MaximumValue}");
}

if (ModelView.TryGetParameter("ParamAngleX", out var angleX))
    Console.WriteLine(angleX.Value);`,
  parameterWrite: `// 单次参与当前帧计算
ModelView.SetParameterValue("ParamAngleX", 15f);
ModelView.AddParameterValue("ParamAngleX", 5f);
ModelView.MultiplyParameterValue("ParamAngleX", 1.1f);

// 每帧持续应用，适合固定某个参数
ModelView.SetParameterOverride("ParamEyeLOpen", 0f);
ModelView.SetParameterOverride(
    "ParamAngleX", 5f, Live2DParameterBlendMode.Add, 0.8f);

ModelView.RemoveParameterOverride("ParamEyeLOpen");
ModelView.ClearParameterOverrides();`,
  parameterBatch: `ModelView.SetParameterValues(new Dictionary<string, float>
{
    ["ParamAngleX"] = 10f,
    ["ParamAngleY"] = -5f
});

ModelView.SetParameterOverrides(new Dictionary<string, float>
{
    ["ParamEyeLOpen"] = 0f,
    ["ParamEyeROpen"] = 0f
});

ModelView.ResetParameter("ParamAngleX");
ModelView.ResetAllParameters();`,
  hitRead: `foreach (Live2DHitArea area in ModelView.HitAreas)
    Console.WriteLine($"{area.Name}: {area.DrawableId}");

bool hitBody = ModelView.HitTest("Body", new Point(x, y));
IReadOnlyList<Live2DHitArea> hits = ModelView.HitTestAll(x, y);`,
  hitEvent: `ModelView.HitAreaPressed += (_, e) =>
{
    Console.WriteLine($"坐标：{e.Position}");
    Console.WriteLine($"首个区域：{e.PrimaryHitArea.Name}");

    foreach (Live2DHitArea area in e.HitAreas)
        Console.WriteLine(area.Name);
};`,
} as const;
