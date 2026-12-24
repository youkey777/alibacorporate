const records = [[12, "月", "佐藤 陽菜", "09:00", "17:00", "08:56", "17:02", 60], [13, "火", "中村 健", "10:00", "18:00", "09:58", "18:04", 60], [14, "水", "佐藤 陽菜", "09:00", "17:00", "08:55", null, 60], [15, "木", "林 優衣", "12:00", "17:00", "11:59", "17:00", 0], [16, "金", "中村 健", "09:00", "17:00", "08:58", "17:03", 60], [17, "土", "林 優衣", "10:00", "15:00", "09:58", "15:02", 0], [18, "日", "佐藤 陽菜", "09:00", "17:00", "08:57", "17:05", 60]];
const reported = "17:10";
// 勤務表・週の合計・CSVは毎回同じ7行から作る。申告だけでは退勤を埋めない。
const $ = selector => document.querySelector(selector);
const paper = $('#paper');
const check = $('#check');
const row = $('.punch');
const response = $('#response');
const two = n => String(n).padStart(2,'0');
const minutes = time => Number(time.slice(0,2))*60 + Number(time.slice(3));
const hours = n => Math.floor(n/60)+'時間'+two(n%60)+'分';
const historyNote = '本人申告・店長承認';
const columns = '日付,スタッフ名,予定出勤,予定退勤,出勤打刻,退勤打刻,休憩時間,実働時間,確認状態,修正履歴';
let approved = false;
function weekly(done,held) {
  let total = 0;
  const csv = [columns];
  const days = $('#days');
  days.replaceChildren();
  for (const [date,weekday,name,start,end,arrival,departure,rest] of records) {
    const out = departure || (done ? reported : '');
    const work = out ? minutes(out) - minutes(arrival) - rest : null;
    const status = out ? '確認済み' : held ? '保留' : '要確認';
    const log = departure ? '' : done ? '退勤を未記録から'+reported+'へ修正（'+historyNote+'）' : '本人申告あり';
    total += work ?? 0;
    csv.push(['2026-10-'+date,name,start,end,arrival,out,rest+'分',out ? Math.floor(work/60)+':'+two(work%60) : '',status,log].join(','));
    const day = document.createElement('li');
    if (!out) day.className = 'pending';
    day.innerHTML = '<p>10/'+date+'（'+weekday+'）'+name+'<wbr>　'+status+'</p>'
      + '<p>予定　'+start+'〜'+end+'<br>打刻　'+arrival+'〜'+(out || '打刻なし')+'</p>'
      + '<p>休憩'+(rest ? rest+'分' : 'なし')+'　'+(out ? '実働'+hours(work) : '未計算')+'</p>';
    if (done && !departure) day.innerHTML += '<p class="note">'+historyNote+'</p>';
    days.append(day);
  }
  $('#export').href = 'data:text/csv;charset=utf-8,'+encodeURIComponent('\uFEFF'+csv.join('\r\n')+'\r\n');
  $('#sum').textContent = '確認済み　'+hours(total);
  $('#weekTitle').textContent = '10月12日〜18日　未確認 '+(done ? 0 : 1)+'件';
  return hours(total);
}

