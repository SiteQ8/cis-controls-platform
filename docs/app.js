let lang = 'en';
let group = 0;
let open = 1;

const $ = (id) => document.getElementById(id);
const say = (ar, en) => (lang === 'ar' ? ar : en);

function matches(control) {
  if (group && control.from > group) return false;
  const words = $('searchInput').value.trim().toLowerCase();
  if (!words) return true;
  const text = [control.id, control[lang].title, control[lang].text, ...control.safeguards.map((s) => `${s.id} ${s[lang]}`), ...control.tools.map((t) => `${t.name} ${t[lang]}`), ...control.tips.map((t) => t[lang])];
  return text.join('\n').toLowerCase().includes(words);
}

function showList() {
  const found = controls.filter(matches);
  $('controlsGrid').innerHTML = found.map((c) => `<li><button type="button" data-id="${c.id}"${c.id === open ? ' aria-current="true"' : ''}><span class="no">${c.id}</span><span>${c[lang].title}</span></button></li>`).join('')
    || `<li class="none">${group ? say('لا يوجد في هذه المجموعة ضابط بهذه الكلمة.', 'No control in this group has that word.') : say('لا يوجد ضابط بهذه الكلمة، فجرب كلمة أقصر.', 'No control has that word. Try a shorter one.')}</li>`;
}

function showControl() {
  const c = controls[open - 1];
  const all = c.total === c.safeguards.length;
  $('leaf').innerHTML = `
    <h2>${c.id}. ${c[lang].title}</h2>
    <p class="what">${c[lang].text}</p>
    <h3>${say('الإجراءات الوقائية', 'Safeguards')}</h3>
    <p class="hint">${all ? say('إجراءات الضابط كلها، وأمام كل إجراء أول مجموعة تطلبه', 'All the safeguards of this control, each with the first group that asks for it') : say(`أول خمسة من ${c.total}، وأمام كل إجراء أول مجموعة تطلبه`, `The first five of ${c.total}, each with the first group that asks for it`)}</p>
    <ol class="rows guards">${c.safeguards.map((s) => `<li><span>${s.id}</span><span>${s[lang]}</span><span>IG${s.group}</span></li>`).join('')}</ol>
    <h3>${say('أدوات تبدأ بها', 'Tools to begin with')}</h3>
    <p class="hint">${say('شيفرتها متاحة للجميع ما لم يذكر أمامها خلاف ذلك', 'Open source unless the note beside one says otherwise')}</p>
    <ul class="rows kit">${c.tools.map((t) => `<li><a href="${t.url}" dir="ltr">${t.name}</a><span>${t[lang]}</span></li>`).join('')}</ul>
    <h3>${say('نصائح للتطبيق', 'Advice')}</h3>
    <ul class="advice">${c.tips.map((t) => `<li>${t[lang]}</li>`).join('')}</ul>
    <div class="turn">
      ${c.id > 1 ? `<button type="button" data-id="${c.id - 1}">${say('الضابط السابق', 'Previous control')}</button>` : '<span></span>'}
      ${c.id < controls.length ? `<button type="button" data-id="${c.id + 1}">${say('الضابط التالي', 'Next control')}</button>` : ''}
    </div>`;
}

function setLanguage(next) {
  lang = next;
  document.documentElement.lang = lang;
  document.documentElement.dir = say('rtl', 'ltr');
  document.title = say('منصة ضوابط CIS: ما يطلبه كل ضابط وأدوات تبدأ بها', 'CIS Controls Platform: what each control asks for, and tools to begin with');
  $('langToggle').textContent = say('English', 'العربية');
  $('langToggle').lang = say('en', 'ar');
  showList();
  showControl();
}

// The control is below the list on a phone, and off the screen after reading to the end
function bring() {
  const top = $('leaf').getBoundingClientRect().top;
  if (top < 0 || top > innerHeight / 2) $('leaf').scrollIntoView();
}

// Every control has an address that can be sent to a colleague: #8 opens control 8, and #ar/8 opens it in Arabic
const address = () => history.replaceState(null, '', `#${say('ar/', '')}${open}`);
function follow() {
  const [, arabic, id] = location.hash.match(/^#(ar\/)?(\d+)$/) || [];
  if (!controls[id - 1]) return;
  open = Number(id);
  setLanguage(arabic ? 'ar' : 'en');
  bring();
}

document.addEventListener('click', (e) => {
  const control = e.target.closest('[data-id]');
  if (control) {
    open = Number(control.dataset.id);
    showList();
    showControl();
    bring();
    address();
    return;
  }
  const filter = e.target.closest('[data-filter]');
  if (filter) {
    group = Number(filter.dataset.filter);
    document.querySelectorAll('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b === filter)));
    showList();
  }
});
$('searchInput').addEventListener('input', showList);
$('langToggle').addEventListener('click', () => { setLanguage(say('en', 'ar')); address(); });
addEventListener('hashchange', follow);
setLanguage(new URLSearchParams(location.search).get('lang') === 'ar' ? 'ar' : 'en');
follow();
