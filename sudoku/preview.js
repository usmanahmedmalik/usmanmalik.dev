const scene = document.querySelector('.scene');
const board = scene.querySelector('.board');
const puzzle = '530070000600195000098000060800060003400803001700020006060000280000419005000080079';
for (const digit of puzzle) {
  const cell = document.createElement('span');
  cell.textContent = digit === '0' ? '' : digit;
  board.append(cell);
}
const themes = ['Village Dusk', 'Rainy Window', 'Forest Mist'];
let index = 0;
function changeTheme(step) {
  index = (index + step + themes.length) % themes.length;
  const name = themes[index];
  scene.querySelector('img').src = name.replace(' ', '') + '.webp';
  scene.querySelector('strong').textContent = name;
  scene.dataset.theme = name;
}
const controls = scene.querySelector('.controls');
controls.firstElementChild.onclick = () => changeTheme(-1);
controls.lastElementChild.onclick = () => changeTheme(1);
controls.hidden = false;
