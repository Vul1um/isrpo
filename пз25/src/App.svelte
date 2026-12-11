<script lang="ts">
  import { onMount, untrack } from 'svelte';
  import { fly } from 'svelte/transition';

  type Cat = 'tech' | 'home' | 'wear';
  type Method = 'string' | 'template' | 'fragment' | 'clone';
  type Product = { id: number; name: string; price: number; desc: string; cat: Cat; emoji: string; img: string };

  const CATS: Record<Cat, { label: string; hue: string; g1: string; g2: string }> = {
    tech: { label: 'Электроника', hue: '#2f6bff', g1: '#e9efff', g2: '#c4d5ff' },
    home: { label: 'Дом',         hue: '#e8930c', g1: '#fff3da', g2: '#ffd9a3' },
    wear: { label: 'Одежда',      hue: '#d63384', g1: '#ffe9f4', g2: '#ffc6e0' }
  };
  const CAT_IDS: Cat[] = ['tech', 'home', 'wear'];
  const EMOJI = ['🛍️', '🎧', '⌚', '📱', '💡', '☕', '🪴', '👟', '🎒', '📚'];

  const METHODS: { id: Method; n: string; name: string; token: string; hue: string; desc: string }[] = [
    { id: 'string',   n: '01', name: 'Строки',   token: 'innerHTML',        hue: '#cf3f1e', desc: 'Разметка собирается строкой с экранированием данных и вставляется одним innerHTML.' },
    { id: 'template', n: '02', name: 'Template', token: '<template>',       hue: '#2f6bff', desc: 'Каркас лежит в инертном <template>: клонируем content и заполняем через textContent.' },
    { id: 'fragment', n: '03', name: 'Fragment', token: 'DocumentFragment', hue: '#0b7a43', desc: 'Узлы создаются вручную, копятся во фрагменте и вставляются в DOM одним append.' },
    { id: 'clone',    n: '04', name: 'Клон',     token: 'cloneNode(true)',  hue: '#d63384', desc: 'Скрытая карточка-эталон копируется целиком и наполняется данными товара.' }
  ];

  const nf = new Intl.NumberFormat('ru-RU');
  const money = (n: number) => `${nf.format(n)} ₽`;
  const MAP: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = (v: unknown) => String(v).replace(/[&<>"']/g, (c) => MAP[c]);

  /** Картинка товара — SVG data-URI, никаких внешних файлов. */
  function image(cat: Cat, emoji: string): string {
    const c = CATS[cat];
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240">` +
      `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">` +
      `<stop offset="0" stop-color="${c.g1}"/><stop offset="1" stop-color="${c.g2}"/></linearGradient></defs>` +
      `<rect width="400" height="240" fill="url(#g)"/>` +
      `<circle cx="332" cy="28" r="72" fill="${c.hue}" opacity=".12"/>` +
      `<circle cx="38" cy="212" r="92" fill="#ffffff" opacity=".26"/>` +
      `<text x="200" y="126" font-size="96" text-anchor="middle" dominant-baseline="central">${emoji}</text></svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  const mk = (id: number, name: string, price: number, desc: string, cat: Cat, emoji: string): Product =>
    ({ id, name, price, desc, cat, emoji, img: image(cat, emoji) });

  /* ─────────── 4 способа шаблонизации ─────────── */

  // 1. Строковые шаблоны: всё экранируется, одна вставка innerHTML.
  const cardHTML = (p: Product, i: number) => `<article class="card" data-id="${p.id}" style="--d:${i * 45}ms">
    <div class="media">
      <img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy" decoding="async">
      <button type="button" class="del" data-id="${p.id}" title="Удалить" aria-label="Удалить ${esc(p.name)}">×</button>
    </div>
    <div class="body">
      <h3>${esc(p.name)}</h3>
      <p class="desc">${esc(p.desc)}</p>
      <div class="foot"><span class="price">${esc(money(p.price))}</span><span class="chip ${p.cat}">${esc(CATS[p.cat].label)}</span></div>
    </div>
  </article>`;

  // Заполнение каркаса для способов 2 и 4 — только textContent.
  function fill(card: HTMLElement, p: Product, i: number): void {
    card.dataset.id = String(p.id);
    card.style.setProperty('--d', `${i * 45}ms`);
    const img = card.querySelector('img')!;
    img.src = p.img;
    img.alt = p.name;
    card.querySelector('h3')!.textContent = p.name;
    card.querySelector('.desc')!.textContent = p.desc;
    card.querySelector('.price')!.textContent = money(p.price);
    const chip = card.querySelector('.chip')!;
    chip.textContent = CATS[p.cat].label;
    chip.className = `chip ${p.cat}`;
    const del = card.querySelector('.del') as HTMLElement;
    del.dataset.id = String(p.id);
    del.setAttribute('aria-label', `Удалить ${p.name}`);
  }

  // 3. Ручная сборка узлов для DocumentFragment.
  function build(p: Product, i: number): HTMLElement {
    const el = (tag: string, cls = '', text = '') => {
      const n = document.createElement(tag);
      if (cls) n.className = cls;
      if (text) n.textContent = text;
      return n;
    };
    const card = el('article', 'card');
    card.dataset.id = String(p.id);
    card.style.setProperty('--d', `${i * 45}ms`);

    const media = el('div', 'media');
    const img = document.createElement('img');
    img.src = p.img; img.alt = p.name; img.loading = 'lazy'; img.decoding = 'async';
    const del = el('button', 'del', '×') as HTMLButtonElement;
    del.type = 'button';
    del.dataset.id = String(p.id);
    del.title = 'Удалить';
    del.setAttribute('aria-label', `Удалить ${p.name}`);
    media.append(img, del);

    const foot = el('div', 'foot');
    foot.append(el('span', 'price', money(p.price)), el('span', `chip ${p.cat}`, CATS[p.cat].label));
    const body = el('div', 'body');
    body.append(el('h3', '', p.name), el('p', 'desc', p.desc), foot);

    card.append(media, body);
    return card;
  }

  const RENDER: Record<Method, (host: HTMLElement, list: Product[]) => void> = {
    string(host, list) {
      host.innerHTML = list.map(cardHTML).join('');
    },
    template(host, list) {
      host.textContent = '';
      const tpl = document.getElementById('tpl-card') as HTMLTemplateElement;
      list.forEach((p, i) => {
        const card = tpl.content.firstElementChild!.cloneNode(true) as HTMLElement;
        fill(card, p, i);
        host.appendChild(card);
      });
    },
    fragment(host, list) {
      host.textContent = '';
      const frag = document.createDocumentFragment();
      list.forEach((p, i) => frag.appendChild(build(p, i)));
      host.appendChild(frag);
    },
    clone(host, list) {
      host.textContent = '';
      const master = document.getElementById('master-card')!;
      const frag = document.createDocumentFragment();
      list.forEach((p, i) => {
        const card = master.cloneNode(true) as HTMLElement;
        card.removeAttribute('id');
        fill(card, p, i);
        frag.appendChild(card);
      });
      host.appendChild(frag);
    }
  };

  const EMPTY_FILTER =
    `<div class="empty"><span>🔍</span><p>В этой категории пока пусто.</p>
     <button type="button" class="btn ghost" data-empty>Показать все товары</button></div>`;
  const EMPTY_ALL =
    `<div class="empty"><span>🧺</span><p>Каталог пуст — добавьте первый товар через форму выше.</p></div>`;

  /* ─────────── состояние ─────────── */

  let products = $state<Product[]>([
    mk(1, 'Наушники «Эхо»', 4990, 'Беспроводные, 30 часов работы, шумоподавление.', 'tech', '🎧'),
    mk(2, 'Смарт-часы «Пульс»', 7990, 'ЭКГ, GPS и неделя работы без подзарядки.', 'tech', '⌚'),
    mk(3, 'Лампа «Уют»', 2190, 'Тёплый свет 2700К и диммер на касание.', 'home', '💡'),
    mk(4, 'Кружка «Глина»', 890, 'Ручная работа, 350 мл, можно в посудомойку.', 'home', '☕'),
    mk(5, 'Кроссовки «Ветер»', 6490, 'Дышащая сетка и амортизация на каждый день.', 'wear', '👟'),
    mk(6, 'Рюкзак «Город»', 3990, 'Отделение для ноутбука 15″, водоотталкивающая ткань.', 'wear', '🎒')
  ]);
  let nextId = 7;
  let filter = $state<Cat | 'all'>('all');
  let method = $state<Method>('string');
  let form = $state({ name: '', price: '', cat: 'tech' as Cat, emoji: '🛍️', desc: '' });
  let errors = $state<{ name?: string; price?: string }>({});
  let stats = $state({ count: 0, ms: '0.00' });
  let toast = $state<{ msg: string; undo: boolean } | null>(null);
  let host = $state<HTMLDivElement | null>(null);

  let trash: { p: Product; i: number } | null = null;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const visible = $derived(filter === 'all' ? products : products.filter((p) => p.cat === filter));
  const active = $derived(METHODS.find((m) => m.id === method)!);
  const t = $derived(toast ?? { msg: '', undo: false });

  /* единственная точка отрисовки: выбранный способ рисует в этот контейнер */
  $effect(() => {
    const el = host;
    const list = visible;
    const m = method;
    const total = products.length;
    if (!el) return;
    const t0 = performance.now();
    if (list.length) RENDER[m](el, list);
    else el.innerHTML = total ? EMPTY_FILTER : EMPTY_ALL;
    const ms = (performance.now() - t0).toFixed(2);
    untrack(() => { stats = { count: list.length, ms }; });
  });

  function notify(msg: string, undo = false): void {
    clearTimeout(timer);
    toast = { msg, undo };
    timer = setTimeout(() => { toast = null; }, undo ? 6000 : 2600);
  }

  function submit(): void {
    const name = form.name.trim();
    const price = Number(form.price.replace(',', '.'));
    errors = {
      name: name.length < 2 ? 'Минимум 2 символа' : '',
      price: !Number.isFinite(price) || price <= 0 ? 'Число больше нуля' : ''
    };
    if (errors.name || errors.price) return;

    const p = mk(nextId++, name, Math.round(price), form.desc.trim() || 'Без описания.', form.cat, form.emoji);
    products.push(p);
    if (filter !== 'all' && filter !== p.cat) filter = p.cat;
    form = { name: '', price: '', cat: form.cat, emoji: form.emoji, desc: '' };
    errors = {};
    notify(`«${name}» добавлен в каталог`);

    requestAnimationFrame(() => {
      const card = host?.querySelector<HTMLElement>(`[data-id="${p.id}"]`);
      if (!card) return;
      card.classList.add('is-new');
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      setTimeout(() => card.classList.remove('is-new'), 1500);
    });
  }

  function remove(id: number): void {
    const i = products.findIndex((p) => p.id === id);
    if (i < 0) return;
    const [p] = products.splice(i, 1);
    trash = { p, i };
    notify(`«${p.name}» удалён`, true);
  }

  function undo(): void {
    if (!trash) return;
    products.splice(Math.min(trash.i, products.length), 0, trash.p);
    trash = null;
    notify('Товар возвращён');
  }

  /* делегирование: карточки создаются вручную, слушатель один на контейнер */
  onMount(() => {
    const el = host;
    if (!el) return;
    const onClick = (e: MouseEvent) => {
      const btn = (e.target as HTMLElement | null)?.closest('button');
      if (!btn || !el.contains(btn)) return;
      if (btn.dataset.empty !== undefined) { filter = 'all'; return; }
      if (btn.classList.contains('del')) remove(Number(btn.dataset.id));
    };
    el.addEventListener('click', onClick);
    return () => { el.removeEventListener('click', onClick); clearTimeout(timer); };
  });
</script>

<header class="top">
  <div class="top-in">
    <div class="logo" aria-hidden="true">🧺</div>
    <div class="brand">
      <h1>Шаблонная лавка</h1>
      <p>практическая №25 · шаблоны элементов</p>
    </div>
    <span class="count">товаров: <b>{products.length}</b></span>
    <span class="badge">Svelte + TS</span>
  </div>
</header>

<main class="wrap">
  <section class="panel" aria-label="Способ шаблонизации">
    <div class="row">
      <p class="lbl">Способ шаблонизации</p>
      <span class="stats" aria-live="polite">⟳ {stats.count} карточек · {stats.ms} мс</span>
    </div>
    <div class="methods" role="group" aria-label="Выбор способа шаблонизации">
      {#each METHODS as m (m.id)}
        <button type="button" class="m" class:on={method === m.id} style="--hue:{m.hue}"
                aria-pressed={method === m.id} onclick={() => { method = m.id; }}>
          <span class="n">{m.n}</span>
          <span class="name">{m.name}</span>
          <code>{m.token}</code>
        </button>
      {/each}
    </div>
    <p class="line">{active.desc}</p>
  </section>

  <section class="filters" aria-label="Фильтр по категориям">
    <span class="lbl" style="margin:0 4px 0 0">Категория</span>
    <button type="button" class="chipf" class:on={filter === 'all'} aria-pressed={filter === 'all'}
            onclick={() => { filter = 'all'; }}>
      <span class="dot all" aria-hidden="true"></span>Все<span class="num">{products.length}</span>
    </button>
    {#each CAT_IDS as c (c)}
      <button type="button" class="chipf" class:on={filter === c} aria-pressed={filter === c}
              onclick={() => { filter = c; }}>
        <span class="dot" style="background:{CATS[c].hue}" aria-hidden="true"></span>
        {CATS[c].label}<span class="num">{products.filter((p) => p.cat === c).length}</span>
      </button>
    {/each}
  </section>

  <section class="panel" aria-label="Добавление товара">
    <p class="lbl">Добавить товар</p>
    <form class="form" novalidate onsubmit={(e) => { e.preventDefault(); submit(); }}>
      <div class="f f-name">
        <label for="name">Название</label>
        <input id="name" type="text" maxlength="40" placeholder="Например, чайник «Пар»"
               class:err={!!errors.name} bind:value={form.name}
               oninput={() => { errors.name = ''; }} />
        {#if errors.name}<p class="msg">{errors.name}</p>{/if}
      </div>
      <div class="f f-price">
        <label for="price">Цена, ₽</label>
        <input id="price" type="text" inputmode="decimal" placeholder="1990"
               class:err={!!errors.price} bind:value={form.price}
               oninput={() => { errors.price = ''; }} />
        {#if errors.price}<p class="msg">{errors.price}</p>{/if}
      </div>
      <div class="f f-cat">
        <label for="cat">Категория</label>
        <select id="cat" value={form.cat} onchange={(e) => { form.cat = e.currentTarget.value as Cat; }}>
          {#each CAT_IDS as c (c)}<option value={c}>{CATS[c].label}</option>{/each}
        </select>
      </div>
      <div class="f f-img">
        <label for="img">Картинка</label>
        <select id="img" bind:value={form.emoji}>
          {#each EMOJI as e (e)}<option value={e}>{e}</option>{/each}
        </select>
      </div>
      <div class="f f-desc">
        <label for="desc">Описание</label>
        <input id="desc" type="text" maxlength="90" placeholder="Пара тёплых слов о товаре" bind:value={form.desc} />
      </div>
      <div class="f-go"><button type="submit" class="btn">＋ Добавить</button></div>
    </form>
  </section>

  <div class="grid" bind:this={host}></div>
</main>

<footer class="foot-note">Практическая №25 · Svelte + TypeScript · четыре способа шаблонизации DOM</footer>

{#if toast}
  <div class="toast" role="status" transition:fly={{ y: 16, duration: 200 }}>
    <span class="t-msg">{t.msg}</span>
    {#if t.undo}<button type="button" class="t-undo" onclick={undo}>Вернуть</button>{/if}
    <button type="button" class="t-close" aria-label="Закрыть уведомление" onclick={() => { toast = null; }}>×</button>
  </div>
{/if}