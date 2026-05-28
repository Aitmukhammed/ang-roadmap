const STEPS = [
    {
        title:"Фундамент",
        tag:"prerequisites",
        desc:"База, без которой Angular не имеет смысла. TypeScript — родной язык фреймворка, на нём он целиком и написан.",
        topics:[
        "HTML/CSS: семантика, Flexbox, Grid, адаптивная вёрстка",
        "JavaScript ES6+: стрелочные функции, деструктуризация, промисы, <code>async/await</code>, модули, классы",
        "TypeScript: типы, интерфейсы, дженерики, декораторы, <code>enum</code>, типизация функций",
        "Инструменты: <code>Node.js</code>, npm/pnpm, Git, VS Code, терминал"
        ],
        project:"Свёрстать статичный лендинг на чистом HTML/CSS и написать пару утилит на TypeScript."
    },
    {
        title:"Введение в Angular",
        tag:"introduction",
        desc:"Первое знакомство: что такое Angular, чем отличается от других фреймворков, ставим CLI и создаём проект.",
        topics:[
        "Что такое Angular, история и версии",
        "Angular vs React / Vue",
        "Angular CLI: <code>ng new</code>, <code>ng serve</code>, <code>ng generate</code>",
        "Структура проекта, <code>angular.json</code>, <code>tsconfig</code>"
        ],
        project:"Создать первый проект через CLI и запустить hello-world компонент."
    },
    {
        title:"Компоненты",
        tag:"components",
        desc:"Сердце Angular. Всё приложение — дерево компонентов. Учимся их создавать и управлять жизненным циклом.",
        topics:[
        "Создание компонентов, standalone-подход",
        "Шаблоны (templates) и стили компонентов",
        "Жизненный цикл: <code>ngOnInit</code>, <code>ngOnDestroy</code> и др.",
        "View Encapsulation",
        "<code>@Input</code>/<code>@Output</code>, signal-based <code>input()</code>/<code>output()</code>",
        "<code>ViewChild</code>, <code>ContentChild</code>, проекция <code>ng-content</code>"
        ],
        project:"Собрать UI из нескольких переиспользуемых компонентов с передачей данных."
    },
    {
        title:"Шаблоны и связывание",
        tag:"templates & binding",
        desc:"Связь между логикой и разметкой. Data binding во всех направлениях и новый синтаксис управления потоком.",
        topics:[
        "Интерполяция <code>{{ }}</code>",
        "Property / Event / Two-way binding",
        "Control flow: <code>@if</code>, <code>@for</code>, <code>@switch</code>",
        "Template reference variables"
        ],
        project:"Интерактивный список с фильтрацией и условным отображением через @if/@for."
    },
    {
        title:"Директивы",
        tag:"directives",
        desc:"Директивы добавляют поведение элементам DOM. Бывают структурные, атрибутные и кастомные.",
        topics:[
        "Структурные директивы",
        "Атрибутные директивы (<code>ngClass</code>, <code>ngStyle</code>)",
        "Создание кастомных директив",
        "<code>HostListener</code> и <code>HostBinding</code>"
        ],
        project:"Написать кастомную директиву (например, подсветку или autofocus)."
    },
    {
        title:"Pipes",
        tag:"pipes",
        desc:"Пайпы преобразуют данные прямо в шаблоне — форматирование дат, чисел, текста.",
        topics:[
        "Встроенные пайпы: <code>date</code>, <code>currency</code>, <code>async</code> и др.",
        "Создание кастомных пайпов",
        "Pure vs Impure pipes",
        "Цепочки пайпов и параметры"
        ],
        project:"Создать кастомный пайп (например, форматирование размера файла)."
    },
    {
        title:"Сервисы и DI",
        tag:"dependency injection",
        desc:"Бизнес-логика живёт в сервисах. Dependency Injection — фундамент архитектуры Angular.",
        topics:[
        "<code>@Injectable</code>, <code>providedIn</code>",
        "Dependency Injection, провайдеры, иерархия инжекторов",
        "Функция <code>inject()</code>",
        "Токены <code>InjectionToken</code>"
        ],
        project:"Вынести логику работы с данными в отдельный сервис."
    },
    {
        title:"Реактивность",
        tag:"reactivity",
        desc:"Современный Angular — реактивный. Signals и RxJS управляют потоком данных и обновлением UI.",
        topics:[
        "Signals: <code>signal</code>, <code>computed</code>, <code>effect</code>",
        "RxJS: Observable, <code>map</code>, <code>filter</code>, <code>switchMap</code>, <code>mergeMap</code>",
        "Subject / BehaviorSubject",
        "Взаимодействие Signals и RxJS (<code>toSignal</code>, <code>toObservable</code>)"
        ],
        project:"Реактивный поиск с debounce через RxJS или signals."
    },
    {
        title:"Маршрутизация",
        tag:"routing",
        desc:"Превращаем приложение в многостраничное с навигацией и защитой маршрутов.",
        topics:[
        "Конфигурация роутов, вложенные маршруты",
        "Параметры маршрута и query params",
        "Guards: <code>canActivate</code>, <code>canMatch</code>, resolvers",
        "Lazy loading"
        ],
        project:"Многостраничный блог с маршрутами и ленивой загрузкой."
    },
    {
        title:"Формы",
        tag:"forms · validation",
        desc:"Работа с пользовательским вводом. Reactive Forms — выбор для сложных сценариев.",
        topics:[
        "Template-driven forms",
        "Reactive Forms: <code>FormControl</code>, <code>FormGroup</code>, <code>FormArray</code>",
        "Валидация: встроенная, кастомная, асинхронная"
        ],
        project:"Форма регистрации с валидацией всех полей."
    },
    {
        title:"HTTP-клиент",
        tag:"http client",
        desc:"Подключаем приложение к бэкенду: запросы, перехватчики, обработка ошибок.",
        topics:[
        "<code>HttpClient</code>, типизация ответов",
        "Interceptors (перехватчики)",
        "Обработка ошибок",
        "Кэширование и retry-логика"
        ],
        project:"Подключить реальное REST API и отрисовать данные."
    },
    {
        title:"Управление состоянием",
        tag:"state management",
        desc:"Когда приложение растёт, нужен предсказуемый способ хранить и менять состояние.",
        topics:[
        "Сервисы + Signals (встроенный подход)",
        "NgRx (Store, Effects, Selectors)",
        "NgRx SignalStore",
        "Альтернативы: NGXS, Akita"
        ],
        project:"Внедрить централизованное состояние через signals или NgRx."
    },
    {
        title:"Продвинутые темы",
        tag:"advanced",
        desc:"Тонкая настройка производительности и возможности для серьёзных приложений.",
        topics:[
        "Change Detection: Zone.js vs Zoneless, <code>OnPush</code>",
        "Динамические компоненты",
        "Анимации <code>@angular/animations</code>",
        "SSR / Hydration, i18n"
        ],
        project:"Добавить SSR и оптимизировать change detection на OnPush."
    },
    {
        title:"Тестирование",
        tag:"testing",
        desc:"Код без тестов — технический долг. Учимся проверять компоненты и сервисы.",
        topics:[
        "Unit: Jasmine + Karma (или Jest)",
        "<code>TestBed</code>, тестирование компонентов и сервисов",
        "E2E: Cypress / Playwright"
        ],
        project:"Покрыть тестами ключевые компоненты и сервисы проекта."
    },
    {
        title:"Сборка и деплой",
        tag:"ship it",
        desc:"Финал: собираем, оптимизируем, деплоим и масштабируем архитектуру.",
        topics:[
        "Сборка: <code>ng build</code>, tree-shaking, анализ бандла",
        "Деплой: Vercel, Netlify, Firebase, Docker",
        "UI-библиотеки: Angular Material, PrimeNG, Tailwind",
        "Архитектура крупных приложений, monorepo (Nx)"
        ],
        project:"Задеплоить финальный проект и подключить UI-библиотеку."
    }
    ];

    const KEY = "ng-roadmap-progress-v2";
    const timeline = document.getElementById('timeline');
    let done = {};
    try { done = JSON.parse(localStorage.getItem(KEY)) || {}; } catch(e){ done = {}; }

    document.getElementById('ptotal').textContent = STEPS.length;

    STEPS.forEach((s, i) => {
    const el = document.createElement('div');
    el.className = 'step' + (done[i] ? ' done' : '');
    el.innerHTML = `
    <div class="step-head" data-toggle="${i}">
      <div class="num"><span class="nlabel">${String(i+1).padStart(2,'0')}</span></div>
      <div class="htext">
        <h2>${s.title}</h2>
        <span class="tag">${s.tag}</span>
      </div>
      <span class="chev">›</span>
    </div>
    <div class="step-body">
      <div class="step-body-inner">
        <p class="step-desc">${s.desc}</p>
        <ul class="topics">
          ${s.topics.map(t => `<li><span class="b"></span><span>${t}</span></li>`).join('')}
        </ul>
        <div class="project"><b>⚡ Практика</b>${s.project}</div>
        <button class="check-btn" data-check="${i}">
          <span class="box">${done[i] ? '✓' : ''}</span>
          <span>${done[i] ? 'Этап пройден' : 'Отметить как пройденный'}</span>
        </button>
      </div>
    </div>`;
    timeline.appendChild(el);
});

    function updateProgress(){
    const count = Object.values(done).filter(Boolean).length;
    document.getElementById('pdone').textContent = count;
    document.getElementById('pfill').style.width = (count / STEPS.length * 100) + '%';
}
    updateProgress();

    timeline.addEventListener('click', e => {
    const head = e.target.closest('[data-toggle]');
    const check = e.target.closest('[data-check]');
    if (check){
    e.stopPropagation();
    const i = check.dataset.check;
    done[i] = !done[i];
    localStorage.setItem(KEY, JSON.stringify(done));
    const step = check.closest('.step');
    step.classList.toggle('done', !!done[i]);
    check.querySelector('.box').textContent = done[i] ? '✓' : '';
    check.querySelector('span:last-child').textContent = done[i] ? 'Этап пройден' : 'Отметить как пройденный';
    updateProgress();
    return;
}
    if (head){
    const step = head.closest('.step');
    const body = step.querySelector('.step-body');
    const isOpen = step.classList.toggle('open');
    body.style.maxHeight = isOpen ? body.scrollHeight + 'px' : '0';
}
});

    document.getElementById('reset').addEventListener('click', () => {
    done = {};
    localStorage.removeItem(KEY);
    document.querySelectorAll('.step').forEach(s => {
    s.classList.remove('done');
    const btn = s.querySelector('.check-btn');
    btn.querySelector('.box').textContent = '';
    btn.querySelector('span:last-child').textContent = 'Отметить как пройденный';
});
    updateProgress();
});
