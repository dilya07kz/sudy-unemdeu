const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '✕' : '☰';
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

const tipsData = {
  home: {
    kicker: '01 / ҮЙДЕ',
    title: 'Суды үнемдеу өз үйіңнен басталады.',
    intro: 'Күнделікті тұрмыста аз ғана өзгеріс үлкен нәтижеге жеткізеді.',
    items: [
      ['Кранды босқа ағызба', 'Тіс жуғанда немесе сабынданғанда суды жауып қой.'],
      ['Ақауды уақытында жөнде', 'Тамшылаған кран мен құбырды байқасаң, бірден жөндет.'],
      ['Суды мөлшермен пайдалан', 'Ыдыс жууға қажет суды ғана құйып, кір жуғыш машинаны толық жүктемемен қос.']
    ]
  },
  study: {
    kicker: '02 / ОҚУ ОРНЫНДА',
    title: 'Білім ордасында су мәдениетін қалыптастыр.',
    intro: 'Оқушылар мен студенттердің ортақ жауапкершілігі суды ұқыпты пайдаланудан көрінеді.',
    items: [
      ['Су ішетін бөтелке қолдан', 'Бір реттік ыдыстың орнына көп рет пайдаланылатын бөтелке алып жүр.'],
      ['Кранды тексер', 'Қол жуып болған соң кранның толық жабылғанына көз жеткіз.'],
      ['Ақпарат тарат', 'Су үнемдеу туралы еске салғыштар мен шағын акциялар ұйымдастыр.']
    ]
  },
  public: {
    kicker: '03 / ҚОҒАМДЫҚ ОРЫНДА',
    title: 'Ортақ кеңістікте де суды бағала.',
    intro: 'Қоғамдық орындардағы ұқыпты әрекет өзгелерге жақсы үлгі болады.',
    items: [
      ['Суды босқа ағызба', 'Қоғамдық әжетханада кранды ашық қалдырма.'],
      ['Ақау туралы хабарла', 'Су ағып тұрған кранды немесе құбырды мекеме қызметкерлеріне айт.'],
      ['Ортақ мүлікке жанашыр бол', 'Су құрылғыларын дұрыс пайдаланып, бүлдірме.']
    ]
  }
};

const tabs = document.querySelectorAll('.tab');
const tipsPanel = document.getElementById('tipsPanel');

function showTips(key) {
  const data = tipsData[key];
  tipsPanel.innerHTML = `
    <div class="tips-intro">
      <span class="tips-kicker">${data.kicker}</span>
      <h3>${data.title}</h3>
      <p>${data.intro}</p>
    </div>
    <ul class="tips-list">
      ${data.items.map((item, index) => `
        <li><span>0${index + 1}</span><div><strong>${item[0]}</strong><p>${item[1]}</p></div></li>
      `).join('')}
    </ul>
  `;
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((item) => {
      item.classList.remove('active');
      item.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    showTips(tab.dataset.tab);
  });
});

const checkboxes = document.querySelectorAll('#checkList input[type="checkbox"]');
const progressText = document.getElementById('progressText');
const progressFill = document.getElementById('progressFill');

function updateProgress() {
  const completed = [...checkboxes].filter((checkbox) => checkbox.checked).length;
  progressText.textContent = `${completed} / ${checkboxes.length}`;
  progressFill.style.width = `${(completed / checkboxes.length) * 100}%`;
}

checkboxes.forEach((checkbox) => checkbox.addEventListener('change', updateProgress));

document.getElementById('resetChallenge').addEventListener('click', () => {
  checkboxes.forEach((checkbox) => { checkbox.checked = false; });
  updateProgress();
});

document.getElementById('pledgeButton').addEventListener('click', () => {
  document.getElementById('pledgeConfirm').textContent = '✓ Керемет! Суды үнемдеу жолындағы алғашқы қадамың құтты болсын!';
  document.getElementById('pledgeButton').textContent = 'Уәде қабылданды ✓';
});

document.getElementById('year').textContent = new Date().getFullYear();