// 写真で測った液晶四隅から射影変換を作る。文字とボタンは通常のHTML。
const tablet = $('#demo');
const picture = $('.counter');
function fitScreen() {
  const tall = picture.currentSrc.includes('tall');
  const corners = tall ? [[139,77],[982,77],[980,1250],[142,1251]]
                       : [[543,122],[1439,121],[1440,619],[543,619]];
  const [u,v] = corners[0];
  const w = tablet.offsetWidth;
  const h = tablet.offsetHeight;
  const [[x0,y0],[x1,y1],[x2,y2],[x3,y3]] = corners.map(([x,y])=>[
    (x-u)*picture.offsetWidth/(tall ? 1122 : 1983),
    (y-v)*picture.offsetHeight/(tall ? 1402 : 793)
  ]);
  const dx = x0-x1+x2-x3;
  const dy = y0-y1+y2-y3;
  const det = (x1-x2)*(y3-y2)-(x3-x2)*(y1-y2);
  if (!det || !w || !h) return;
  const g = (dx*(y3-y2)-dy*(x3-x2))/det;
  const k = ((x1-x2)*dy-(y1-y2)*dx)/det;
  const matrix = [x1*(1+g)/w,y1*(1+g)/w,0,g/w,
    x3*(1+k)/h,y3*(1+k)/h,0,k/h,
    0,0,1,0,0,0,0,1];
  tablet.style.transform = 'matrix3d('+matrix.join(',')+')';
}
picture.addEventListener('load',fitScreen);
new ResizeObserver(fitScreen).observe(picture);
fitScreen();
function showRow() {
  fitScreen();
  const rect = tablet.getBoundingClientRect();
  if (rect.top < 12 || rect.bottom > innerHeight-12) {
    window.scrollBy(0,rect.top-(innerHeight-rect.height)/2);
  }
}
function expand(open) {
  paper.hidden = !open;
  for (const button of [row,check]) button.setAttribute('aria-expanded',open);
  check.textContent = open ? '' : approved ? '修正履歴を見る' : 'この1件を確かめる';
  if (open) check.setAttribute('aria-label','閉じる');
  else check.removeAttribute('aria-label');
  if (open) {
    for (const anim of row.getAnimations({subtree:true})) anim.finish();
    (approved ? response : $('#request')).focus({preventScroll:true});
    showRow();
    if ($('.choices').getBoundingClientRect().bottom > innerHeight) $('.choices').scrollIntoView({block:'end'});
  } else {
    check.focus({preventScroll:true});
    showRow();
  }
}
row.onclick = check.onclick = () => expand(paper.hidden);
function record(action) {
  approved = action === 'approve';
  const held = action === 'hold';
  const sum = weekly(approved,held);
  row.classList.toggle('done',approved);
  $('#finish').hidden = !approved;
  $('#finish').textContent = approved ? reported : '';
  $('#missing').hidden = approved;
  $('#request').hidden = approved;
  $('#approve').hidden = approved;
  $('#hold').hidden = approved || held;
  $('#reset').hidden = !approved && !held;
  response.innerHTML = '';
  if (approved) {
    response.innerHTML = '<p class="claim">承認しました。未確認0件</p>'
      + '<p>10月14日　実働7時間15分<br>週の合計　'+sum+'</p>'
      + '<p class="note">修正履歴　10/14（水）佐藤 陽菜<br>退勤を未記録→'+reported+'へ修正<span>（'+historyNote+'）</span></p>';
  } else if (held) {
    response.innerHTML = '<p>保留中　未確認1件<br>週の合計'+sum+'。</p>';
  } else if (action === 'reset') {
    response.innerHTML = '<p>元に戻しました。未確認1件</p>';
  }
  if (!paper.hidden && action !== 'init') {
    response.focus({preventScroll:true});
    showRow();
    if ($('.choices').getBoundingClientRect().bottom > innerHeight) {
      $('.choices').scrollIntoView({block:'end'});
    }
  }
}
for (const name of ['approve','hold','reset']) $('#'+name).onclick = () => record(name);
record('init');

// 長い勤務表では開閉の入口を見失わないようにする。
for (const panel of document.querySelectorAll('details')) {
  panel.ontoggle = () => {
    if (panel.id === 'week') panel.querySelector('summary').textContent = panel.open ? '1週間分とCSV例を閉じる' : '1週間分とCSV例を開く';
    if (panel.open && panel.getBoundingClientRect().bottom > innerHeight) {
      panel.scrollIntoView({block:'start'});
    }
  };
}

