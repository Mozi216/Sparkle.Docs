import { useState } from 'react';
import { samples } from '../docs/live2d';

type SampleName = keyof typeof samples;

export function CodeBlock({ name, language = 'csharp' }: { name: SampleName; language?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(samples[name]);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  }

  return (
    <div className="code-block">
      <div className="code-header">
        <span>{language}</span>
        <button onClick={copy}><i className={`bi ${copied ? 'bi-check2' : 'bi-copy'}`} /> {copied ? '已复制' : '复制'}</button>
      </div>
      <pre><code>{samples[name]}</code></pre>
    </div>
  );
}
