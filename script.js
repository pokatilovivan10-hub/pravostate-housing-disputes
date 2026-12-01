const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('.nav');

menuButton?.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav a').forEach((link) => link.addEventListener('click', () => {
  navigation.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

const METRIKA_COUNTER_ID = 114808334;

const reachGoal = (goal) => {
  if (typeof window.ym === 'function') {
    window.ym(METRIKA_COUNTER_ID, 'reachGoal', goal);
  }
};

document.querySelectorAll('a[href^="tel:"]').forEach((link) => {
  link.addEventListener('click', () => reachGoal('phone_click'));
});

document.querySelectorAll('a[href^="https://wa.me/"]').forEach((link) => {
  link.addEventListener('click', () => reachGoal('whatsapp_click'));
});

document.querySelector('.lead-form')?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button');
  const status = form.querySelector('.form-status');
  const data = new FormData(form);
  const search = new URLSearchParams(window.location.search);

  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach((key) => {
    if (search.has(key)) data.append(key, search.get(key));
  });
  data.append('page_url', window.location.href);

  button.textContent = 'Отправляем…';
  button.disabled = true;
  status.textContent = '';

  try {
    const response = await fetch('https://formsubmit.co/ajax/pravo.status@mail.ru', {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: data,
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    reachGoal('form_success');
    form.reset();
    button.textContent = 'Заявка отправлена';
    status.textContent = 'Спасибо. Юрист свяжется с вами в рабочее время.';
  } catch (error) {
    button.textContent = 'Отправить запрос →';
    button.disabled = false;
    status.textContent = 'Не удалось отправить заявку. Позвоните по номеру +7 (968) 358-78-14.';
  }
});
