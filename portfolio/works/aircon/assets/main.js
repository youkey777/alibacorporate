// 計算、入力欄、確認結果には必ず同じ見積もりを使う。
const select = selector => document.querySelector(selector);
const counters = [...document.querySelectorAll('.stepper')];
const counts = [1, 0];
const unknown = select('#unknown');
const form = select('#quote');
const review = select('#review');
const date = select('#date');
const areaError = select('#areaError');
const dateError = select('#dateError');

function estimate() {
  if (unknown.checked) {
    return {
      items: '種類不明・型番確認',
      total: '総額と作業時間は',
      time: '型番確認後に回答',
      summary: '型番確認後に回答'
    };
  }
  const [normal, automatic] = counts;
  const count = normal + automatic;
  if (!count) {
    return {
      items: '台数が選ばれていません',
      total: '1台以上選んでください',
      time: '',
      summary: '',
      empty: true
    };
  }
  const minutes = normal * 90 + automatic * 150;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  const time = '約' + (hours ? hours + '時間' : '') + (rest ? rest + '分' : '');
  const price = '税込' + (normal * 11000 + automatic * 18700).toLocaleString('ja-JP') + '円';
  return {
    items: [normal && '通常' + normal + '台', automatic && '掃除付き' + automatic + '台'].filter(Boolean).join('・'),
    total: count + '台で' + price,
    time,
    summary: price + '・' + time,
    extended: minutes > 480
  };
}

function display() {
  const bill = estimate();
  select('#known').hidden = unknown.checked;
  select('#guide').hidden = !unknown.checked;
  counters.forEach((row, i) => {
    row.querySelector('output').textContent = counts[i] + '台';
    row.querySelectorAll('button').forEach(button => {
      const next = counts[i] + Number(button.dataset.delta);
      button.setAttribute('aria-disabled', String(next < 0 || next > 5));
    });
  });
  select('#total').textContent = bill.total;
  select('#duration').textContent = bill.time;
  select('#extended').hidden = !bill.extended;
  select('#selected').textContent = bill.items;
  select('#subtotal').textContent = bill.summary;
  select('#next').href = unknown.checked ? '#code' : '#estimate';
  select('#next').hidden = !!bill.empty;
  select('#next').firstChild.textContent = unknown.checked ? '型番の入力欄へ' : '見積もりへ進む';
  // 上で台数を変えたら、確認済みの古い控えは表示しない。
  form.hidden = false;
  review.hidden = true;
}
counters.forEach((row, i) => {
  row.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || button.getAttribute('aria-disabled') === 'true') return;
    counts[i] += Number(button.dataset.delta);
    display();
  });
});
unknown.addEventListener('change', display);
display();

// 以前の見本と同じく希望日は任意。定休日と日付の範囲を現地日付で照合する。
function daysAhead(days) {
  const value = new Date();
  value.setDate(value.getDate() + days);
  const pad = n => String(n).padStart(2, '0');
  return [value.getFullYear(), pad(value.getMonth() + 1), pad(value.getDate())].join('-');
}
date.min = daysAhead(3);
date.max = daysAhead(90);
function checkDate() {
  let message = '';
  if (date.validity.badInput) message = '日付を最後まで入れてください。';
  else if (date.validity.rangeUnderflow || date.validity.rangeOverflow) message = '3日後から90日後までの日を選んでください。';
  else if (date.valueAsDate?.getUTCDay() === 3) message = '水曜は定休日です。別の日を選んでください。';
  dateError.textContent = message;
  date.setAttribute('aria-invalid', String(!!message));
  return !message;
}
date.addEventListener('change', checkDate);
form.querySelectorAll('[name=area]').forEach(input => {
  input.setAttribute('aria-describedby', 'areaError');
  input.addEventListener('change', () => { areaError.textContent = ''; });
});

function show(section) {
  form.hidden = section === review;
  review.hidden = section !== review;
  section.querySelector('h2').focus({preventScroll:true});
  section.scrollIntoView({block:'start'});
}

// 送信は行わない。入力文字はすべてテキストで差し込む。
form.addEventListener('submit', event => {
  event.preventDefault();
  const bill = estimate();
  if (bill.empty) {
    unknown.focus({preventScroll:true});
    select('#calculator').scrollIntoView();
    return;
  }
  if (!form.elements.area.value) {
    areaError.textContent = '地域を選んでください。';
    form.elements.area[0].focus();
    return;
  }
  if (!checkDate()) {
    date.focus();
    return;
  }
  const values = [
    form.elements.area.value,
    bill.items,
    select('#code').value.trim() || '未入力',
    (date.value || '日付は未選択') + '　' + form.elements.slot.value,
    bill.summary + (bill.extended ? '（複数日に分けて訪問）' : '')
  ];
  review.querySelectorAll('dd').forEach((field, i) => {
    field.textContent = values[i];
  });
  show(review);
});
select('#edit').addEventListener('click', () => show(form));