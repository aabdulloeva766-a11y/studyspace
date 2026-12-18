const CURRENCY_RATES = [
  { pair: 'USD / RUB', buy: '96.40', sell: '98.10', change: '+0.35%', positive: true },
  { pair: 'EUR / RUB', buy: '104.20', sell: '106.05', change: '-0.18%', positive: false },
  { pair: 'USD / TJS', buy: '10.92', sell: '11.05', change: '+0.04%', positive: true }
];

const QUICK_LINKS = [
  {
    title: 'Счета и карты',
    desc: 'Дебетовые, кредитные и накопительные счета с кэшбэком.',
    href: 'accounts.html',
    icon: 'fa-credit-card'
  },
  {
    title: 'Переводы',
    desc: 'Отправка средств по реквизитам, счёту или номеру карты.',
    href: 'transfers.html',
    icon: 'fa-arrow-right-arrow-left'
  },
  {
    title: 'Личный кабинет',
    desc: 'Балансы в реальном времени, поиск и фильтр операций.',
    href: 'dashboard.html',
    icon: 'fa-chart-line'
  },
  {
    title: 'Кредиты и ипотека',
    desc: 'Подбор программ и расчёт ежемесячного платежа.',
    href: 'loans.html',
    icon: 'fa-landmark'
  }
];

const BANK_HIGHLIGHTS = [
  {
    title: 'Безопасность счёта',
    text: 'Двухфакторное подтверждение переводов и мгновенная заморозка карт в один клик.',
    icon: 'fa-lock'
  },
  {
    title: 'Прозрачные тарифы',
    text: 'Никаких скрытых комиссий за обслуживание базовых счетов и выписки по операциям.',
    icon: 'fa-file-invoice-dollar'
  },
  {
    title: 'Поддержка 24/7',
    text: 'Оперативная помощь специалистов по картам, платежам и кредитным заявкам.',
    icon: 'fa-headset'
  }
];

function initHomePage() {
  renderRates();
  renderQuickLinks();
  renderHighlights();
}

function renderRates() {
  const container = document.getElementById('rates-list');
  if (!container) return;
  container.replaceChildren();

  CURRENCY_RATES.forEach((item) => {
    const row = document.createElement('div');
    row.className = 'flex items-center justify-between bg-slate-800/70 border border-slate-700/70 rounded-xl px-4 py-3';

    const left = document.createElement('div');
    const pairEl = document.createElement('p');
    pairEl.className = 'font-bold text-sm text-white';
    pairEl.textContent = item.pair;

    const diffEl = document.createElement('span');
    diffEl.className = 'text-xs font-medium';
    diffEl.classList.add(item.positive ? 'text-emerald-400' : 'text-rose-400');
    diffEl.textContent = item.change;

    left.append(pairEl, diffEl);

    const right = document.createElement('div');
    right.className = 'text-right text-xs font-mono';

    const buyEl = document.createElement('p');
    buyEl.className = 'text-slate-200';
    buyEl.textContent = `Покупка: ${item.buy}`;

    const sellEl = document.createElement('p');
    sellEl.className = 'text-slate-400';
    sellEl.textContent = `Продажа: ${item.sell}`;

    right.append(buyEl, sellEl);
    row.append(left, right);
    container.appendChild(row);
  });
}

function renderQuickLinks() {
  const container = document.getElementById('quick-links-grid');
  if (!container) return;
  container.replaceChildren();

  QUICK_LINKS.forEach((cardData) => {
    const card = document.createElement('a');
    card.href = cardData.href;
    card.className = 'group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-indigo-500 hover:shadow-md transition flex flex-col justify-between';

    const top = document.createElement('div');

    const iconBox = document.createElement('div');
    iconBox.className = 'w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition';

    const icon = document.createElement('i');
    icon.className = `fa-solid ${cardData.icon}`;
    iconBox.appendChild(icon);

    const title = document.createElement('h3');
    title.className = 'font-bold text-lg text-slate-900 mb-1.5';
    title.textContent = cardData.title;

    const desc = document.createElement('p');
    desc.className = 'text-sm text-slate-600';
    desc.textContent = cardData.desc;

    top.append(iconBox, title, desc);

    const footerLink = document.createElement('div');
    footerLink.className = 'mt-5 pt-3 border-t border-slate-100 text-xs font-semibold text-indigo-600 flex items-center gap-1.5';
    footerLink.textContent = 'Перейти';

    const arrow = document.createElement('i');
    arrow.className = 'fa-solid fa-arrow-right text-[11px] group-hover:translate-x-1 transition-transform';
    footerLink.appendChild(arrow);

    card.append(top, footerLink);
    container.appendChild(card);
  });
}

function renderHighlights() {
  const container = document.getElementById('highlights-grid');
  if (!container) return;
  container.replaceChildren();

  BANK_HIGHLIGHTS.forEach((item) => {
    const box = document.createElement('div');
    box.className = 'p-5 rounded-xl bg-slate-50 border border-slate-200/80';

    const icon = document.createElement('i');
    icon.className = `fa-solid ${item.icon} text-emerald-600 text-xl mb-3 block`;

    const title = document.createElement('h3');
    title.className = 'font-bold text-slate-900 mb-1.5';
    title.textContent = item.title;

    const text = document.createElement('p');
    text.className = 'text-sm text-slate-600 leading-relaxed';
    text.textContent = item.text;

    box.append(icon, title, text);
    container.appendChild(box);
  });
}