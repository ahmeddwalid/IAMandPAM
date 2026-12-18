/**
 * Folds interview answers so the question list reads first.
 *
 * On pages under /interviews/, every level-3 heading that starts with a
 * number ("### 4. ...") becomes the summary of a <details> block, and
 * everything up to the next numbered question (or the next ## heading)
 * becomes the answer. A <QaControls /> bar is placed before the first
 * question so readers can open or close every answer at once.
 *
 * The heading stays a real heading inside the summary, so the page's
 * table of contents and anchor links keep working.
 */

const isQuestion = (node) =>
  node &&
  node.type === 'heading' &&
  node.depth === 3 &&
  Array.isArray(node.children) &&
  node.children[0] &&
  node.children[0].type === 'text' &&
  /^\d+\.\s/.test(node.children[0].value);

const isSectionBreak = (node) => node && node.type === 'heading' && node.depth <= 2;

const jsx = (name, children = [], attributes = []) => ({
  type: 'mdxJsxFlowElement',
  name,
  attributes,
  children,
});

export default function remarkQaFold() {
  return (tree, file) => {
    const filePath = String(file.path || (file.history && file.history[0]) || '').replace(/\\/g, '/');
    if (!/\/interviews\//.test(filePath)) return;

    const nodes = tree.children;
    const total = nodes.filter(isQuestion).length;
    if (total === 0) return;

    const out = [];
    let placedControls = false;
    let i = 0;
    while (i < nodes.length) {
      const node = nodes[i];
      if (!isQuestion(node)) {
        out.push(node);
        i += 1;
        continue;
      }
      if (!placedControls) {
        out.push(jsx('QaControls', [], [{type: 'mdxJsxAttribute', name: 'total', value: String(total)}]));
        placedControls = true;
      }
      const answer = [];
      i += 1;
      while (i < nodes.length && !isQuestion(nodes[i]) && !isSectionBreak(nodes[i])) {
        answer.push(nodes[i]);
        i += 1;
      }
      out.push(
        jsx('details', [jsx('summary', [node]), ...answer], [
          {type: 'mdxJsxAttribute', name: 'className', value: 'qa-item'},
        ]),
      );
    }
    tree.children = out;
  };
}
