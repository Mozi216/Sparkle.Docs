export const githubUrl = 'https://github.com/Mozi216/Sparkle.Live2DView';
export const bilibiliUrl = 'https://space.bilibili.com/1403109864';

const rootPath = location.hostname.toLowerCase() === 'mozi216.github.io'
  ? '/Sparkle.Docs/'
  : '/';

export function sitePath(path = '') {
  return `${rootPath}${path.replace(/^\//, '')}`;
}

export function assetPath(path: string) {
  return sitePath(path);
}
