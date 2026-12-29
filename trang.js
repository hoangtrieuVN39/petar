const PETS = [
  ['cat', 'Mèo'],
  ['dog', 'Chó'],
  ['rabbit', 'Thỏ'],
  ['panda', 'Gấu trúc'],
  ['meo-bong-xanh', 'Mèo Bông Xanh'],
  ['tho-no-hong', 'Thỏ Nơ Hồng'],
  ['meo-chan-xanh', 'Mèo Chăn Xanh'],
  ['meo-co-bon-la', 'Mèo Cỏ Bốn Lá'],
  ['heo-khan-hoa', 'Heo Khăn Hoa'],
  ['meo-sen-may-man', 'Mèo Sen May Mắn'],
];
/** Thời gian từng khung của mỗi động tác, ms, giống trong app. */
const ACTS = {
  sit: [540, 280, 280, 280, 340, 80, 120, 80],
  walk: Array(6).fill(125),
  work: Array(4).fill(250),
  sleep: Array(4).fill(500),
  purr: Array(2).fill(500),
  jump: Array(4).fill(125),
};
/** Ba mèo bay có nhịp riêng, giống trong app. */
const FLIGHT_ACTS = {
  'meo-bong-xanh': { sit: [600, 600, 600, 600, 600, 600, 600, 600], walk: [600, 600, 1200, 600, 600, 1200] },
  'meo-chan-xanh': { sit: [600, 600, 600, 600, 600, 600, 600, 600], walk: [600, 600, 1200, 600, 600, 1200] },
  'meo-sen-may-man': { sit: [600, 600, 600, 600, 600, 600, 600, 600], walk: [600, 600, 1200, 600, 600, 1200] },
};
const durationsOf = (id) => FLIGHT_ACTS[id]?.[act] ?? ACTS[act];

const list = document.querySelector('.pets');
const stillMotion = matchMedia('(prefers-reduced-motion: reduce)');
let act = 'sit';

const sprites = PETS.map(([id, name], index) => {
  const item = document.createElement('li');
  const sprite = document.createElement('div');
  sprite.className = 'sprite';
  item.append(sprite, name);
  list.append(item);
  // Lệch nhịp nhau để cả hàng không chớp mắt cùng lúc.
  return { id, sprite, offset: index * 370 };
});

function frameAt(durations, elapsed) {
  let left = elapsed % durations.reduce((sum, ms) => sum + ms, 0);
  return durations.findIndex((ms) => (left -= ms) < 0);
}

function draw(now) {
  for (const { id, sprite, offset } of sprites) {
    const frame = stillMotion.matches ? 0 : frameAt(durationsOf(id), now + offset);
    const x = `calc(var(--cell) * ${-frame})`;
    if (sprite.style.backgroundPositionX !== x) sprite.style.backgroundPositionX = x;
  }
  requestAnimationFrame(draw);
}

function show(next) {
  act = next;
  for (const { id, sprite } of sprites) {
    sprite.style.backgroundImage = `url(hinh/${id}/${act}.png)`;
    sprite.style.backgroundSize = `calc(var(--cell) * ${ACTS[act].length}) var(--cell)`;
  }
  for (const button of document.querySelectorAll('[data-act]')) {
    button.setAttribute('aria-pressed', String(button.dataset.act === act));
  }
}

document.querySelector('.acts').addEventListener('click', ({ target }) => {
  if (target.dataset.act) show(target.dataset.act);
});
show(act);
requestAnimationFrame(draw);
// Tải trước các động tác khác, để bấm đổi thì con vật không biến mất một nhịp.
addEventListener('load', () => {
  for (const { id } of sprites) for (const name of Object.keys(ACTS)) new Image().src = `hinh/${id}/${name}.png`;
});
