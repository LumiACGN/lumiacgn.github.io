import { createCssVariablesTheme } from 'shiki';
import {
  transformerMetaHighlight,
  transformerNotationDiff,
  transformerNotationHighlight,
} from '@shikijs/transformers';

export const sumiZakuraTheme = createCssVariablesTheme({
  name: 'sumi-zakura',
  variablePrefix: '--shiki-',
  fontStyle: true,
});

/**
 * 构建时为 Markdown 代码块包裹 .code-block-wrapper 并注入标题栏与复制按钮。
 * Astro 7 / Sätteri 下 Markdown 代码块不运行 postprocess 钩子，因此使用 root 钩子。
 */
const codeHeaderTransformer = {
  name: 'lumi-code-header',
  root(root) {
    const preIndex = root.children.findIndex(
      (node) => node.type === 'element' && node.tagName === 'pre'
    );
    if (preIndex === -1) return;

    const pre = root.children[preIndex];
    const lang = this.options.lang || 'text';
    const rawMeta = this.options.meta?.__raw || '';
    const titleMatch = rawMeta.match(/title="([^"]+)"/);
    const label = titleMatch ? titleMatch[1] : lang;

    const header = {
      type: 'element',
      tagName: 'div',
      properties: { className: ['code-block-header'] },
      children: [
        {
          type: 'element',
          tagName: 'span',
          properties: { className: ['code-block-lang'] },
          children: [{ type: 'text', value: label }],
        },
        {
          type: 'element',
          tagName: 'button',
          properties: {
            type: 'button',
            className: ['code-copy-btn'],
            dataCopy: '',
          },
          children: [{ type: 'text', value: '复制' }],
        },
      ],
    };

    const wrapper = {
      type: 'element',
      tagName: 'div',
      properties: {
        className: ['code-block-wrapper'],
        dataLang: lang,
      },
      children: [header, pre],
    };

    root.children.splice(preIndex, 1, wrapper);
  },
};

export const markdownTransformers = [
  transformerNotationDiff(),
  transformerNotationHighlight(),
  transformerMetaHighlight(),
  codeHeaderTransformer,
];
