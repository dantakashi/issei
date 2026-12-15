/* 3つのページ（index.html・app.html・how.html）で共通に使う部分 */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const LOGO = '<a class="logo" href="./"><svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><rect x="3" y="4" width="24" height="15" rx="3" fill="#1b2530"/><rect x="12" y="19" width="6" height="3" fill="#1b2530"/><circle cx="7" cy="26" r="2.6" fill="#d2452f"/><circle cx="15" cy="26" r="2.6" fill="#16879a"/><circle cx="23" cy="26" r="2.6" fill="#e9a920"/></svg><span>一斉参加の<br>授業アプリ</span></a>';
const groupOf = a => GROUPS.find(g => g.id === a.group);
const countOf = id => APPS.filter(a => a.group === id).length;
/* 左のメニュー。cur＝いま選んでいるかたまり（'all'・GROUPS の id・'how'）。onPick があればボタン、なければ一覧へのリンク */
function sideNav(cur, onPick) {
  const items = [{ id: 'all', name: 'すべて', n: APPS.length, color: '#1b2530' }].concat(GROUPS.map(g => ({ id: g.id, name: g.name, n: countOf(g.id), color: g.color })));
  const one = i => { const cls = (cur === i.id ? 'on' : '') + (i.n ? '' : ' zero'); const inner = `<span class="dot" style="background:${i.color}"></span>${esc(i.name)}<i>${i.n}</i>`;
    return onPick ? `<li><button data-g="${i.id}" class="${cls}">${inner}</button></li>` : `<li><a href="./${i.id === 'all' ? '' : '?g=' + i.id}" class="${cls}">${inner}</a></li>`; };
  return LOGO + `<ul class="nav">${items.map(one).join('')}<li><hr></li><li><a href="how.html" class="${cur === 'how' ? 'on' : ''}"><span class="ic">？</span>使い方</a></li></ul>`;
}
const MAIL = '246020@ykg.ed.jp';
