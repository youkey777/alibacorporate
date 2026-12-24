'use strict';
const find = selector => document.querySelector(selector);
const stack = find('.scene .stack');
const removePad = find('#out');
const insertPad = find('#in');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
function stopHint() {
  stack.classList.remove('hint');
}
if (!reduced.matches && scrollY === 0) stack.classList.add('hint');
window.addEventListener('scroll',stopHint,{once:true,passive:true});
function changeHeight(step) {
  const count = Number(stack.dataset.count) + step;
  if (count < 0 || count > 2) return;
  stopHint();
  stack.dataset.direction = step < 0 ? 'out' : 'in';
  stack.dataset.count = count;
  find('#height').textContent = `シート${count}枚　高さ${7+count}センチ`;
  const focus = document.activeElement;
  removePad.hidden = count === 0;
  insertPad.hidden = count === 2;
  removePad.textContent = count === 2 ? '1枚抜いてみる' : 'もう1枚抜く';
  if (focus === removePad && !count) insertPad.focus({preventScroll:true});
  if (focus === insertPad && count === 2) removePad.focus({preventScroll:true});
}
removePad.addEventListener('click',()=>changeHeight(-1));
insertPad.addEventListener('click',()=>changeHeight(1));

// 展開時はその場で続きが見える位置まで。閉じた場合は画面を動かさない。
document.querySelectorAll('details').forEach(panel => {
  panel.addEventListener('toggle', () => {
    if (panel.open && panel.getBoundingClientRect().bottom > window.innerHeight - 22) {
      panel.scrollIntoView({block:'start'});
    }
  });
});

// 枕の高さの実演は見積もりに反映しない。どの個数でも1個につきシート2枚。
const receipt = find('dialog');
function updatePrice() {
  const units = Number(find('input[name="units"]:checked').value);
  find('#quantity').textContent = units;
  const yen = (8800 * units).toLocaleString('ja-JP');
  document.querySelectorAll('[data-yen]').forEach(field => { field.textContent = yen; });
}
find('.options').addEventListener('change', updatePrice);
window.addEventListener('pageshow', updatePrice);
find('#check').addEventListener('click', () => {
  updatePrice();
  receipt.showModal();
  receipt.scrollTop = 0;
});
find('#edit').addEventListener('click', () => {
  receipt.close();
  find('input[name="units"]:checked').focus({preventScroll:true});
  find('fieldset').scrollIntoView({block:'center'});
});
