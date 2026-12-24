// 日時を選ぶと、下の控えがすぐ変わる。どこにも送らない・保存しない
(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const JI = {hei: ['17:30', '19:00', '20:30', '21:30'], do: ['10:00', '11:30', '14:00', '15:30', '17:00']};
  const KARIRU = ['ウェア上下', '室内シューズ', 'グローブ', '手首の布', 'タオル'];
  const DEN = ['打たれるのが怖い', 'ひとりでの参加で緊張している', '運動が久しぶり', '年齢が気になる'];
  const oku = {hei: '19:00', do: '10:00'};
  let hi = '金';
  const kind = () => '土日'.includes(hi) ? 'do' : 'hei';
  const owari = t => { const [h, m] = t.split(':').map(Number); return (h + 1) + ':' + String(m).padStart(2, '0'); };
  $('#hi').innerHTML = [...'月火水木金土日'].map(h => h === '木'
    ? '<span class="erabu yasumi" aria-label="木曜は定休日">休</span>'
    : `<label class="erabu"><input type="radio" name="hi" value="${h}" aria-label="${h}曜"${h === hi ? ' checked' : ''}>${h}</label>`).join('');
  const jikan = () => { const k = kind(); $('#ji').innerHTML = JI[k].map(t => `<label class="erabu"><input type="radio" name="ji" value="${t}"${t === oku[k] ? ' checked' : ''}>${t}</label>`).join(''); };
  const chek = (id, n, a, on) => { $(id).innerHTML = a.map(m => `<label><input type="checkbox" name="${n}" value="${m}"${on ? ' checked' : ''}>${m}</label>`).join(''); };
  chek('#kariru', 'kariru', KARIRU, true); chek('#den', 'den', DEN, false);
  const tick = n => $$(`[name=${n}]:checked`).map(e => e.value);
  const miseru = () => { const t = oku[kind()]; $('#toki').innerHTML = `<span>${hi}曜</span>${t}〜${owari(t)}`; };
  const modosu = () => { for (const i of ['#mono', '#sumi', '#modoru']) $(i).hidden = true; for (const i of ['#kaku', '#kotowari']) $(i).hidden = false; };
  $('#form').addEventListener('change', e => {
    const n = e.target.name;
    if (n === 'hi') { hi = e.target.value; jikan(); }
    if (n === 'ji') oku[kind()] = e.target.value;
    modosu(); miseru();
  });
  $('#form').addEventListener('submit', e => {
    e.preventDefault();
    const k = tick('kariru'), d = tick('den');
    $('#mono').innerHTML = `借りる物　${k.length === KARIRU.length ? '一式' : k.join('、') || 'なし（すべて持参）'}${d.length ? '<br>伝言　' + d.join('、') : ''}`;
    for (const i of ['#mono', '#sumi', '#modoru']) $(i).hidden = false;
    for (const i of ['#kaku', '#kotowari']) $(i).hidden = true;
    $('#hikae').focus({preventScroll: true});
    const r = $('#hikae').getBoundingClientRect(), s = $('#sumi').getBoundingClientRect();
    if (r.top < 0 || s.bottom > innerHeight) $('#hikae').scrollIntoView({block: 'start'});
  });
  $('#modoru').addEventListener('click', () => { modosu(); $('[name=hi]:checked').focus({preventScroll: true}); const r = $('#hi').getBoundingClientRect(); if (r.top < 0) $('#hi').scrollIntoView({block: 'center'}); });
  jikan(); miseru();
})();