// 人数別の試算と確認画面を連動。入力情報は保存・送信しない。
const staff = $('#staff');
const size = $('#size');
const fee = n => (2200 + Math.max(0,n-10)*220).toLocaleString('ja-JP')+'円';
for (let n=1; n<=50; n++) {
  staff.add(new Option(n+'人',n));
  if (n>=10) size.add(new Option(n===10 ? '1〜10人' : n+'人',n));
}
function calculate(n) {
  staff.value = n;
  size.value = Math.max(10,n);
  $('#cost').textContent = '月額税込 '+fee(n);
}
staff.onchange = () => calculate(staff.value);
size.onchange = () => calculate(size.value);
calculate(10);
function review(show) {
  $('#choose').hidden = show;
  $('#review').hidden = !show;
  $('#quote').innerHTML = '人数の目安　'+size.selectedOptions[0].text+'<br>月額目安　税込'+fee(size.value);
  (show ? $('#review h2') : size).focus({preventScroll:true});
  $('.sample').scrollIntoView({block:'center'});
}
$('#confirm').onclick = () => review(true);
$('#back').onclick = () => review(false);
$('#again').onclick = () => {
  $('#choose').hidden = false;
  $('#review').hidden = true;
  record('init');
  expand(false);
  window.scrollTo(0,0);
};
// 承認の効果を見せる再生用の帯。ユーザーの承認・保留、CSVの状態から独立。
const reel = $('.roll');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = p => Math.max(0,Math.min(1,p));
const ease = p => p*p*(3-2*p);
let initialMinutes = 0;
let addedMinutes = 0;
let missingLine;
const firstArrival = Math.min(...records.map(r=>minutes(r[5])));
const duration = Math.max(...records.map(r=>minutes(r[6]||reported))) - firstArrival;
for (const [day,label,person,from,to,start,end,rest] of records) {
  const a = minutes(start);
  const b = minutes(end||reported);
  const shift = document.createElement('div');
  shift.className = 'shift';
  shift.style.setProperty('--left',(a-firstArrival)*100/duration+'%');
  shift.style.setProperty('--span',(b-a)*100/duration+'%');
  shift.innerHTML = '<span>'+label+'</span><div class="track"><div class="band"><i></i></div></div>';
  if (!end) {
    shift.querySelector('.track').insertAdjacentHTML('beforeend','<b class="tag">退勤の打刻なし</b>');
    missingLine = shift;
    shift.classList.add('gap');
    addedMinutes = b-a-rest;
  } else {
    initialMinutes += b-a-rest;
  }
  $('.ribbons').append(shift);
}
// 上の目盛り。どの帯も同じ時刻の線の上に乗る
const axis = document.createElement('div');
axis.className = 'axis';
axis.innerHTML = '<div>'+[9,12,15,18].map(h=>'<span style="--at:'+(h*60-firstArrival)*100/duration+'%">'+h+'時</span>').join('')+'</div>';
$('.ribbons').prepend(axis);
const dayHour = $('#hour');
const dayMinute = $('#minute');
let pendingFrame = 0;
let lastPosition;
function playWeek() {
  pendingFrame = 0;
  const bounds = reel.getBoundingClientRect();
  const travel = bounds.height-$('.stage').offsetHeight;
  const p = calm.matches ? 1 : clamp(-bounds.top / Math.max(travel,1));
  if (p===lastPosition) return;
  lastPosition = p;
  const fill = ease(clamp((p-.08)/.66));
  missingLine.style.setProperty('--progress',fill);
  missingLine.classList.toggle('filled',p>=.74);
  const value = initialMinutes + Math.round(addedMinutes*fill);
  dayHour.textContent = Math.floor(value/60);
  dayMinute.textContent = two(value%60);
}
function queueWeek() {
  if (!pendingFrame) pendingFrame = requestAnimationFrame(playWeek);
}
addEventListener('scroll',queueWeek,{passive:true});
addEventListener('resize',queueWeek);
calm.addEventListener('change',queueWeek);
new ResizeObserver(queueWeek).observe($('.first'));
playWeek();