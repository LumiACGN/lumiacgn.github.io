import { defineHastPlugin } from 'satteri';

/**
 * 为带 id 的 h2 / h3 标题追加可点击锚点，便于直接复制章节链接。
 */
export const hastHeadingAnchors = defineHastPlugin({
  name: 'lumi-heading-anchors',
  element: {
    filter: ['h2', 'h3'],
    visit(node, context) {
      const id = node.properties?.id;
      if (typeof id !== 'string' || !id) return;

      context.appendChild(node, {
        type: 'element',
        tagName: 'a',
        properties: {
          className: ['heading-anchor'],
          href: `#${id}`,
          ariaLabel: '复制本节链接',
        },
        children: [{ type: 'text', value: '#' }],
      });
    },
  },
});
