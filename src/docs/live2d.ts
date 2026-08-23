export type SectionId =
  | 'overview'
  | 'requirements'
  | 'install'
  | 'first-model'
  | 'capabilities'
  | 'interaction'
  | 'motion'
  | 'parameter'
  | 'hit-area'
  | 'faq';

export type NavGroup = {
  title: string;
  items: Array<{ id: SectionId; label: string }>;
};

export const navGroups: NavGroup[] = [
  { title: '了解项目', items: [{ id: 'overview', label: '项目简介' }, { id: 'requirements', label: '使用要求' }] },
  { title: '快速开始', items: [{ id: 'install', label: '安装' }, { id: 'first-model', label: '显示模型' }] },
  { title: '操作指南', items: [{ id: 'capabilities', label: '功能概览' }, { id: 'interaction', label: '交互控制' }, { id: 'motion', label: '动作与渲染' }] },
  { title: 'API 参考', items: [{ id: 'parameter', label: 'Parameter API' }, { id: 'hit-area', label: 'Hit Area' }] },
  { title: '帮助', items: [{ id: 'faq', label: '常见问题' }] },
];

export const sections = navGroups.flatMap((group) => group.items);

export const samples = {
  install: 'dotnet add package Sparkle.Live2DView --prerelease',
  xaml: `<Window xmlns:live2d="using:Sparkle.Live2DView">
  <live2d:Live2DView
    ModelDirectory="Assets/Models/Hiyori"
    ModelName="Hiyori" />
</Window>`,
  interaction: `ModelView.SetPosition(0.2f, -0.1f);
ModelView.SetZoom(1.4f);
ModelView.LookAtCenter();
ModelView.ResetTransform();`,
  motion: `ModelView.PlayMotion("Idle_0");
ModelView.PlayRandomMotion("Idle");
ModelView.SetAutomaticIdle(true);
ModelView.SetOpacity(0.8f);
ModelView.SetFramesPerSecond(30);`,
  parameter: `ModelView.SetParameterValue("ParamAngleX", 15f);
ModelView.SetParameterOverride("ParamEyeLOpen", 0f);
ModelView.RemoveParameterOverride("ParamEyeLOpen");`,
  hit: `bool hit = ModelView.HitTest("Body", new Point(x, y));
var hits = ModelView.HitTestAll(x, y);

ModelView.HitAreaPressed += (_, e) =>
    Console.WriteLine(e.PrimaryHitArea.Name);`,
} as const;
