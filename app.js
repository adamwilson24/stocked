{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const usd = n => '$' + n.toFixed(2);
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const byId = Object.fromEntries(P.map(p => [p.id, p]));
const day = (add, opts = { weekday: 'short', month: 'short', day: 'numeric' }) => { const d = new Date(); d.setDate(d.getDate() + add); return d.toLocaleDateString('en-US', opts); };

const icons = {
  check: '<path d="m5 12.500 4.500 4.500L19 7.500"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', close: '<path d="m7 7 10 10M17 7 7 17"/>',
  back: '<path d="M15 5 8 12l7 7"/>', down: '<path d="m6 9 6 6 6-6"/>', search: '<circle cx="11" cy="11" r="6.500"/><path d="m16 16 4 4"/>',
  filter: '<path d="M4 8h8M18 8h2M4 16h2M12 16h8"/><circle cx="15" cy="8" r="2.500"/><circle cx="9" cy="16" r="2.500"/>', more: '<path d="M6 12h.01M12 12h.01M18 12h.01" stroke-width="3.500"/>',
  save: '<path d="M7 4h10v16l-5-4-5 4V4Z"/>', clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4.500l3 1.500"/>', edit: '<path d="m5 19 1-4L16 5l3 3L9 18l-4 1Z"/>', help: '<circle cx="12" cy="12" r="8.500"/><path d="M10 9.500a2 2 0 1 1 2.500 2c-.4.2-.5.5-.5 1.200M12 16h.01"/>', trash: '<path d="M5 7h14M10 7V4.500h4V7M7 7l1 12.500h8L17 7"/>',
  info: '<circle cx="12" cy="12" r="8.500"/><path d="M12 11v5M12 8h.01"/>'
};
const ico = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[n]}</svg>`;
const logo = '<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="10" fill="#1B7447"/><rect x="10" y="6" width="12" height="4" rx="1.500" fill="#FFE49A"/><path d="M10.500 12h11c1.700 1 2.500 2.200 2.500 4v7a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3v-7c0-1.800.8-3 2.500-4Z" fill="#fff"/><path d="m12 18.500 3 3 5.500-5.500" stroke="#1B7447" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* ---------- State ---------- */
const fresh = () => ({
  cart: { eggs: 1, bread: 1 },
  diet: ['lactose'],
  list: ['Bananas', 'Noodles', 'Tomatoes', 'Oat milk', 'Eggs', 'Bread'].map(t => ({ t, ok: false })),
  saved: [{ n: 'Sunday basics', d: -9, items: ['Eggs', 'Bread', 'Potatoes', 'Chicken breast', 'Baby carrots'] }, { n: 'Pasta night', d: -16, items: ['Pasta', 'Tomato sauce', 'Spinach'] }],
  orders: [{ d: -9, items: { eggs: 1, bread: 1, chicken: 1, potatoes: 1, carrots: 2, oatmilk: 1 } }, { d: -16, items: { spaghetti: 2, sauce: 1, spinach: 1, bananas: 1, peanutbutter: 1, cocoyogurt: 2 } }],
  q: '', cat: '', reveal: false, slot: 0, pay: 0, swap: 'swap', placed: null, seen: {}
});
let S = fresh();
let draft = null;            // dietary choices not applied yet
let nuts = false, about = false;
let panel = '', menu = false, listView = 'list', product = null, opener = null, last = null, depth = 0, timer;

/* ---------- Rules ---------- */
const blocks = (p, diet = S.diet) => diet.filter(d => DIETS[d].no.some(x => p.has.includes(x)));
const fits = (p, diet) => !blocks(p, diet).length;
const why = p => { const d = blocks(p)[0]; if (!d) return ''; const x = DIETS[d].no.find(n => p.has.includes(n)); return `Contains ${x}`; };
const tags = p => Object.keys(DIETS).filter(d => fits(p, [d]) && !DIETS[d].nut);
const dietLine = p => { const t = tags(p); if (t.includes('vegan')) return t.includes('gluten') ? 'Vegan, gluten-free' : 'Vegan'; if (t.includes('gluten')) return 'Gluten-free'; if (t.includes('lactose')) return 'Lactose-free'; return why(p) || `Contains ${p.has[0]}`; };
const single = w => w.toLowerCase().trim().replace(/[^a-z0-9% -]/g, '').replace(/oes$/, 'o').replace(/([^s])s$/, '$1');
const covers = (p, text) => { const t = single(text); return !!t && (p.is.includes(t) || single(p.name) === t || single(p.name.split(',')[0]) === t); };
const inCart = text => Object.keys(S.cart).find(id => covers(byId[id], text));
const count = () => Object.values(S.cart).reduce((a, b) => a + b, 0);
const sub = () => Object.entries(S.cart).reduce((a, [id, n]) => a + byId[id].price * n, 0);
const got = i => i.ok || !!inCart(i.t);
const find = q => {
  const t = single(q); if (!t) return [];
  const rank = p => covers(p, q) ? 0 : p.name.toLowerCase().includes(t) ? 1 : t.length > 2 && `${p.is.join(' ')} ${p.words}`.split(' ').some(w => w.startsWith(t)) ? 2 : 9;
  return P.map(p => [rank(p), p]).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0]).map(x => x[1]);
};

/* ---------- Pieces ---------- */
const buyBtn = p => S.cart[p.id]
  ? `<button class="in" data-do="open" data-id="${p.id}" data-k="buy-${p.id}" aria-label="${esc(p.name)}, ${S.cart[p.id]} in cart. Change quantity">${ico('check')}${S.cart[p.id] > 1 ? S.cart[p.id] : 'In cart'}</button>`
  : `<button class="add" data-do="add" data-id="${p.id}" data-k="buy-${p.id}" aria-label="Add ${esc(p.name)} to cart">${ico('plus')}</button>`;
const card = p => `<article class="card${fits(p) ? '' : ' off'}"><div class="art">${artSvg(p.id)}</div><h3><button data-do="open" data-id="${p.id}" data-k="name-${p.id}">${esc(p.name)}</button></h3><p>${fits(p) ? dietLine(p) : why(p)}</p><div class="buy"><b>${usd(p.price)}</b>${buyBtn(p)}</div></article>`;
const grid = ps => `<div class="grid">${ps.map(card).join('')}</div>`;
const stepper = id => `<div class="step" role="group" aria-label="Quantity of ${esc(byId[id].name)}"><button data-do="less" data-id="${id}" data-k="less-${id}" aria-label="${S.cart[id] > 1 ? 'One fewer' : 'Remove from cart'}">${ico(S.cart[id] > 1 ? 'minus' : 'trash')}</button><b>${S.cart[id]}</b><button data-do="add" data-id="${id}" data-k="more-${id}" aria-label="One more">${ico('plus')}</button></div>`;
const filterBtn = () => `<button class="square" data-go="dietary" data-k="filter" ${S.diet.length ? `data-n="${S.diet.length}"` : ''} aria-label="Dietary filters, ${S.diet.length} on">${ico('filter')}</button>`;
const chips = () => `<div class="chips">${S.diet.map(d => `<button class="chip" data-do="unfilter" data-id="${d}" data-k="chip-${d}" aria-label="Remove ${DIETS[d].name} filter">${DIETS[d].name}${ico('close')}</button>`).join('')}<button class="link quiet" data-go="dietary" data-k="edit-filters">${S.diet.length ? 'Edit filters' : 'Add dietary filters'}</button></div>`;
const top = (title, extra = '') => `<div class="top"><button class="icon" data-do="back" data-k="back" aria-label="Back">${ico('back')}</button><h1>${title}</h1>${extra}</div>`;
const opt = (type, name, on, attrs, label, small = '', cls = '') => `<label class="opt ${cls}"><input type="${type}" name="${name}" ${on ? 'checked' : ''} ${attrs}><span>${label}${small ? `<small>${small}</small>` : ''}</span><i>${ico('check')}</i></label>`;
const slots = () => [[1, '10 am to noon'], [1, '1 to 3 pm'], [1, '5 to 7 pm'], [2, '10 am to noon']].map(([d, t]) => ({ day: d === 1 ? 'Tomorrow' : day(d, { weekday: 'long' }), date: day(d, { month: 'short', day: 'numeric' }), t }));
const pays = [['Debit card', 'Ending in 4821'], ['EBT card', 'Ending in 0934']];
const bought = () => [...new Set(S.orders.flatMap(o => Object.keys(o.items)))].map(id => byId[id]);

/* ---------- Screens ---------- */
const screens = {
  home() {
    const again = [...new Set([byId.eggs, byId.bread, byId.bananas, byId.ramen, ...bought()])].filter(p => fits(p)).slice(0, 4);
    const pairs = [...new Set(Object.keys(S.cart).flatMap(id => byId[id].pairs))].map(id => byId[id]).filter(p => fits(p) && !S.cart[p.id] && !again.includes(p)).slice(0, 4);
    return `<h1 class="brand">${logo}Stocked</h1>
      <div class="find"><button class="field" data-go="search" data-k="search">${ico('search')}Search groceries</button>${filterBtn()}</div>${chips()}
      <div class="head"><h2>Buy again</h2><button class="link" data-go="reorder" data-k="all">See all</button></div>${grid(again)}
      ${pairs.length ? `<div class="head"><h2>Goes with your cart</h2></div>${grid(pairs)}` : ''}
      <div class="head"><h2>Browse</h2></div><div class="chips">${CATS.map(c => `<button class="chip plain" data-do="cat" data-id="${c}" data-k="cat-${c}">${c}</button>`).join('')}</div>`;
  },
  search() {
    return `<div class="top" style="margin-bottom:0"><button class="icon" data-do="back" data-k="back" aria-label="Back">${ico('back')}</button><h1 class="sr">Search</h1>
      <div class="field"><input id="q" type="search" autocomplete="off" enterkeyhint="search" placeholder="Search groceries" aria-label="Search groceries" value="${esc(S.q)}" data-k="q"><button class="icon" id="clear" data-do="clear" aria-label="Clear search" ${S.q ? '' : 'hidden'}>${ico('close')}</button></div>${filterBtn()}</div>
      ${chips()}<div id="results">${results()}</div>`;
  },
  dietary() {
    draft ||= [...S.diet];
    const row = (id, cls) => opt('checkbox', 'd-' + id, draft.includes(id), `data-diet="${id}" data-k="d-${id}"`, DIETS[id].name, '', cls);
    const nutIds = Object.keys(DIETS).filter(d => DIETS[d].nut), on = nutIds.filter(d => draft.includes(d)).length;
    const scope = S.q ? find(S.q) : P, n = scope.filter(p => fits(p, draft)).length;
    return `${top('Dietary preferences')}<p class="note" style="margin-bottom:12px">Set these once. They apply everywhere you shop, until you change them.</p>
      <div class="panel">${['lactose', 'gluten', 'vegan'].map(d => row(d)).join('')}
        <button class="opt" data-do="nuts" data-k="nuts" aria-expanded="${nuts || on > 0}"><span>Nuts${on ? `<small>${on} on</small>` : ''}</span><b class="turn" style="display:grid">${ico('down')}</b></button>
        ${nuts || on ? nutIds.map(d => row(d, 'sub')).join('') : ''}</div>
      <div class="panel" style="margin-top:12px"><button class="opt" data-do="about" data-k="about" aria-expanded="${about}">${ico('info')}<span>About dietary labels</span><b class="turn" style="display:grid">${ico('down')}</b></button>
        ${about ? `<div class="about">${Object.values(DIETS).map(d => `<p><b>${d.name}</b>${d.about}</p>`).join('')}</div>` : ''}</div>
      <div class="care">${ico('info')}<p>Always check the package if you have an allergy. Recipes and factories change.</p></div>
      <div class="stick"><button class="btn light" data-do="reset" data-k="reset">Reset</button><button class="btn" data-do="apply" data-k="apply">Show ${plural(n, 'item')}</button></div>`;
  },
  reorder() {
    const items = bought().filter(p => fits(p));
    return `${top('Reorder')}${chips()}<div class="head"><h2>Past orders</h2></div>
      <div class="panel">${S.orders.map((o, i) => { const ids = Object.keys(o.items); return `<div class="line" style="grid-template-columns:minmax(0,1fr) auto"><div><h3>${o.d === 0 ? 'Today' : day(o.d)}</h3><p>${plural(Object.values(o.items).reduce((a, b) => a + b), 'item')}, ${usd(ids.reduce((a, id) => a + byId[id].price * o.items[id], 0))}</p></div><button class="btn tint" style="width:auto" data-do="again" data-id="${i}" data-k="again-${i}" aria-label="Add everything from ${o.d === 0 ? 'today' : day(o.d)}">Add all</button></div>`; }).join('')}</div>
      <div class="head"><h2>Things you buy</h2></div>${items.length ? grid(items) : '<p class="note">None of your past items match your filters.</p>'}`;
  },
  cart() {
    const ids = Object.keys(S.cart);
    if (!ids.length) return `${top('Cart')}<div class="empty"><div class="art">${artSvg('bananas')}</div><h2>Your cart is empty</h2><p class="note">Start from your list, or reorder what you bought last time.</p><button class="btn" data-do="list" data-k="open-list">Open my list</button><button class="btn tint" style="min-height:52px;margin-top:0" data-go="reorder" data-k="go-reorder">Reorder</button></div>`;
    const s = sub(), left = FREE_AT - s, todo = S.list.filter(i => !got(i));
    return `${top('Cart')}<div class="panel">${ids.map(id => { const p = byId[id]; return `<div class="line"><div class="art">${artSvg(id)}</div><div><h3><button data-do="open" data-id="${id}" data-k="name-${id}">${esc(p.name)}</button></h3><p>${usd(p.price * S.cart[id])}${S.cart[id] > 1 ? `, ${usd(p.price)} each` : ''}</p></div>${stepper(id)}${fits(p) ? '' : `<div class="bad"><span>${why(p)}, so it doesn't match ${DIETS[blocks(p)[0]].name}</span><button data-do="swap" data-id="${id}" data-k="swap-${id}">Find a swap</button></div>`}</div>`; }).join('')}</div>
      ${todo.length ? `<div class="head"><h2>Still on your list</h2></div><div class="quick">${todo.map(i => `<button data-do="seek" data-id="${esc(i.t)}" data-k="seek-${esc(i.t)}">${ico('search')}${esc(i.t)}</button>`).join('')}</div>` : ''}
      <div class="panel sum" style="padding:14px 16px;margin-top:20px">${totals(s)}</div>
      <p class="note" style="margin:10px 4px 0">${left > 0 ? `Add ${usd(left)} more for free delivery.` : 'You have free delivery.'}</p>
      <div style="margin-top:14px"><button class="btn" data-go="checkout" data-k="checkout">Go to checkout</button></div>`;
  },
  checkout() {
    if (!count()) return screens.cart();
    const s = sub(), bad = Object.keys(S.cart).filter(id => !fits(byId[id])).length;
    return `${top('Checkout')}
      ${bad ? `<div class="bad" style="margin-bottom:12px;padding-left:14px"><span>${plural(bad, 'item')} in your cart ${bad === 1 ? "doesn't" : "don't"} match your filters</span><button data-go="cart" data-k="review">Review</button></div>` : ''}
      <div class="head" style="margin-top:4px"><h2 id="h-time">Delivery time</h2></div><div class="panel" role="radiogroup" aria-labelledby="h-time">${slots().map((x, i) => opt('radio', 'slot', S.slot === i, `data-slot="${i}" data-k="slot-${i}"`, `${x.day}, ${x.t}`, x.date)).join('')}</div>
      <div class="head"><h2 id="h-pay">Payment</h2></div><div class="panel" role="radiogroup" aria-labelledby="h-pay">${pays.map((x, i) => opt('radio', 'pay', S.pay === i, `data-pay="${i}" data-k="pay-${i}"`, x[0], x[1])).join('')}</div>
      <div class="head"><h2 id="h-swap">If something is out of stock</h2></div><div class="panel" style="padding-top:10px"><div class="seg" role="radiogroup" aria-labelledby="h-swap">${[['swap', 'Send a swap'], ['skip', 'Leave it out']].map(([v, l]) => `<label><input type="radio" name="swap" value="${v}" data-swap="${v}" data-k="sw-${v}" ${S.swap === v ? 'checked' : ''}><span>${l}</span></label>`).join('')}</div>${S.swap === 'swap' ? `<p class="note" style="border:0;padding-bottom:12px">${S.diet.length ? `Swaps will always be ${new Intl.ListFormat('en').format(S.diet.map(d => DIETS[d].name.toLowerCase()))}.` : 'We will send the closest match.'}</p>` : ''}</div>
      <div class="panel sum" style="padding:14px 16px;margin-top:20px">${totals(s)}</div>
      <div style="margin-top:14px"><button class="btn" data-do="place" data-k="place">Place order, ${usd(s + (s >= FREE_AT ? 0 : FEE))}</button></div><p class="note" style="text-align:center;margin-top:10px">This is a prototype. Nothing is charged.</p>`;
  },
  placed() {
    const o = S.placed; if (!o) return screens.home();
    const todo = S.list.length;
    return `<div class="done"><div class="tick">${ico('check')}</div><h1>You're stocked</h1><p>Order 54548 arrives ${o.when}.</p>
      <div class="panel"><div class="line" style="grid-template-columns:1fr auto"><span>Items</span><b>${o.n}</b></div><div class="line" style="grid-template-columns:1fr auto"><span>Paid with ${pays[o.pay][0].replace('Debit', 'debit')}</span><b>${usd(o.total)}</b></div><div class="line" style="grid-template-columns:1fr auto"><span>Checked off your list</span><b>${o.off}</b></div></div>
      <p class="note">${todo ? `${plural(todo, 'item')} you didn't buy ${todo === 1 ? 'is' : 'are'} still on your list.` : 'Your list is clear.'}</p></div>
      <div class="pair"><button class="btn light" data-do="list" data-k="see-list">See list</button><button class="btn" data-go="home" data-k="home">Back to home</button></div>`;
  }
};
const totals = s => `<div><span>Subtotal</span><span>${usd(s)}</span></div><div><span>Delivery</span><span>${s >= FREE_AT ? 'Free' : usd(FEE)}</span></div><div class="big"><span>Total</span><span>${usd(s + (s >= FREE_AT ? 0 : FEE))}</span></div>`;

function results() {
  const all = S.q ? find(S.q) : S.cat ? P.filter(p => p.cat === S.cat) : [];
  if (!S.q && !S.cat) {
    const todo = S.list.filter(i => !got(i));
    return `${todo.length ? `<div class="head"><h2>From your list</h2></div><div class="quick">${todo.map(i => `<button data-do="seek" data-id="${esc(i.t)}" data-k="seek-${esc(i.t)}">${ico('search')}${esc(i.t)}</button>`).join('')}</div>` : ''}
      <div class="head"><h2>Browse</h2></div><div class="panel">${CATS.map(c => `<button class="opt" data-do="cat" data-id="${c}" data-k="cat-${c}"><span>${c}</span><small>${P.filter(p => p.cat === c && fits(p)).length}</small></button>`).join('')}</div>`;
  }
  const ok = all.filter(p => fits(p)), no = all.filter(p => !fits(p)), label = esc(S.q || S.cat);
  if (!all.length) return `<div class="empty"><h2>No results for "${label}"</h2><p class="note">Check the spelling, or save it to your list for later.</p><button class="btn" data-do="tolist" data-id="${label}" data-k="tolist">Add to my list</button></div>`;
  const hidden = no.length ? `<div class="hid"><p class="note">${no.length} hidden by your filters</p><button class="link" data-do="reveal" data-k="reveal" aria-expanded="${S.reveal}">${S.reveal ? 'Hide' : 'Show'}</button></div>` : '';
  return `<div class="head" style="margin-top:0"><h2>${plural(ok.length, 'result')} for ${S.q ? `"${label}"` : label}</h2></div>${hidden}
    ${ok.length ? grid(ok) : `<div class="empty"><h2>Nothing matches your filters</h2><p class="note">You can see what was hidden and why, or change your filters.</p><button class="btn light" data-go="dietary" data-k="chg">Change filters</button></div>`}
    ${S.reveal && no.length ? `<div class="head"><h2>Hidden by your filters</h2></div>${grid(no)}` : ''}`;
}

/* ---------- List panel ---------- */
function listHtml() {
  const done = S.list.filter(got).length;
  const head = (t, sub, right) => `<div class="lhead"><div><h2 id="list-title">${t}</h2><p>${sub}</p></div><div style="display:flex">${right}<button class="icon" data-do="list" data-k="list-close" aria-label="Close list">${ico('close')}</button></div></div>`;
  const back = `<button class="icon" data-do="listview" data-id="list" data-k="list-back" aria-label="Back to list">${ico('back')}</button>`;
  if (listView === 'past') return `${head('Saved lists', 'Add one to your current list', back)}<div class="sheet">${S.saved.map((s, i) => `<div class="past"><div><b>${esc(s.n)}</b><p>${esc(s.items.join(', '))}</p></div><button data-do="useList" data-id="${i}" data-k="use-${i}" aria-label="Add ${esc(s.n)} to my list">Add</button></div>`).join('')}</div>`;
  if (listView === 'help') return `${head('How the list works', 'Four things to know', back)}<div class="sheet"><ul class="how"><li><b>Tap a name to search for it.</b> Your dietary filters still apply.</li><li><b>Items check themselves off</b> when a match goes in your cart, and uncheck if you take it out.</li><li><b>Tap the circle</b> for anything you already have at home.</li><li><b>Save a list</b> to use it again next week.</li></ul></div>`;
  const edit = listView === 'edit';
  return `${head('Shopping list', S.list.length ? `${done} of ${S.list.length} ${S.list.some(i => i.ok && !inCart(i.t)) ? 'done' : 'in your cart'}` : 'Nothing on it yet', edit ? `<button class="icon" style="width:auto;padding:0 10px;font-weight:700" data-do="listview" data-id="list" data-k="edit-done">Done</button>` : `<button class="icon" data-do="menu" data-k="menu" aria-label="List options" aria-expanded="${menu}">${ico('more')}</button>`)}
    ${menu ? `<div id="menu">${[['save', 'saveList', 'Save this list'], ['clock', 'past', 'Saved lists'], ['edit', 'edit', 'Remove items'], ['check', 'clearDone', 'Clear finished items'], ['help', 'help', 'How the list works']].map(([i, a, t]) => `<button data-do="${['past', 'edit', 'help'].includes(a) ? 'listview' : a}" data-id="${a}" data-k="m-${a}">${ico(i)}${t}</button>`).join('')}</div>` : ''}
    <form class="addrow" id="addform"><input id="newitem" data-k="newitem" autocomplete="off" maxlength="40" enterkeyhint="done" placeholder="Add an item" aria-label="Add an item to your list"><button aria-label="Add to list">${ico('plus')}</button></form>
    <ul class="sheet">${S.list.map((i, n) => { const c = inCart(i.t), g = got(i), t = esc(i.t);
      return `<li class="row${g ? ' got' : ''}">${c ? `<span class="box">${ico('check')}</span>` : `<button class="box" data-do="tick" data-id="${n}" data-k="tick-${n}" role="checkbox" aria-checked="${g}" aria-label="Already have ${t}">${ico('check')}</button>`}
        ${g ? `<span class="name">${t}</span>` : `<button class="name" data-do="seek" data-id="${t}" data-k="ln-${n}" aria-label="Find ${t}">${t}</button>`}
        ${edit ? `<button class="side" data-do="drop" data-id="${n}" data-k="drop-${n}" aria-label="Remove ${t}">${ico('trash')}Remove</button>` : c ? `<button class="side" data-do="open" data-id="${c}" data-k="lc-${n}" aria-label="${t} is in your cart. See item">In cart</button>` : g ? '<span class="side">Have it</span>' : `<button class="side" data-do="seek" data-id="${t}" data-k="lf-${n}" tabindex="-1" aria-hidden="true">${ico('search')}Find</button>`}</li>`; }).join('')}
      ${S.list.length ? '' : '<li style="padding:16px 0">Add what you need, or use a saved list from the menu above.</li>'}</ul>`;
}
function productHtml() {
  const p = byId[product], n = S.cart[product];
  return `<button class="icon" data-do="shut" data-k="shut" aria-label="Close">${ico('close')}</button><div class="art">${artSvg(product)}</div>
    <div class="price"><h2 id="product-title">${esc(p.name)}</h2><b>${usd(p.price)}</b></div>
    <div class="tags">${blocks(p).map(d => `<span class="no">Not ${DIETS[d].name.toLowerCase()}</span>`).join('')}${tags(p).map(d => `<span>${DIETS[d].name}</span>`).join('')}</div>
    <dl><div><dt>Made with</dt><dd>${esc(p.made)}</dd></div><div><dt>Keeps</dt><dd>${esc(p.keep)}</dd></div></dl>
    <div class="buyrow">${n ? `${stepper(product)}<button class="btn" data-do="shut" data-k="p-done">Done, ${usd(p.price * n)}</button>` : `<button class="btn" data-do="add" data-id="${product}" data-k="p-add">Add to cart</button>`}</div>`;
}

/* ---------- Drawing ---------- */
const route = () => { const h = location.hash.slice(1); return screens[h] ? h : 'home'; };
const guide = [['add', 'Add avocado to the shopping list'], ['find', 'Tap Noodles on the list to find some'], ['gluten', 'Turn on the Gluten-free filter'], ['noodles', 'Add noodles and check the list'], ['free', 'Reach free delivery'], ['order', 'Place the order']];
function draw({ keepScroll = true } = {}) {
  const r = route(), m = $('screen'), y = m.scrollTop, k = document.activeElement?.dataset?.k, typed = $('newitem')?.value, ls = document.querySelector('#list .sheet')?.scrollTop || 0;
  m.innerHTML = screens[r]();
  m.scrollTop = keepScroll ? y : 0;
  $('list').hidden = panel !== 'list'; if (panel === 'list') { $('list').innerHTML = listHtml(); if (typed) $('newitem') && ($('newitem').value = typed); document.querySelector('#list .sheet').scrollTop = ls; }
  $('product').hidden = !product; if (product) $('product').innerHTML = productHtml();
  $('scrim').hidden = !panel && !product; $('scrim').style.zIndex = product ? 5 : 3;
  m.inert = !!(panel || product); $('list').inert = !!product; $('nav').inert = !!product;
  const s = sub(), n = count(), left = FREE_AT - s;
  $('total').textContent = `${plural(n, 'item')}, ${usd(s)}`;
  $('togo').textContent = left > 0 ? `${usd(left)} to free delivery` : 'Free delivery';
  document.querySelector('.totals').classList.toggle('free', left <= 0);
  $('fill').style.width = Math.min(100, s / FREE_AT * 100) + '%';
  $('badge').textContent = n || '';
  document.querySelectorAll('.tabs button').forEach(b => { const on = panel === 'list' ? b.dataset.do === 'list' : b.dataset.go === (r === 'checkout' ? 'cart' : ['search', 'dietary', 'placed'].includes(r) ? 'home' : r); b.classList.toggle('on', on); if (b.dataset.go) on ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'); else b.setAttribute('aria-expanded', panel === 'list'); if (b.dataset.go === 'cart') b.setAttribute('aria-label', `Cart, ${plural(n, 'item')}`); });
  if (left <= 0) S.seen.free = 1;
  const G = $('guide');
  G.innerHTML = `<h2>Stocked</h2><p>A grocery app that remembers your list and your diet. The phone works, so try it out:</p><ol>${guide.map(([id, t]) => `<li class="${S.seen[id] ? 'ok' : ''}"><i>${ico('check')}</i><span>${t}${S.seen[id] ? '<span class="sr"> (done)</span>' : ''}</span></li>`).join('')}</ol><button data-do="restart" data-k="restart">Start over</button><small>Design concept. Products, prices and ingredients are made up.</small>`;
  if (k && !document.activeElement?.dataset?.k) document.querySelector(`[data-k="${CSS.escape(k)}"]`)?.focus({ preventScroll: true });
}
const hush = () => { clearTimeout(timer); $('toast').innerHTML = ''; last = null; };
const go = r => { hush(); panel = ''; menu = false; product = null; if (r !== 'dietary') draft = null; if (route() === r && location.hash) return draw({ keepScroll: false }); depth++; location.hash = r; };
const back = () => { if (depth > 0) { depth--; history.back(); } else go('home'); };
function toast(text, undo) {
  clearTimeout(timer); last = undo || null;
  $('toast').innerHTML = `<div><span>${esc(text)}</span>${undo ? '<button data-do="undo">Undo</button>' : ''}</div>`;
  timer = setTimeout(() => { $('toast').innerHTML = ''; last = null; }, 5000);
}
const snap = () => { const c = JSON.stringify({ cart: S.cart, list: S.list, saved: S.saved }); return () => Object.assign(S, JSON.parse(c)); };
function openPanel(id) { hush(); opener = document.activeElement?.dataset?.k ? document.activeElement.dataset.k : opener; draw(); $(id).focus({ preventScroll: true }); }
function closePanel() { const k = opener; opener = null; panel = ''; product = null; menu = false; draw(); (k && document.querySelector(`[data-k="${CSS.escape(k)}"]`) || document.querySelector('.tabs .on')).focus({ preventScroll: true }); }

/* ---------- Actions ---------- */
const act = {
  back, list() { if (panel === 'list') return closePanel(); product = null; panel = 'list'; listView = 'list'; menu = false; openPanel('list'); },
  add(id) {
    const undo = snap(), before = S.list.filter(got).length, first = !S.cart[id]; S.cart[id] = (S.cart[id] || 0) + 1;
    const off = S.list.filter(got).length > before, p = byId[id];
    if (covers(p, 'noodles') && off) S.seen.noodles = 1;
    draw(); if (first) document.querySelector(`#screen [data-k="buy-${id}"]`)?.classList.add('pop');
    const name = p.name.split(',')[0]; if (!product && (first || route() !== 'cart')) toast(first ? `${name} added${off ? ' and checked off your list' : ''}` : `${name}, ${S.cart[id]} in cart`, undo);
  },
  less(id) { const undo = snap(); if (--S.cart[id] < 1) delete S.cart[id]; draw(); if (!S.cart[id]) toast(`${byId[id].name.split(',')[0]} removed`, undo); },
  undo() { last?.(); $('toast').innerHTML = ''; last = null; draw(); },
  open(id) { product = id; openPanel('product'); },
  shut() { product = null; if (panel) { draw(); $('list').focus({ preventScroll: true }); } else closePanel(); },
  seek(t) { if (/^noodles?$/i.test(t)) S.seen.find = 1; S.q = t; S.cat = ''; S.reveal = false; go('search'); },
  cat(c) { S.q = ''; S.cat = c; S.reveal = false; go('search'); },
  clear() { S.q = S.cat = ''; S.reveal = false; draw(); $('q').focus(); },
  reveal() { S.reveal = !S.reveal; draw(); },
  tolist(t) { act._put([t]); toast(`${t} is on your list`); draw(); },
  _put(items) { let n = 0; for (const t of items) if (!S.list.some(i => single(i.t) === single(t))) { S.list.unshift({ t, ok: false }); n++; } return n; },
  unfilter(d) { S.diet = S.diet.filter(x => x !== d); draw(); toast(`${DIETS[d].name} is off`, () => { S.diet.includes(d) || S.diet.push(d); }); },
  nuts() { nuts = !nuts; draw(); }, about() { about = !about; draw(); },
  reset() { draft = []; draw(); },
  apply() { S.diet = Object.keys(DIETS).filter(d => draft.includes(d)); if (S.diet.includes('gluten')) S.seen.gluten = 1; const bad = Object.keys(S.cart).filter(id => !fits(byId[id])).length; back(); if (bad) toast(`${plural(bad, 'item')} in your cart ${bad === 1 ? "doesn't" : "don't"} match. See your cart.`); },
  again(i) { const undo = snap(), o = S.orders[i].items, ids = Object.keys(o), ok = ids.filter(id => fits(byId[id])); ok.forEach(id => S.cart[id] = Math.max(S.cart[id] || 0, o[id])); draw(); toast(ok.length < ids.length ? `${plural(ok.length, 'product')} added, ${ids.length - ok.length} skipped by your filters` : `${plural(ok.length, 'product')} in your cart`, undo); },
  swap(id) { const p = byId[id], word = p.is[0], alt = find(word).some(x => fits(x)); S.q = alt ? word : ''; S.cat = alt ? '' : p.cat; S.reveal = false; go('search'); },
  place() {
    const s = sub(), x = slots()[S.slot], done = S.list.filter(got).length;
    S.placed = { n: count(), total: s + (s >= FREE_AT ? 0 : FEE), pay: S.pay, when: `${x.day === 'Tomorrow' ? 'tomorrow' : x.day}, ${x.t}`, off: done };
    S.orders.unshift({ d: 0, items: { ...S.cart } }); S.list = S.list.filter(i => !got(i)); S.cart = {}; S.seen.order = 1; $('toast').innerHTML = ''; go('placed');
  },
  tick(n) { S.list[n].ok = !S.list[n].ok; draw(); },
  drop(n) { const undo = snap(), [i] = S.list.splice(n, 1); draw(); toast(`${i.t} removed`, undo); },
  menu() { hush(); menu = !menu; draw(); if (menu) document.querySelector('#menu button').focus(); },
  listview(v) { listView = v; menu = false; draw(); $('list').focus({ preventScroll: true }); },
  saveList() { menu = false; if (!S.list.length) toast('Add something to the list first'); else { S.saved.unshift({ n: `List from ${day(0, { month: 'long', day: 'numeric' })}`, d: 0, items: S.list.map(i => i.t) }); toast('List saved'); } draw(); $('list').focus({ preventScroll: true }); },
  clearDone() { const undo = snap(), n = S.list.length; S.list = S.list.filter(i => !got(i)); menu = false; draw(); toast(n === S.list.length ? 'Nothing is finished yet' : `${plural(n - S.list.length, 'finished item')} cleared`, n === S.list.length ? null : undo); $('list').focus({ preventScroll: true }); },
  useList(i) { const n = act._put([...S.saved[i].items].reverse()); listView = 'list'; draw(); toast(n ? `${plural(n, 'item')} added to your list` : 'Those are already on your list'); $('list').focus({ preventScroll: true }); },
  restart() { S = fresh(); draft = null; nuts = about = false; $('toast').innerHTML = ''; go('home'); draw({ keepScroll: false }); }
};

/* ---------- Events ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-do],[data-go]');
  if (!b) { if (e.target.id === 'scrim') product ? act.shut() : closePanel(); else if (menu && !e.target.closest('#menu')) { menu = false; draw(); } return; }
  if (b.dataset.go) { if (b.dataset.go === 'search') { S.q = S.cat = ''; S.reveal = false; } go(b.dataset.go); } else act[b.dataset.do](b.dataset.id);
});
document.addEventListener('input', e => { if (e.target.id !== 'q') return; S.q = e.target.value; S.cat = ''; S.reveal = false; $('clear').hidden = !S.q; $('results').innerHTML = results(); });
document.addEventListener('change', e => {
  const d = e.target.dataset;
  if (d.diet) { draft = e.target.checked ? [...draft, d.diet] : draft.filter(x => x !== d.diet); draw(); }
  if (d.slot) { S.slot = +d.slot; draw(); } if (d.pay) { S.pay = +d.pay; draw(); } if (d.swap) { S.swap = d.swap; draw(); }
});
document.addEventListener('submit', e => { e.preventDefault(); const t = $('newitem').value.trim(); if (!t) return; const n = act._put([t[0].toUpperCase() + t.slice(1)]); if (/avocado/i.test(t)) S.seen.add = 1; $('newitem').value = ''; if (!n) toast(`${t} is already on your list`); draw(); document.querySelector('#list .sheet').scrollTop = 0; $('newitem').focus(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (menu) { menu = false; draw(); document.querySelector('[data-k=menu]').focus(); } else if (product) act.shut(); else if (panel) closePanel(); }
  if (e.key === 'Enter' && e.target.id === 'q') e.target.blur();
  if (e.key === 'Tab' && product) { const f = [...$('product').querySelectorAll('button')], a = document.activeElement; if (e.shiftKey && (a === f[0] || a === $('product'))) { e.preventDefault(); f.at(-1).focus(); } else if (!e.shiftKey && a === f.at(-1)) { e.preventDefault(); f[0].focus(); } }
});
addEventListener('hashchange', () => { panel = ''; product = null; menu = false; if (depth < 0) depth = 0; if (route() !== 'dietary') draft = null; draw({ keepScroll: false }); if (route() === 'search' && !S.q && !S.cat) $('q').focus(); else $('screen').focus({ preventScroll: true }); });
new ResizeObserver(() => document.querySelector('.phone').style.setProperty('--nav', $('nav').offsetHeight + 'px')).observe($('nav'));

const start = d => { if (d?.S) S = Object.assign(fresh(), d.S); draw(); };
window.claude?.hot?.snapshot?.(() => ({ S }));
draw();
if (window.claude?.hot?.ready) window.claude.hot.ready(start); else if (window.claude?.hot?.data) start(window.claude.hot.data);
}
