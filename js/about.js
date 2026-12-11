const nodes = [...document.querySelectorAll('details')];
const seen = new Set();
const score = document.querySelector('#score');
for (const node of nodes) node.addEventListener('toggle', () => {
  if (node.open) seen.add(node.id);
  score.textContent = `${seen.size} / ${nodes.length} checkpoints explored`;
});
