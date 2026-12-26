import { defineHastPlugin } from 'satteri';

/**
 * 为 Markdown 渲染的 <table> 包裹 <div class="table-wrap">，
 * 避免 table { display: block } 破坏屏幕阅读器的表格语义。
 */
export const hastTableWrap = defineHastPlugin({
  name: 'lumi-table-wrap',
  element: {
    filter: ['table'],
    visit(node, context) {
      context.wrapNode(node, {
        type: 'element',
        tagName: 'div',
        properties: { className: ['table-wrap'] },
        children: [],
      });
    },
  },
});
